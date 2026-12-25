import type { FestivalOffer, FestivalPlacement } from '@/src/data/festivalOffersConfig';

export interface ApiFestivalOffer {
  id: number;
  festival_name_en: string;
  festival_name_hi: string | null;
  title_en: string | null;
  title_hi: string | null;
  subtitle_en: string | null;
  subtitle_hi: string | null;
  image_url: string | null;
  start_date: string;
  end_date: string;
  placements: FestivalPlacement[];
  priority: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface FestivalOfferPayload {
  festival_name_en: string;
  festival_name_hi: string | null;
  title_en: string | null;
  title_hi: string | null;
  subtitle_en: string | null;
  subtitle_hi: string | null;
  image_url: string | null;
  start_date: string;
  end_date: string;
  placements: FestivalPlacement[];
  priority: number;
  is_published: boolean;
}

export interface AdminUserSummary {
  id: number;
  email: string;
}

export interface UploadResult {
  url: string;
  pathname: string;
  contentType: string;
  size: number;
}

/**
 * Adapts a verified TiDB `festival_offers` API row to the existing frontend `FestivalOffer` shape
 * so FestivalOfferBanner, AnnouncementStrip, and FirstIntroModal need zero visual changes.
 */
export function mapApiFestivalToOffer(row: ApiFestivalOffer): FestivalOffer {
  const nameEn = row.festival_name_en.trim();
  const nameHi = (row.festival_name_hi || row.festival_name_en).trim();
  const titleEn = (row.title_en || nameEn).trim();
  const titleHi = (row.title_hi || nameHi).trim();
  const subtitleEn = (
    row.subtitle_en ||
    'Private 1-on-1 Vedic astrology guidance slots are open on WhatsApp.'
  ).trim();
  const subtitleHi = (
    row.subtitle_hi ||
    'निजी 1-ऑन-1 वैदिक ज्योतिष परामर्श स्लॉट WhatsApp पर उपलब्ध हैं।'
  ).trim();

  return {
    id: `db-${row.id}`,
    enabled: Boolean(row.is_published),
    startDate: row.start_date,
    endDate: row.end_date,
    badge: {
      en: nameEn,
      hi: nameHi,
    },
    stripText: {
      en: `${nameEn} · ${titleEn}`,
      hi: `${nameHi} · ${titleHi}`,
    },
    stripCtaText: {
      en: 'Ask Slot',
      hi: 'स्लॉट पूछें',
    },
    title: {
      en: titleEn,
      hi: titleHi,
    },
    subtitle: {
      en: subtitleEn,
      hi: subtitleHi,
    },
    dateNote: {
      en: `${row.start_date} – ${row.end_date} (IST) · 100% Private for Women`,
      hi: `${row.start_date} – ${row.end_date} (IST) · महिलाओं हेतु 100% गोपनीय`,
    },
    ctaText: {
      en: 'Ask on WhatsApp',
      hi: 'WhatsApp पर पूछें',
    },
    imageSrc: row.image_url || undefined,
    imageAlt: row.image_url
      ? {
          en: `${nameEn} — ${titleEn}`,
          hi: `${nameHi} — ${titleHi}`,
        }
      : undefined,
    whatsappMessage: {
      en: `Namaste Aaradhya Ji, I saw the ${nameEn} (${titleEn}) banner and would like to know about available private consultation slots.`,
      hi: `नमस्ते आराध्या जी, मैंने ${nameHi} (${titleHi}) बैनर देखा। कृपया निजी परामर्श स्लॉट की जानकारी दें।`,
    },
    placements: Array.isArray(row.placements) ? row.placements : [],
  };
}

async function readJsonSafe<T>(response: Response): Promise<T | null> {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) return null;
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function extractApiError(data: unknown, fallback: string): string {
  if (data && typeof data === 'object' && 'error' in data) {
    const err = (data as { error?: unknown }).error;
    if (typeof err === 'string' && err.trim().length > 0) {
      if ('details' in data && Array.isArray((data as { details?: unknown[] }).details)) {
        const first = (data as { details: Array<{ field?: string; message?: string }> }).details[0];
        if (first?.message) {
          return first.field ? `${first.field}: ${first.message}` : first.message;
        }
      }
      return err;
    }
  }
  return fallback;
}

/**
 * Fetches currently published & IST date-valid festivals from the public endpoint.
 * Throws if unavailable or non-JSON so callers can cleanly fall back to static config.
 */
export async function fetchPublicFestivals(
  signal?: AbortSignal
): Promise<ApiFestivalOffer[]> {
  const response = await fetch('/api/festivals', {
    method: 'GET',
    credentials: 'same-origin',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Public festivals API returned ${response.status}`);
  }

  const data = await readJsonSafe<{ festivals?: unknown }>(response);
  if (!data || !Array.isArray(data.festivals)) {
    throw new Error('Unexpected response format from public festivals API');
  }

  return data.festivals as ApiFestivalOffer[];
}

export async function checkAdminSession(): Promise<AdminUserSummary | null> {
  const response = await fetch('/api/auth/me', {
    method: 'GET',
    credentials: 'same-origin',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) return null;
  const data = await readJsonSafe<{ authenticated?: boolean; admin?: AdminUserSummary }>(
    response
  );
  if (data?.authenticated && data.admin) {
    return data.admin;
  }
  return null;
}

export async function adminLogin(
  email: string,
  password: string
): Promise<AdminUserSummary> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await readJsonSafe<{ admin?: AdminUserSummary; error?: string }>(response);
  if (!response.ok || !data?.admin) {
    throw new Error(extractApiError(data, 'Login failed. Please check your email and password.'));
  }
  return data.admin;
}

export async function adminLogout(): Promise<void> {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'same-origin',
  });
}

export async function fetchAdminFestivals(): Promise<{
  festivals: ApiFestivalOffer[];
  todayIst: string;
}> {
  const response = await fetch('/api/festivals?scope=admin', {
    method: 'GET',
    credentials: 'same-origin',
    headers: { Accept: 'application/json' },
  });
  const data = await readJsonSafe<{
    festivals?: ApiFestivalOffer[];
    todayIst?: string;
    error?: string;
  }>(response);
  if (response.status === 401) {
    throw new Error('UNAUTHORIZED');
  }
  if (!response.ok || !data || !Array.isArray(data.festivals)) {
    throw new Error(extractApiError(data, 'Could not load festival offers.'));
  }
  return {
    festivals: data.festivals,
    todayIst: data.todayIst || new Date().toISOString().slice(0, 10),
  };
}

export async function createAdminFestival(
  payload: FestivalOfferPayload
): Promise<ApiFestivalOffer> {
  const response = await fetch('/api/festivals', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await readJsonSafe<{ festival?: ApiFestivalOffer; error?: string }>(response);
  if (response.status === 401) throw new Error('UNAUTHORIZED');
  if (!response.ok || !data?.festival) {
    throw new Error(extractApiError(data, 'Could not create festival offer.'));
  }
  return data.festival;
}

export async function updateAdminFestival(
  id: number,
  payload: FestivalOfferPayload
): Promise<ApiFestivalOffer> {
  const response = await fetch(`/api/festivals/${id}`, {
    method: 'PUT',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await readJsonSafe<{ festival?: ApiFestivalOffer; error?: string }>(response);
  if (response.status === 401) throw new Error('UNAUTHORIZED');
  if (!response.ok || !data?.festival) {
    throw new Error(extractApiError(data, 'Could not update festival offer.'));
  }
  return data.festival;
}

export async function toggleFestivalPublish(
  id: number,
  isPublished: boolean
): Promise<ApiFestivalOffer> {
  const response = await fetch(`/api/festivals/${id}`, {
    method: 'PATCH',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ is_published: isPublished }),
  });
  const data = await readJsonSafe<{ festival?: ApiFestivalOffer; error?: string }>(response);
  if (response.status === 401) throw new Error('UNAUTHORIZED');
  if (!response.ok || !data?.festival) {
    throw new Error(extractApiError(data, 'Could not update publish status.'));
  }
  return data.festival;
}

export async function deleteAdminFestival(id: number): Promise<void> {
  const response = await fetch(`/api/festivals/${id}`, {
    method: 'DELETE',
    credentials: 'same-origin',
    headers: { Accept: 'application/json' },
  });
  const data = await readJsonSafe<{ ok?: boolean; error?: string }>(response);
  if (response.status === 401) throw new Error('UNAUTHORIZED');
  if (!response.ok) {
    throw new Error(extractApiError(data, 'Could not delete festival offer.'));
  }
}

const ALLOWED_UPLOAD_TYPES = new Set(['image/webp', 'image/jpeg', 'image/png']);
const MAX_UPLOAD_BYTES = 3.5 * 1024 * 1024;

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadFestivalImage(file: File): Promise<UploadResult> {
  if (!ALLOWED_UPLOAD_TYPES.has(file.type.toLowerCase())) {
    throw new Error('Only WebP, JPEG, or PNG images are allowed.');
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Image size must be between 1 byte and 3.5 MB.');
  }

  const dataBase64 = await readFileAsBase64(file);
  const response = await fetch('/api/festivals/upload', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      filename: file.name,
      contentType: file.type.toLowerCase(),
      dataBase64,
    }),
  });
  const data = await readJsonSafe<UploadResult & { ok?: boolean; error?: string }>(response);
  if (response.status === 401) throw new Error('UNAUTHORIZED');
  if (!response.ok || !data?.url) {
    throw new Error(extractApiError(data, 'Image upload failed. Please try again.'));
  }
  return {
    url: data.url,
    pathname: data.pathname,
    contentType: data.contentType,
    size: data.size,
  };
}
