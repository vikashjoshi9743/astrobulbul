import type { VercelRequest, VercelResponse } from '@vercel/node';
import { clearSessionCookie, getAdminSession } from '../_lib/auth.js';
import { queryRows, type AdminUserRow } from '../_lib/db.js';
import { allowMethods, handleApiError, sendJson } from '../_lib/http.js';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  if (!allowMethods(req, res, ['GET'])) return;

  try {
    const session = getAdminSession(req);
    if (!session) {
      sendJson(res, 401, { authenticated: false, error: 'Authentication required.' });
      return;
    }

    const rows = await queryRows<AdminUserRow[]>(
      'SELECT id, email, is_active FROM admin_users WHERE id = ? LIMIT 1',
      [session.sub]
    );
    const admin = rows[0];
    if (!admin || Number(admin.is_active) !== 1) {
      clearSessionCookie(res);
      sendJson(res, 401, { authenticated: false, error: 'Session is no longer active.' });
      return;
    }

    sendJson(res, 200, {
      authenticated: true,
      admin: {
        id: Number(admin.id),
        email: admin.email,
      },
    });
  } catch (error) {
    handleApiError(res, error);
  }
}
