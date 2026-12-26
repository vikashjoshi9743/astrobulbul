import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import { BrandMark } from '@/src/components/common/BrandMark';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { NAVIGATION_ITEMS, TRUST_LINKS, VEDIC_PATHWAYS } from '@/src/data/navigation';
import {
  MAIN_SERVICE_CATEGORIES,
  TOTAL_SUB_SERVICES,
  type MainServiceCategoryId,
} from '@/src/data/serviceCategoriesData';
import { SITE_COPY } from '@/src/data/translations';
import { ROUTES } from '@/src/lib/routes';
import {
  getServiceCategoryIcon,
  getSubServiceIcon,
} from '@/src/lib/serviceIcons';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const isHi = language === 'hi';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [activeCatId, setActiveCatId] = useState<MainServiceCategoryId>(
    MAIN_SERVICE_CATEGORIES[0].id
  );
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const location = useLocation();

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openServicesMenu = () => {
    clearCloseTimer();
    setServicesMenuOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setServicesMenuOpen(false);
    }, 150);
  };

  const closeAllMenus = () => {
    clearCloseTimer();
    setServicesMenuOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  useEffect(() => {
    closeAllMenus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !servicesMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAllMenus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobileOpen, servicesMenuOpen]);

  const activeCategory =
    MAIN_SERVICE_CATEGORIES.find((cat) => cat.id === activeCatId) ??
    MAIN_SERVICE_CATEGORIES[0];

  const whatsappHref = buildWhatsAppUrl(
    isHi
      ? 'नमस्ते आराध्या जी, मुझे ज्योतिष परामर्श / बुकिंग की जानकारी चाहिए।'
      : 'Namaste Aaradhya Ji, I would like an astrology consultation.'
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-shadow duration-200 bg-[#FCF7ED] border-b border-[#C89535]/28 pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] ${
        scrolled || mobileOpen || servicesMenuOpen
          ? 'shadow-[0_10px_28px_-18px_rgba(35,25,54,0.22)]'
          : ''
      }`}
    >
      <Container className="max-[339px]:px-2.5">
        <div className="flex h-16 sm:h-[72px] items-center justify-between gap-2 max-[339px]:gap-1.5 sm:gap-4 xl:gap-6">
          {/* Brand Identity */}
          <Link
            to={ROUTES.home}
            aria-label="ASTRO AARADHYA Home"
            className="inline-flex items-center shrink-0 max-[339px]:shrink max-[339px]:min-w-0 rounded-sm focus-visible:outline-2 focus-visible:outline-[#9A6E1C]"
          >
            <span className="hidden sm:inline-flex">
              <BrandMark />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandMark compact />
            </span>
          </Link>

          {/* Primary Desktop Navigation */}
          <nav
            aria-label={t(SITE_COPY.nav.primaryNavAria)}
            className="hidden xl:flex items-center gap-5 2xl:gap-7"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const isServices = item.path === ROUTES.services;

              if (isServices) {
                return (
                  <div
                    key={item.key}
                    className="relative flex items-center"
                    onMouseEnter={openServicesMenu}
                    onMouseLeave={scheduleCloseServicesMenu}
                    onFocus={openServicesMenu}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        scheduleCloseServicesMenu();
                      }
                    }}
                  >
                    <NavLink
                      to={item.path}
                      aria-haspopup="menu"
                      aria-expanded={servicesMenuOpen}
                      className={({ isActive }) =>
                        `relative inline-flex items-center gap-1 py-2 text-sm font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                          isActive || servicesMenuOpen
                            ? 'text-[#9A6E1C]'
                            : 'text-[#433A4B] hover:text-[#231936]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{t(item.label)}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-150 ${
                              servicesMenuOpen ? 'rotate-180 text-[#9A6E1C]' : 'opacity-75'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#C89535] transition-opacity duration-150 ${
                              isActive || servicesMenuOpen ? 'opacity-100' : 'opacity-0'
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.key}
                  to={item.path}
                  end={item.path === ROUTES.home}
                  onMouseEnter={() => {
                    clearCloseTimer();
                    setServicesMenuOpen(false);
                  }}
                  className={({ isActive }) =>
                    `relative py-2 text-sm font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'text-[#9A6E1C]'
                        : 'text-[#433A4B] hover:text-[#231936]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{t(item.label)}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#C89535] transition-opacity duration-150 ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Controls: WhatsApp CTA, Language Toggle & Mobile Drawer Trigger */}
          <div className="flex items-center gap-1.5 max-[339px]:gap-1 sm:gap-3 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <div
              role="group"
              aria-label={t(SITE_COPY.languageToggle.ariaLabel)}
              className="inline-flex items-center rounded-full border border-[#C89535]/40 bg-[#F5ECDA] p-0.5"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`min-h-[34px] max-[339px]:min-h-[32px] sm:min-h-[38px] px-2 max-[339px]:px-1.5 sm:px-3 rounded-full text-[11px] max-[339px]:text-[10px] sm:text-xs font-medium tracking-[0.03em] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#241937] text-[#FCF7ED]'
                    : 'text-[#433A4B] hover:text-[#231936]'
                }`}
              >
                {SITE_COPY.languageToggle.englishLabel}
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                aria-pressed={language === 'hi'}
                className={`min-h-[34px] max-[339px]:min-h-[32px] sm:min-h-[38px] px-2 max-[339px]:px-1.5 sm:px-3 rounded-full text-[11px] max-[339px]:text-[10px] sm:text-xs font-medium font-hindi whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  language === 'hi'
                    ? 'bg-[#241937] text-[#FCF7ED]'
                    : 'text-[#433A4B] hover:text-[#231936]'
                }`}
              >
                {SITE_COPY.languageToggle.hindiLabel}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-cosmic-navigation"
              aria-label={
                mobileOpen ? t(SITE_COPY.nav.closeMenu) : t(SITE_COPY.nav.openMenu)
              }
              className="xl:hidden inline-flex items-center justify-center min-w-[40px] min-h-[40px] max-[339px]:min-w-[36px] max-[339px]:min-h-[36px] sm:min-w-[44px] sm:min-h-[44px] rounded-full border border-[#C89535]/40 bg-[#FFFDF9] text-[#231936] hover:border-[#9A6E1C] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Desktop Hover Mega-Dropdown for Services (7 Categories × 46 Sub-Services) */}
      {servicesMenuOpen && (
        <div
          id="services-mega-dropdown"
          role="menu"
          aria-label={isHi ? 'ज्योतिष सेवा श्रेणियाँ' : 'Astrology Service Categories'}
          onMouseEnter={openServicesMenu}
          onMouseLeave={scheduleCloseServicesMenu}
          className="hidden xl:block absolute inset-x-0 top-full border-t border-[#C89535]/25 border-b border-b-[#C89535]/35 bg-[#FCF7ED] shadow-[0_24px_48px_-20px_rgba(35,25,54,0.28)]"
        >
          <Container className="py-6">
            <div className="grid grid-cols-12 gap-6 items-start">
              {/* Left Rail: 7 Main Categories */}
              <div className="col-span-4 border-r border-[#C89535]/25 pr-5 space-y-1">
                <p
                  className={`px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A6E1C] ${
                    isHi ? 'font-hindi' : ''
                  }`}
                >
                  {isHi
                    ? `${MAIN_SERVICE_CATEGORIES.length} मुख्य श्रेणियाँ · ${TOTAL_SUB_SERVICES} सेवाएँ`
                    : `${MAIN_SERVICE_CATEGORIES.length} Main Categories · ${TOTAL_SUB_SERVICES} Readings`}
                </p>

                {MAIN_SERVICE_CATEGORIES.map((category) => {
                  const isActive = category.id === activeCategory.id;
                  const CatIcon = getServiceCategoryIcon(category.id);
                  return (
                    <Link
                      key={category.id}
                      to={`${ROUTES.services}?category=${category.id}`}
                      role="menuitem"
                      onMouseEnter={() => setActiveCatId(category.id)}
                      onFocus={() => setActiveCatId(category.id)}
                      onClick={closeAllMenus}
                      className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                        isActive
                          ? 'bg-[#241937] text-[#FCF7ED] font-semibold'
                          : 'text-[#231936] hover:bg-[#F5ECDA] font-medium'
                      } ${isHi ? 'font-hindi' : ''}`}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <CatIcon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-[#E6C272]' : 'text-[#4B2E8A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{t(category.title)}</span>
                      </span>
                      <span
                        className={`text-xs tabular-nums shrink-0 ${
                          isActive ? 'text-[#E6C272]' : 'text-[#9A6E1C]'
                        }`}
                      >
                        {category.services.length}
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Right Panel: Selected Category Photo + All Sub-Services */}
              <div className="col-span-8 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-5 pb-4 border-b border-[#C89535]/20">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-20 h-14 rounded-xl overflow-hidden bg-[#F5ECDA] border border-[#C89535]/30 shrink-0">
                      <img
                        src={activeCategory.photo}
                        alt={t(activeCategory.photoAlt)}
                        width={1200}
                        height={896}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className={`text-xl font-semibold text-[#231936] truncate ${
                          isHi ? 'font-hindi' : 'font-editorial'
                        }`}
                      >
                        {t(activeCategory.title)}
                      </h3>
                      <p
                        className={`text-xs text-[#6E6178] mt-0.5 line-clamp-1 ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        {t(activeCategory.tagline)}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`${ROUTES.services}?category=${activeCategory.id}`}
                    onClick={closeAllMenus}
                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full border border-[#C89535]/45 bg-[#FFFDF9] hover:border-[#241937] text-xs font-semibold text-[#231936] whitespace-nowrap shrink-0 transition-colors ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    <span>
                      {isHi ? 'पूरी श्रेणी देखें' : `View Category (${activeCategory.services.length})`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>

                {/* Sub-services Grid (Links straight to Booking with topic pre-selected) */}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                  {activeCategory.services.map((sub) => {
                    const SubIcon = getSubServiceIcon(sub.id, activeCategory.id);
                    return (
                      <Link
                        key={sub.id}
                        to={`${ROUTES.booking}?service=${sub.bookingServiceId}&topic=${sub.id}`}
                        role="menuitem"
                        onClick={closeAllMenus}
                        className="group flex items-start gap-2.5 rounded-xl border border-transparent hover:border-[#C89535]/35 hover:bg-[#FFFDF9] px-3 py-2.5 transition-colors"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4EEF9] border border-[#4B2E8A]/18 text-[#4B2E8A] group-hover:bg-[#4B2E8A] group-hover:text-[#FCF7ED] transition-colors"
                        >
                          <SubIcon className="w-3.5 h-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-[13px] font-semibold text-[#231936] group-hover:text-[#4B2E8A] leading-snug ${
                              isHi ? 'font-hindi' : ''
                            }`}
                          >
                            {t(sub.title)}
                          </p>
                          <p
                            className={`text-[11px] text-[#6E6178] mt-0.5 truncate ${
                              isHi ? 'font-hindi' : ''
                            }`}
                          >
                            {t(sub.chartFocus)}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Bottom Quick Actions Bar */}
                <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#C89535]/20">
                  <Link
                    to={ROUTES.services}
                    onClick={closeAllMenus}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6E1C] hover:text-[#231936] transition-colors ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    <span>
                      {isHi
                        ? `सभी ${MAIN_SERVICE_CATEGORIES.length} श्रेणियाँ व ${TOTAL_SUB_SERVICES} परामर्श देखें`
                        : `Browse All ${MAIN_SERVICE_CATEGORIES.length} Categories & ${TOTAL_SUB_SERVICES} Readings`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>

                  <Link
                    to={ROUTES.booking}
                    onClick={closeAllMenus}
                    className={`inline-flex items-center gap-1.5 min-h-[36px] px-4 py-1.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#35254F] text-xs font-semibold transition-colors whitespace-nowrap ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isHi ? 'कॉल स्लॉट बुक करें' : 'Book Consultation'}</span>
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </div>
      )}

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-cosmic-navigation"
          className="xl:hidden border-t border-[#C89535]/25 bg-[#FCF7ED] max-h-[calc(100vh-4rem)] supports-[height:100dvh]:max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] pb-[env(safe-area-inset-bottom)] overflow-y-auto shadow-xl"
        >
          <Container className="py-4 space-y-4">
            <nav
              aria-label={t(SITE_COPY.nav.primaryNavAria)}
              className="grid grid-cols-1 sm:grid-cols-2 gap-1.5"
            >
              {NAVIGATION_ITEMS.map((item) => (
                <NavLink
                  key={item.key}
                  to={item.path}
                  end={item.path === ROUTES.home}
                  onClick={closeAllMenus}
                  className={({ isActive }) =>
                    `flex items-center justify-between min-h-[46px] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#241937] text-[#FCF7ED]'
                        : 'text-[#231936] hover:bg-[#F5ECDA]'
                    }`
                  }
                >
                  <span>{t(item.label)}</span>
                  <span className="text-xs opacity-70" aria-hidden="true">
                    →
                  </span>
                </NavLink>
              ))}
            </nav>

            {/* Expandable 7 Service Categories Shortcut List on Mobile/Tablet */}
            <div className="pt-3 border-t border-[#C89535]/20">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`flex items-center justify-between w-full min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-[0.1em] text-[#9A6E1C] hover:bg-[#F5ECDA] transition-colors cursor-pointer ${
                  isHi ? 'font-hindi normal-case tracking-normal text-sm' : ''
                }`}
              >
                <span>
                  {isHi
                    ? `सेवा श्रेणियाँ (${MAIN_SERVICE_CATEGORIES.length} · ${TOTAL_SUB_SERVICES} परामर्श)`
                    : `Service Categories (${MAIN_SERVICE_CATEGORIES.length} · ${TOTAL_SUB_SERVICES})`}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 px-1">
                  {MAIN_SERVICE_CATEGORIES.map((category) => {
                    const MobIcon = getServiceCategoryIcon(category.id);
                    return (
                      <Link
                        key={category.id}
                        to={`${ROUTES.services}?category=${category.id}`}
                        onClick={closeAllMenus}
                        className={`flex items-center justify-between gap-2 min-h-[40px] px-3 py-2 rounded-lg bg-[#FFFDF9] border border-[#C89535]/25 text-xs font-medium text-[#231936] hover:border-[#9A6E1C] transition-colors ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <MobIcon className="w-3.5 h-3.5 shrink-0 text-[#4B2E8A]" aria-hidden="true" />
                          <span className="truncate">{t(category.title)}</span>
                        </span>
                        <span className="text-[11px] font-semibold text-[#9A6E1C] tabular-nums shrink-0">
                          {category.services.length}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#C89535]/20">
              <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A6E1C]">
                {isHi ? 'वैदिक ज्ञान एवं लेख' : 'Vedic Wisdom & Guides'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {[...TRUST_LINKS, ...VEDIC_PATHWAYS].map((item) => (
                  <NavLink
                    key={item.key}
                    to={item.path}
                    onClick={closeAllMenus}
                    className={({ isActive }) =>
                      `flex items-center min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-[#241937] text-[#FCF7ED]'
                          : 'text-[#433A4B] hover:bg-[#F5ECDA]'
                      }`
                    }
                  >
                    {t(item.label)}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full min-h-[46px] px-4 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isHi
                    ? 'WhatsApp पर आराध्या से जुड़ें'
                    : 'Chat With Aaradhya on WhatsApp'}
                </span>
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
