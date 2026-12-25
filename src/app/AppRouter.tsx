import { lazy, Suspense, useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MainLayout } from '@/src/components/layout/MainLayout';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { CITY_ROUTES } from '@/src/data/cityRoutes';
import { COUNTRY_ROUTES } from '@/src/data/countryRoutes';
import { DOCUMENT_TITLE_UPDATED_EVENT } from '@/src/hooks/useDocumentTitle';
import { initGlobalTracking } from '@/src/lib/analytics';
import { ROUTES } from '@/src/lib/routes';
import { HomePage } from '@/src/pages/HomePage';

// Lazy-load secondary routes for faster initial Core Web Vitals (LCP / TBT)
const AboutPage = lazy(() => import('@/src/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const AdminFestivalsPage = lazy(() =>
  import('@/src/pages/AdminFestivalsPage').then((m) => ({ default: m.AdminFestivalsPage }))
);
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
  const { language } = useLanguage();
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="min-h-[60vh] flex items-center justify-center bg-[#FCF7ED] text-sm font-medium text-[#9A6E1C]"
    >
      {language === 'hi' ? 'पृष्ठ लोड हो रहा है…' : 'Loading sanctuary…'}
    </div>
  );
}

function RouteTracker() {
  const location = useLocation();
  const isFirstRenderRef = useRef(true);
  const lastPathnameRef = useRef(location.pathname);
  const pendingNavRef = useRef<{ pagePath: string; pageLocation: string } | null>(null);

  useEffect(() => {
    return initGlobalTracking();
  }, []);

  useEffect(() => {
    const emitPageView = (pagePath: string, pageLocation: string, pageTitle: string) => {
      const win = window as Window & {
        gtag?: (...args: unknown[]) => void;
      };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'page_view', {
          send_to: 'G-KB1V2TRF43',
          page_path: pagePath,
          page_location: pageLocation,
          page_title: pageTitle,
        });
      }
    };

    const handleTitleUpdated = (event: Event) => {
      const pending = pendingNavRef.current;
      if (!pending) return;
      pendingNavRef.current = null;
      const updatedTitle =
        (event as CustomEvent<{ title?: string }>).detail?.title ?? document.title;
      emitPageView(pending.pagePath, pending.pageLocation, updatedTitle);
    };

    window.addEventListener(DOCUMENT_TITLE_UPDATED_EVENT, handleTitleUpdated);
    return () => {
      window.removeEventListener(DOCUMENT_TITLE_UPDATED_EVENT, handleTitleUpdated);
    };
  }, []);

  useEffect(() => {
    // Initial page_view is already fired once by gtag('config', 'G-KB1V2TRF43') in index.html.
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      lastPathnameRef.current = location.pathname;
      return;
    }

    // Never emit GA4 analytics events for private admin routes.
    if (location.pathname.startsWith('/admin')) {
      pendingNavRef.current = null;
      lastPathnameRef.current = location.pathname;
      return;
    }

    const pagePath = location.pathname + location.search;
    const pageLocation = window.location.href;

    // Query-string-only change on the same mounted page: title is already current.
    if (location.pathname === lastPathnameRef.current) {
      pendingNavRef.current = null;
      const win = window as Window & { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'page_view', {
          send_to: 'G-KB1V2TRF43',
          page_path: pagePath,
          page_location: pageLocation,
          page_title: document.title,
        });
      }
      return;
    }

    // Pathname changed: wait for the destination page's useDocumentTitle event (no setTimeout).
    lastPathnameRef.current = location.pathname;
    pendingNavRef.current = { pagePath, pageLocation };
  }, [location.pathname, location.search]);

  return null;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <RouteTracker />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/admin/festivals" element={<AdminFestivalsPage />} />
          <Route
            path="*"
            element={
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
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
