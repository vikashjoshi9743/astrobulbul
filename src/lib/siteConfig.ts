/**
 * Centralized production site configuration for SEO, canonical URLs,
 * Open Graph tags, and Schema.org structured data.
 *
 * Keeps the current temporary Vercel URL until a custom domain is purchased.
 * Override at build time via VITE_SITE_URL when moving to a custom domain.
 */
const DEFAULT_SITE_URL = 'https://divine-universe01.vercel.app';

const envSiteUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL).trim()
    : '';

export const SITE_URL = (envSiteUrl || DEFAULT_SITE_URL).replace(/\/+$/, '');

export const BRAND_NAME = 'ASTRO BULBUL JOSHI';
export const BRAND_TAGLINE = 'Vedic Astrology & Relationship Guidance';
export const BRAND_SUPPORTING_LINE = 'Private Consultations for Women';

/** Stable Schema.org @id references across all pages */
export const SCHEMA_IDS = {
  website: `${SITE_URL}/#website`,
  person: `${SITE_URL}/#person`,
  service: `${SITE_URL}/#service`,
  organization: `${SITE_URL}/#organization`,
} as const;

/**
 * Consistent ISO 3166-1 alpha-2 country codes matching globalLocationsData.ts
 * (28 countries served online in English and Hindi).
 */
export const SERVED_COUNTRY_CODES = [
  'IN', 'CA', 'US', 'GB', 'DE', 'IE', 'NL', 'CH', 'FR', 'SE',
  'AE', 'SA', 'QA', 'OM', 'KW', 'BH',
  'AU', 'NZ', 'NP', 'MU', 'SG', 'MY', 'HK', 'JP', 'TH', 'FJ',
  'ZA', 'KE',
] as const;

/** Build an absolute canonical/schema URL from a root-relative path. */
export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}
