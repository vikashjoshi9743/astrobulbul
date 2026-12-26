import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  createSessionToken,
  setSessionCookie,
  verifyPassword,
} from '../_lib/auth.js';
import { queryRows, type AdminUserRow } from '../_lib/db.js';
import {
  allowMethods,
  handleApiError,
  parseJsonBody,
  sendJson,
} from '../_lib/http.js';
import { adminLoginSchema } from '../_lib/validation.js';

const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

interface AttemptRecord {
  count: number;
  resetAt: number;
}

const failedAttempts = new Map<string, AttemptRecord>();

function getClientIp(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function getRateLimitKey(req: VercelRequest, email: string): string {
  return `${getClientIp(req)}::${email}`;
}

function isRateLimited(key: string): boolean {
  const rec = failedAttempts.get(key);
  if (!rec) return false;
  if (Date.now() > rec.resetAt) {
    failedAttempts.delete(key);
    return false;
  }
  return rec.count >= MAX_FAILED_ATTEMPTS;
}

function recordFailure(key: string): void {
  const now = Date.now();
  const rec = failedAttempts.get(key);
  if (!rec || now > rec.resetAt) {
    failedAttempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  rec.count += 1;
}

function clearFailures(key: string): void {
  failedAttempts.delete(key);
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  if (!allowMethods(req, res, ['POST'])) return;

  try {
    const body = parseJsonBody(req);
    const { email, password } = adminLoginSchema.parse(body);
    const rateKey = getRateLimitKey(req, email);

    if (isRateLimited(rateKey)) {
      sendJson(res, 429, {
        error: 'Too many failed login attempts. Please wait 15 minutes and try again.',
      });
      return;
    }

    const rows = await queryRows<AdminUserRow[]>(
      'SELECT id, email, password_hash, is_active FROM admin_users WHERE email = ? LIMIT 1',
      [email]
    );

    const admin = rows[0];
    if (!admin || Number(admin.is_active) !== 1) {
      recordFailure(rateKey);
      sendJson(res, 401, { error: 'Invalid email or password.' });
      return;
    }

    const matches = await verifyPassword(password, admin.password_hash);
    if (!matches) {
      recordFailure(rateKey);
      sendJson(res, 401, { error: 'Invalid email or password.' });
      return;
    }

    clearFailures(rateKey);
    const token = createSessionToken(Number(admin.id), admin.email);
    setSessionCookie(res, token);

    sendJson(res, 200, {
      ok: true,
      admin: {
        id: Number(admin.id),
        email: admin.email,
      },
    });
  } catch (error) {
    handleApiError(res, error);
  }
}
