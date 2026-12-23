import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MainLayout } from '@/src/components/layout/MainLayout';
import { CITY_ROUTES } from '@/src/data/cityRoutes';
import { COUNTRY_ROUTES } from '@/src/data/countryRoutes';
import { initGlobalTracking } from '@/src/lib/analytics';
import { ROUTES } from '@/src/lib/routes';
import { HomePage } from '@/src/pages/HomePage';

// Lazy-load secondary routes for faster initial Core Web Vitals (LCP / TBT)
const AboutPage = lazy(() => import('@/src/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const BookingPage = lazy(() => import('@/src/pages/BookingPage').then((m) => ({ default: m.BookingPage })));
const CityLandingPage = lazy(() =>
  import('@/src/pages/CityLandingPage').then((m) => ({ default: m.CityLandingPage }))
);
const ContactPage = lazy(() => import('@/src/pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const CountryLandingPage = lazy(() =>
  import('@/src/pages/CountryLandingPage').then((m) => ({ default: m.CountryLandingPage }))
);
const GuideDetailPage = lazy(() =>
  import('@/src/pages/GuideDetailPage').then((m) => ({ default: m.GuideDetailPage }))
);
const GuidesPage = lazy(() => import('@/src/pages/GuidesPage').then((m) => ({ default: m.GuidesPage })));
const LocationsPage = lazy(() => import('@/src/pages/LocationsPage').then((m) => ({ default: m.LocationsPage })));
const LoveMatchPage = lazy(() => import('@/src/pages/LoveMatchPage').then((m) => ({ default: m.LoveMatchPage })));
const NakshatraPage = lazy(() => import('@/src/pages/NakshatraPage').then((m) => ({ default: m.NakshatraPage })));
const NavagrahaPage = lazy(() => import('@/src/pages/NavagrahaPage').then((m) => ({ default: m.NavagrahaPage })));
const NotFoundPage = lazy(() => import('@/src/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const PanchangPage = lazy(() => import('@/src/pages/PanchangPage').then((m) => ({ default: m.PanchangPage })));
const PrivacyFaqPage = lazy(() => import('@/src/pages/PrivacyFaqPage').then((m) => ({ default: m.PrivacyFaqPage })));
const PrivacyPolicyPage = lazy(() =>
  import('@/src/pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const RashisPage = lazy(() => import('@/src/pages/RashisPage').then((m) => ({ default: m.RashisPage })));
const SanatanPage = lazy(() => import('@/src/pages/SanatanPage').then((m) => ({ default: m.SanatanPage })));
const ServicesPage = lazy(() => import('@/src/pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const StoriesPage = lazy(() => import('@/src/pages/StoriesPage').then((m) => ({ default: m.StoriesPage })));
const TermsDisclaimerPage = lazy(() =>
  import('@/src/pages/TermsDisclaimerPage').then((m) => ({ default: m.TermsDisclaimerPage }))
);
const UniversePage = lazy(() => import('@/src/pages/UniversePage').then((m) => ({ default: m.UniversePage })));

function RouteFallback() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="min-h-[60vh] flex items-center justify-center bg-[#FCF7ED] text-sm font-medium text-[#9A6E1C]"
    >
      Loading sanctuary…
    </div>
  );
}

function RouteTracker() {
  const location = useLocation();

  useEffect(() => {
    return initGlobalTracking();
  }, []);

  useEffect(() => {
    const pagePath = location.pathname + location.search;
    const win = window as Window & {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: Record<string, unknown>[];
    };
    if (typeof win.gtag === 'function') {
      win.gtag('config', 'G-KB1V2TRF43', { page_path: pagePath });
    }
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push({ event: 'page_view', page_path: pagePath });
    }
  }, [location.pathname, location.search]);

  return null;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <RouteTracker />
      <MainLayout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path={ROUTES.about} element={<AboutPage />} />
            <Route path={ROUTES.services} element={<ServicesPage />} />
            <Route path={ROUTES.loveMatch} element={<LoveMatchPage />} />
            <Route path={ROUTES.stories} element={<StoriesPage />} />
            <Route path={ROUTES.guides} element={<GuidesPage />} />
            <Route path={`${ROUTES.guides}/:slug`} element={<GuideDetailPage />} />
            <Route path={ROUTES.privacyFaq} element={<PrivacyFaqPage />} />
            <Route path={ROUTES.privacyPolicy} element={<PrivacyPolicyPage />} />
            <Route path={ROUTES.terms} element={<TermsDisclaimerPage />} />
            <Route path={ROUTES.booking} element={<BookingPage />} />
            <Route path={ROUTES.contact} element={<ContactPage />} />

            {/* International SEO Country Landing Pages & Full Directory */}
            <Route path={ROUTES.locations} element={<LocationsPage />} />
            {COUNTRY_ROUTES.map((market) => (
              <Route
                key={market.slug}
                path={market.path}
                element={<CountryLandingPage countrySlug={market.slug} />}
              />
            ))}

            {/* Dedicated City-Wise Local SEO Landing Pages */}
            {CITY_ROUTES.map((city) => (
              <Route
                key={city.slug}
                path={city.path}
                element={<CityLandingPage citySlug={city.slug} />}
              />
            ))}

            <Route path={ROUTES.universe} element={<UniversePage />} />
            <Route path={ROUTES.navagraha} element={<NavagrahaPage />} />
            <Route path={ROUTES.rashis} element={<RashisPage />} />
            <Route path={ROUTES.nakshatra} element={<NakshatraPage />} />
            <Route path={ROUTES.sanatan} element={<SanatanPage />} />
            <Route path={ROUTES.panchang} element={<PanchangPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
