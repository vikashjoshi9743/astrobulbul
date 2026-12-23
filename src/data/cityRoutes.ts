export interface CityRouteEntry {
  slug:
    | 'haridwar'
    | 'delhi'
    | 'mumbai'
    | 'london'
    | 'dubai'
    | 'toronto'
    | 'sydney'
    | 'new-york';
  path: string;
  labelEn: string;
  labelHi: string;
}

/**
 * Lightweight route table for AppRouter & Footer so full bilingual citySeoData
 * stays inside the lazy CityLandingPage chunk.
 */
export const CITY_ROUTES: readonly CityRouteEntry[] = [
  { slug: 'haridwar', path: '/astrologer-in-haridwar', labelEn: 'Haridwar', labelHi: 'हरिद्वार' },
  { slug: 'delhi', path: '/astrologer-in-delhi', labelEn: 'Delhi NCR', labelHi: 'दिल्ली NCR' },
  { slug: 'mumbai', path: '/astrologer-in-mumbai', labelEn: 'Mumbai', labelHi: 'मुंबई' },
  { slug: 'london', path: '/astrologer-in-london', labelEn: 'London', labelHi: 'लंदन' },
  { slug: 'dubai', path: '/astrologer-in-dubai', labelEn: 'Dubai', labelHi: 'दुबई' },
  { slug: 'toronto', path: '/astrologer-in-toronto', labelEn: 'Toronto', labelHi: 'टोरंटो' },
  { slug: 'sydney', path: '/astrologer-in-sydney', labelEn: 'Sydney', labelHi: 'सिडनी' },
  { slug: 'new-york', path: '/astrologer-in-new-york', labelEn: 'New York', labelHi: 'न्यूयॉर्क' },
] as const;
