import crypto from 'node:crypto';
import { put } from '@vercel/blob';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';
import { requireAdmin } from '../_lib/auth.js';
import {
  allowMethods,
  handleApiError,
  parseJsonBody,
  sendJson,
} from '../_lib/http.js';
import { validateUploadFile } from '../_lib/validation.js';

const uploadPayloadSchema = z.object({
  filename: z.string().trim().min(1).max(160),
  contentType: z.string().trim().toLowerCase(),
  /** Raw base64 content (without data: prefix). */
  dataBase64: z.string().trim().min(16),
});

const EXT_BY_MIME: Record<string, string> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
};

/**
 * Verifies actual image file signature (magic bytes) so renamed non-image files are rejected.
 */
function hasValidImageMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;
  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

function sanitizeSlug(rawName: string): string {
  const base = rawName.replace(/\.[^.]+$/, '');
  const slug = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return slug || 'festival-banner';
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  if (!allowMethods(req, res, ['POST'])) return;

  const session = requireAdmin(req, res);
  if (!session) return;

  try {
    const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
    if (!token) {
      sendJson(res, 500, { error: 'Image storage is not configured.' });
      return;
    }

    const parsed = uploadPayloadSchema.parse(parseJsonBody(req));
    // Strip optional data-URI prefix if caller accidentally includes one.
    const cleanBase64 = parsed.dataBase64.replace(/^data:[^;]+;base64,/i, '');
    const buffer = Buffer.from(cleanBase64, 'base64');

    const check = validateUploadFile(parsed.contentType, buffer.byteLength);
    if (!check.ok) {
      sendJson(res, 400, { error: check.error });
      return;
    }

    if (!hasValidImageMagicBytes(buffer, parsed.contentType)) {
      sendJson(res, 400, {
        error: 'Uploaded file contents do not match the declared image type.',
      });
      return;
    }

    const ext = EXT_BY_MIME[parsed.contentType];
    const safeSlug = sanitizeSlug(parsed.filename);
    const uniqueSuffix = crypto.randomBytes(6).toString('hex');
    const pathname = `festivals/${safeSlug}-${uniqueSuffix}.${ext}`;

    const blob = await put(pathname, buffer, {
      access: 'public',
      contentType: parsed.contentType,
      token,
      addRandomSuffix: false,
    });

    sendJson(res, 201, {
      ok: true,
      url: blob.url,
      pathname: blob.pathname,
      contentType: parsed.contentType,
      size: buffer.byteLength,
    });
  } catch (error) {
    handleApiError(res, error);
  }
}
