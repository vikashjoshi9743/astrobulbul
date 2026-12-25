import type { VercelRequest, VercelResponse } from '@vercel/node';
import { requireAdmin } from '../_lib/auth.js';
import {
  executeStatement,
  queryRows,
  type FestivalOfferRow,
} from '../_lib/db.js';
import {
  allowMethods,
  handleApiError,
  parseJsonBody,
  sendJson,
} from '../_lib/http.js';
import {
  idParamSchema,
  mapFestivalRowToApi,
  patchPublishSchema,
  updateFestivalOfferSchema,
} from '../_lib/validation.js';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  if (!allowMethods(req, res, ['GET', 'PUT', 'PATCH', 'DELETE'])) return;

  // Every single-item endpoint (read draft, edit, publish toggle, delete) requires admin auth.
  const session = requireAdmin(req, res);
  if (!session) return;

  try {
    const id = idParamSchema.parse(
      Array.isArray(req.query.id) ? req.query.id[0] : req.query.id
    );

    if (req.method === 'GET') {
      const rows = await queryRows<FestivalOfferRow[]>(
        `SELECT id, festival_name_en, festival_name_hi, title_en, title_hi,
                subtitle_en, subtitle_hi, image_url, start_date, end_date,
                placements, priority, is_published, created_at, updated_at
         FROM festival_offers
         WHERE id = ?
         LIMIT 1`,
        [id]
      );
      if (!rows[0]) {
        sendJson(res, 404, { error: 'Festival offer not found.' });
        return;
      }
      sendJson(res, 200, { festival: mapFestivalRowToApi(rows[0]) });
      return;
    }

    if (req.method === 'PUT') {
      const input = updateFestivalOfferSchema.parse(parseJsonBody(req));
      const result = await executeStatement(
        `UPDATE festival_offers
         SET festival_name_en = ?,
             festival_name_hi = ?,
             title_en = ?,
             title_hi = ?,
             subtitle_en = ?,
             subtitle_hi = ?,
             image_url = ?,
             start_date = ?,
             end_date = ?,
             placements = ?,
             priority = ?,
             is_published = ?
         WHERE id = ?`,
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
          id,
        ]
      );

      if (result.affectedRows === 0) {
        sendJson(res, 404, { error: 'Festival offer not found.' });
        return;
      }

      const updated = await queryRows<FestivalOfferRow[]>(
        `SELECT id, festival_name_en, festival_name_hi, title_en, title_hi,
                subtitle_en, subtitle_hi, image_url, start_date, end_date,
                placements, priority, is_published, created_at, updated_at
         FROM festival_offers
         WHERE id = ?
         LIMIT 1`,
        [id]
      );
      sendJson(res, 200, {
        festival: updated[0] ? mapFestivalRowToApi(updated[0]) : null,
      });
      return;
    }

    if (req.method === 'PATCH') {
      const { is_published } = patchPublishSchema.parse(parseJsonBody(req));
      const result = await executeStatement(
        `UPDATE festival_offers
         SET is_published = ?
         WHERE id = ?`,
        [is_published, id]
      );

      if (result.affectedRows === 0) {
        sendJson(res, 404, { error: 'Festival offer not found.' });
        return;
      }

      const updated = await queryRows<FestivalOfferRow[]>(
        `SELECT id, festival_name_en, festival_name_hi, title_en, title_hi,
                subtitle_en, subtitle_hi, image_url, start_date, end_date,
                placements, priority, is_published, created_at, updated_at
         FROM festival_offers
         WHERE id = ?
         LIMIT 1`,
        [id]
      );
      sendJson(res, 200, {
        festival: updated[0] ? mapFestivalRowToApi(updated[0]) : null,
      });
      return;
    }

    // DELETE
    const result = await executeStatement(
      'DELETE FROM festival_offers WHERE id = ?',
      [id]
    );
    if (result.affectedRows === 0) {
      sendJson(res, 404, { error: 'Festival offer not found.' });
      return;
    }
    sendJson(res, 200, { ok: true, id });
  } catch (error) {
    handleApiError(res, error);
  }
}
