import { ROUTES } from '@/src/lib/routes';

export interface CountryRouteEntry {
  slug: 'india' | 'uk' | 'canada' | 'australia' | 'usa' | 'uae';
  path: string;
}

/**
 * Lightweight route-path table for AppRouter so the full bilingual
 * internationalSeoData module stays inside the lazy CountryLandingPage chunk.
 */
export const COUNTRY_ROUTES: readonly CountryRouteEntry[] = [
  { slug: 'india', path: ROUTES.india },
  { slug: 'uk', path: ROUTES.uk },
  { slug: 'canada', path: ROUTES.canada },
  { slug: 'australia', path: ROUTES.australia },
  { slug: 'usa', path: ROUTES.usa },
  { slug: 'uae', path: ROUTES.uae },
] as const;
