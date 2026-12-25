import type { VercelRequest, VercelResponse } from '@vercel/node';
import { requireAdmin } from '../_lib/auth.js';
import {
  executeStatement,
  queryRows,
  type FestivalOfferRow,
} from '../_lib/db.js';
import {
  allowMethods,
  getIstDateString,
  handleApiError,
  parseJsonBody,
  sendJson,
} from '../_lib/http.js';
import {
  createFestivalOfferSchema,
  FESTIVAL_PLACEMENTS,
  mapFestivalRowToApi,
  type FestivalPlacement,
} from '../_lib/validation.js';

const PLACEMENT_SET = new Set<string>(FESTIVAL_PLACEMENTS);

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  if (!allowMethods(req, res, ['GET', 'POST'])) return;

  try {
    if (req.method === 'GET') {
      const scope =
        typeof req.query.scope === 'string'
          ? req.query.scope.trim().toLowerCase()
          : 'public';

      if (scope === 'admin') {
        const session = requireAdmin(req, res);
        if (!session) return;

        const rows = await queryRows<FestivalOfferRow[]>(
          `SELECT id, festival_name_en, festival_name_hi, title_en, title_hi,
                  subtitle_en, subtitle_hi, image_url, start_date, end_date,
                  placements, priority, is_published, created_at, updated_at
           FROM festival_offers
           ORDER BY priority DESC, updated_at DESC, id DESC`
        );

        sendJson(res, 200, {
          festivals: rows.map(mapFestivalRowToApi),
          todayIst: getIstDateString(),
        });
        return;
      }

      // Public endpoint: strictly ONLY published AND IST date-valid offers.
      const todayIst = getIstDateString();
      const placementQuery =
        typeof req.query.placement === 'string'
          ? req.query.placement.trim()
          : '';

      if (placementQuery && !PLACEMENT_SET.has(placementQuery)) {
        sendJson(res, 400, { error: 'Invalid placement filter.' });
        return;
      }

      const rows = await queryRows<FestivalOfferRow[]>(
        `SELECT id, festival_name_en, festival_name_hi, title_en, title_hi,
                subtitle_en, subtitle_hi, image_url, start_date, end_date,
                placements, priority, is_published, created_at, updated_at
         FROM festival_offers
         WHERE is_published = 1
           AND start_date <= ?
           AND end_date >= ?
         ORDER BY priority DESC, id DESC`,
        [todayIst, todayIst]
      );

      let festivals = rows.map(mapFestivalRowToApi);
      if (placementQuery) {
        festivals = festivals.filter((item) =>
          item.placements.includes(placementQuery as FestivalPlacement)
        );
      }

      sendJson(
        res,
        200,
        { festivals, todayIst },
        'public, s-maxage=60, stale-while-revalidate=300'
      );
      return;
    }

    // POST /api/festivals — Admin only
    const session = requireAdmin(req, res);
    if (!session) return;

    const input = createFestivalOfferSchema.parse(parseJsonBody(req));
    const insertResult = await executeStatement(
      `INSERT INTO festival_offers (
        festival_name_en, festival_name_hi, title_en, title_hi,
        subtitle_en, subtitle_hi, image_url, start_date, end_date,
        placements, priority, is_published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        input.festival_name_en,
        input.festival_name_hi,
        input.title_en,
        input.title_hi,
        input.subtitle_en,
        input.subtitle_hi,
        input.image_url,
        input.start_date,
        input.end_date,
        JSON.stringify(input.placements),
        input.priority,
        input.is_published,
      ]
    );

    const createdRows = await queryRows<FestivalOfferRow[]>(
      `SELECT id, festival_name_en, festival_name_hi, title_en, title_hi,
              subtitle_en, subtitle_hi, image_url, start_date, end_date,
              placements, priority, is_published, created_at, updated_at
       FROM festival_offers
       WHERE id = ?
       LIMIT 1`,
      [insertResult.insertId]
    );

    sendJson(res, 201, {
      festival: createdRows[0] ? mapFestivalRowToApi(createdRows[0]) : null,
    });
  } catch (error) {
    handleApiError(res, error);
  }
}
