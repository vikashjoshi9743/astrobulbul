import {
  SAMPLE_PREVIEW_REVIEWS,
  type ClientReviewItem,
  type ReviewLanguage,
} from '@/src/data/reviewsSeedData';

const STORAGE_KEY = 'astro_aaradhya_reviews_preview_v1';

export interface NewReviewInput {
  name: string;
  city: string;
  country: string;
  language: ReviewLanguage;
  rating: number;
  topic: string;
  comment: string;
}

/**
 * Storage boundary for Client Reviews.
 *
 * Currently stores visitor-submitted reviews in browser `localStorage` and
 * merges them with `SAMPLE_PREVIEW_REVIEWS` so the full UI can be tested now.
 *
 * To enable real global reviews visible to ALL visitors later:
 * Replace the body of `loadReviews`, `submitReview`, and `removeLocalReview`
 * with Firebase Firestore calls (`getDocs`, `addDoc`, `deleteDoc`) — no UI
 * component changes will be needed.
 */
function readLocalReviews(): ClientReviewItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ClientReviewItem =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.comment === 'string' &&
        typeof item.rating === 'number' &&
        item.rating >= 1 &&
        item.rating <= 5
    );
  } catch {
    return [];
  }
}

function writeLocalReviews(items: ClientReviewItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota/private-mode restrictions
  }
}

export function loadReviews(): ClientReviewItem[] {
  const local = readLocalReviews();
  return [...local, ...SAMPLE_PREVIEW_REVIEWS];
}

export function submitReview(input: NewReviewInput): ClientReviewItem {
  const safeRating = Math.min(5, Math.max(1, Math.round(input.rating)));
  const entry: ClientReviewItem = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    city: input.city.trim(),
    country: input.country.trim(),
    language: input.language,
    rating: safeRating,
    topic: input.topic.trim() || 'Private Consultation',
    comment: input.comment.trim(),
    createdAt: new Date().toISOString().slice(0, 10),
    isSample: false,
    isLocalDraft: true,
  };

  const existing = readLocalReviews();
  writeLocalReviews([entry, ...existing]);
  return entry;
}

export function removeLocalReview(id: string): ClientReviewItem[] {
  const existing = readLocalReviews().filter((item) => item.id !== id);
  writeLocalReviews(existing);
  return [...existing, ...SAMPLE_PREVIEW_REVIEWS];
}
