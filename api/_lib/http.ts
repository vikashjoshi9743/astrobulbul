import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ZodError } from 'zod';

/**
 * Returns today's date as YYYY-MM-DD in India Standard Time (Asia/Kolkata).
 */
export function getIstDateString(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/**
 * Sends a clean JSON response with safe cache headers.
 */
export function sendJson(
  res: VercelResponse,
  status: number,
  body: unknown,
  cacheControl = 'no-store'
): void {
  res.setHeader('Cache-Control', cacheControl);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.status(status).json(body);
}

/**
 * Verifies allowed HTTP methods; replies 405 with Allow header if disallowed.
 */
export function allowMethods(
  req: VercelRequest,
  res: VercelResponse,
  methods: readonly string[]
): boolean {
  const method = (req.method ?? '').toUpperCase();
  if (!methods.includes(method)) {
    res.setHeader('Allow', methods.join(', '));
    sendJson(res, 405, { error: `Method ${method || 'UNKNOWN'} not allowed.` });
    return false;
  }
  return true;
}

/**
 * Safely parses JSON request bodies (handles both pre-parsed Vercel bodies and raw strings).
 */
export function parseJsonBody(req: VercelRequest): unknown {
  if (req.body === undefined || req.body === null) return {};
  if (typeof req.body === 'string') {
    if (req.body.trim() === '') return {};
    return JSON.parse(req.body);
  }
  return req.body;
}

/**
 * Sanitizes errors so stack traces, SQL queries, or credentials are never leaked to clients.
 */
export function handleApiError(res: VercelResponse, error: unknown): void {
  if (error instanceof ZodError) {
    sendJson(res, 400, {
      error: 'Invalid request data.',
      details: error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    });
    return;
  }

  if (error instanceof SyntaxError) {
    sendJson(res, 400, { error: 'Malformed JSON body.' });
    return;
  }

  // Log server-side only; return generic message to clients.
  console.error('[festival-api]', error instanceof Error ? error.message : 'Unknown error');
  sendJson(res, 500, { error: 'Internal server error.' });
}
