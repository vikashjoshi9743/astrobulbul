import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Lock,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { ClientReviewsSection } from '@/src/components/common/ClientReviewsSection';
import { ConsultationJourneySection } from '@/src/components/common/ConsultationJourneySection';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { EditorialServiceTierCard } from '@/src/components/common/EditorialServiceTierCard';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { FaqAccordionSection } from '@/src/components/common/FaqAccordionSection';
import { StructuredData } from '@/src/components/common/StructuredData';
import { WomenSafeSpaceSection } from '@/src/components/common/WomenSafeSpaceSection';
import { NazarBattuCharm } from '@/src/components/effects/NazarBattuCharm';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { NAZAR_TOTKE_LIST } from '@/src/data/panchangServicesData';
import { FEMALE_ASTROLOGER_PORTRAIT } from '@/src/data/sanatanPoojaData';
import {
  MAIN_SERVICE_CATEGORIES,
  TOTAL_SUB_SERVICES,
  type MainServiceCategoryId,
} from '@/src/data/serviceCategoriesData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { buildSubServiceBullets } from '@/src/lib/serviceBullets';
import {
  BRAND_NAME,
  SCHEMA_IDS,
  SERVED_COUNTRY_CODES,
  toAbsoluteUrl,
} from '@/src/lib/siteConfig';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

type CategoryFilter = 'all' | MainServiceCategoryId;

export function ServicesPage() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const requestedCat = searchParams.get('category');
  const activeCategory: CategoryFilter = MAIN_SERVICE_CATEGORIES.some(
    (c) => c.id === requestedCat
  )
    ? (requestedCat as MainServiceCategoryId)
    : 'all';

  const selectCategory = (catId: CategoryFilter) => {
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') {
      next.delete('category');
    } else {
      next.set('category', catId);
    }
    setSearchParams(next, { replace: true });
  };

  useDocumentTitle(
    isHi
      ? 'महिला ज्योतिष सेवाएँ: 7 श्रेणियाँ व 46 निजी परामर्श'
      : 'Women’s Astrology Services: 7 Categories & 46 Readings',
    isHi
      ? 'प्रेम व रिश्ते, विवाह ज्योतिष, पति व वैवाहिक जीवन, करियर व वित्त, परिवार व संतान, आध्यात्मिक विकास और विशेष टैरो व वैदिक परामर्श।'
      : 'Explore 7 categories and 46 private readings for women: love, marriage astrology, married life, career, family & children, personal growth, Tarot & Vedic.',
    { lang: language }
  );

  const servicesSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': `${toAbsoluteUrl(ROUTES.services)}#itemlist`,
      url: toAbsoluteUrl(ROUTES.services),
      name: `Vedic Astrology & Relationship Guidance Services — ${BRAND_NAME}`,
      itemListElement: MAIN_SERVICE_CATEGORIES.map((category, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: category.title.en,
          description: category.description.en,
          provider: {
            '@type': 'Person',
            '@id': SCHEMA_IDS.person,
            name: BRAND_NAME,
          },
          areaServed: [...SERVED_COUNTRY_CODES],
        },
      })),
    }),
    []
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? MAIN_SERVICE_CATEGORIES
        : MAIN_SERVICE_CATEGORIES.filter((c) => c.id === activeCategory);

    if (!normalizedQuery) return base;

    return base
      .map((cat) => {
        const catMatches =
          cat.title.en.toLowerCase().includes(normalizedQuery) ||
          cat.title.hi.toLowerCase().includes(normalizedQuery) ||
          cat.tagline.en.toLowerCase().includes(normalizedQuery) ||
          cat.tagline.hi.toLowerCase().includes(normalizedQuery);

        const matchingServices = catMatches
          ? cat.services
          : cat.services.filter(
              (sub) =>
                sub.title.en.toLowerCase().includes(normalizedQuery) ||
                sub.title.hi.toLowerCase().includes(normalizedQuery) ||
                sub.summary.en.toLowerCase().includes(normalizedQuery) ||
                sub.summary.hi.toLowerCase().includes(normalizedQuery) ||
                sub.chartFocus.en.toLowerCase().includes(normalizedQuery) ||
                sub.chartFocus.hi.toLowerCase().includes(normalizedQuery)
            );

        if (matchingServices.length === 0) return null;
        return { ...cat, services: matchingServices };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }, [activeCategory, normalizedQuery]);

  const visibleSubCount = filteredCategories.reduce(
    (sum, cat) => sum + cat.services.length,
    0
  );

  const buildTopicWhatsApp = (categoryTitle: string, subTitle?: string) => {
    if (isHi) {
      return buildWhatsAppUrl(
        subTitle
          ? `नमस्ते बुलबुल जोशी जी, मुझे "${categoryTitle} — ${subTitle}" पर गोपनीय परामर्श लेना है।`
          : `नमस्ते बुलबुल जोशी जी, मुझे "${categoryTitle}" से जुड़ी सेवाओं के बारे में बात करनी है।`
      );
    }
    return buildWhatsAppUrl(
      subTitle
        ? `Namaste Bulbul Joshi Ji, I would like private guidance on: ${categoryTitle} — ${subTitle}.`
        : `Namaste Bulbul Joshi Ji, I would like to inquire about your ${categoryTitle} readings.`
    );
  };

  return (
    <div className="bg-[#FCF7ED]">
      <StructuredData id="services-list" data={servicesSchema} />

      <EditorialBanner
        breadcrumbs={[
          { label: isHi ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: isHi ? 'सेवाएँ' : 'Services' },
        ]}
        kicker={
          isHi
            ? 'एस्ट्रो बुलबुल जोशी · 7 श्रेणियाँ व 46 निजी परामर्श'
            : 'ASTRO BULBUL JOSHI · 7 CATEGORIES & 46 READINGS'
        }
        sanskrit={isHi ? 'प्रेम · विवाह · परिवार · करियर · आध्यात्मिक शांति' : undefined}
        title={
          isHi
            ? 'महिलाओं के लिए संपूर्ण ज्योतिष सेवाएँ'
            : 'Complete Astrology Services for Women'
        }
        description={
          isHi
            ? 'प्रेम और रिश्ते, विवाह ज्योतिष, पति व वैवाहिक जीवन, करियर और वित्त, परिवार व संतान, व्यक्तिगत विकास तथा विशेष टैरो-वैदिक परामर्श—एक शांत व गोपनीय स्थान पर।'
            : 'Explore seven thoughtfully organized categories covering love, marriage astrology, married life, career and finance, family and children, personal growth, and special Tarot or Vedic readings.'
        }
        imageSrc={FEMALE_ASTROLOGER_PORTRAIT}
        imageAlt={
          isHi
            ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी अपनी डेस्क पर कुंडली विश्लेषण करती हुई'
            : 'Vedic astrologer Astro Bulbul Joshi smiling at her desk with birth chart and brass lamp'
        }
        imageAspect="fourThree"
        imageCaption={
          isHi
            ? 'महिला से महिला गोपनीय परामर्श · भारत व 18 देश'
            : 'Private Woman-to-Woman Readings · India & 18 Countries'
        }
        isHindi={isHi}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <Button to={ROUTES.booking} variant="primary" size="lg">
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'स्लॉट बुक करें' : 'Book Appointment'}</span>
            </Button>
            <a
              href={buildWhatsAppUrl(
                isHi
                  ? 'नमस्ते बुलबुल जोशी जी, मुझे आपकी ज्योतिष सेवाओं के बारे में मार्गदर्शन चाहिए।'
                  : 'Namaste Bulbul Joshi Ji, I would like help choosing the right astrology reading.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 max-w-full min-h-[48px] px-4 sm:px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold text-center transition-colors whitespace-normal sm:whitespace-nowrap shrink"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'WhatsApp चैट' : 'WhatsApp Bulbul Joshi'}</span>
            </a>
          </div>
        }
      />

      <EmotionalMessageBanner variant="services" />

      {/* Category Tabs, Live Search & 7×46 Catalog on Soft Blush Reference Backdrop */}
      <section
        id="services-catalog"
        className="relative overflow-hidden py-8 sm:py-10 lg:py-20 bg-[#F7EBE3] border-b border-[#DEC9B9]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 180 180"
          fill="none"
          className="pointer-events-none absolute -top-8 -right-8 w-44 h-44 text-[#DFC2B2] opacity-70"
        >
          <circle cx="110" cy="70" r="14" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M110 56C106 32 122 18 128 32C134 44 122 58 110 56ZM124 70C148 64 162 78 148 86C136 92 122 82 124 70ZM110 84C116 108 100 124 92 110C86 98 98 82 110 84ZM96 70C72 76 58 62 72 54C84 48 98 58 96 70Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </svg>
        <Container className="relative z-10 space-y-10">
          {/* Controls Header */}
          <div className="space-y-5 pb-6 border-b border-[#C89535]/25">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Search Box */}
              <div className="relative w-full lg:max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A6E1C]"
                  aria-hidden="true"
                />
                <input
                  id="services-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isHi
                      ? 'खोजें: प्रेम, विवाह, करियर, टैरो...'
                      : 'Search love, marriage, career...'
                  }
                  aria-label={isHi ? 'सेवा खोजें' : 'Search astrology readings'}
                  className={`w-full min-h-[46px] rounded-full border border-[#C89535]/40 bg-[#FFFDF9] pl-10 pr-10 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none ${
                    isHi ? 'font-hindi' : ''
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={isHi ? 'खोज साफ़ करें' : 'Clear search'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#6E6178] hover:text-[#231936] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
                <span className="text-[#433A4B] tabular-nums">
                  {isHi
                    ? `दिखाए गए: ${filteredCategories.length} श्रेणियाँ · ${visibleSubCount} परामर्श`
                    : `Showing ${filteredCategories.length} ${
                        filteredCategories.length === 1 ? 'category' : 'categories'
                      } · ${visibleSubCount} of ${TOTAL_SUB_SERVICES} readings`}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#1B6B46] whitespace-nowrap">
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {isHi
                      ? 'सभी विवरण कॉल पर निजी रूप से साझा'
                      : 'Details shared privately on call'}
                  </span>
                </span>
              </div>
            </div>

            {/* 8 Category Filter Tabs */}
            <div
              role="tablist"
              aria-label={isHi ? 'सेवा श्रेणी चुनें' : 'Filter astrology service categories'}
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => selectCategory('all')}
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-[#241937] text-[#FCF7ED]'
                    : 'bg-[#FFFDF9] text-[#433A4B] border border-[#C89535]/35 hover:border-[#9A6E1C] hover:text-[#231936]'
                } ${isHi ? 'font-hindi' : ''}`}
              >
                {isHi ? `सभी श्रेणियाँ (${MAIN_SERVICE_CATEGORIES.length})` : `All (${MAIN_SERVICE_CATEGORIES.length})`}
              </button>

              {MAIN_SERVICE_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectCategory(cat.id)}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#241937] text-[#FCF7ED]'
                        : 'bg-[#FFFDF9] text-[#433A4B] border border-[#C89535]/35 hover:border-[#9A6E1C] hover:text-[#231936]'
                    } ${isHi ? 'font-hindi' : ''}`}
                  >
                    <span>{t(cat.shortTab)}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isActive ? 'text-[#E6C272]' : 'text-[#9A6E1C]'
                      }`}
                    >
                      {cat.services.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Empty Search State */}
          {filteredCategories.length === 0 ? (
            <div className="editorial-card rounded-2xl p-10 text-center space-y-4">
              <Sparkles className="w-8 h-8 text-[#9A6E1C] mx-auto" aria-hidden="true" />
              <h2
                className={`text-xl font-semibold text-[#231936] ${
                  isHi ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {isHi
                  ? 'इस खोज से मेल खाने वाली कोई सेवा नहीं मिली'
                  : 'No readings matched your search'}
              </h2>
              <p className={`text-sm text-[#433A4B] max-w-md mx-auto ${isHi ? 'font-hindi' : ''}`}>
                {isHi
                  ? 'कृपया दूसरा शब्द आज़माएँ या सभी 7 श्रेणियाँ व 46 परामर्श देखने के लिए फ़िल्टर रीसेट करें।'
                  : 'Try another keyword like love, marriage, career, children, or Tarot—or reset filters to browse all 46 readings.'}
              </p>
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => {
                  setSearchQuery('');
                  selectCategory('all');
                }}
              >
                {isHi ? 'सभी सेवाएँ दिखाएँ' : 'Show All 7 Categories'}
              </Button>
            </div>
          ) : (
            <div className="space-y-14 sm:space-y-16">
              {filteredCategories.map((category) => {
                const catIndex =
                  MAIN_SERVICE_CATEGORIES.findIndex((c) => c.id === category.id) + 1;
                const catLabel = String(catIndex).padStart(2, '0');

                return (
                  <section
                    key={category.id}
                    id={`cat-${category.id}`}
                    aria-labelledby={`heading-${category.id}`}
                    className="space-y-6 scroll-mt-24"
                  >
                    {/* Main Category Banner Card */}
                    <div className="editorial-card rounded-2xl overflow-hidden border-[#C89535]/35 bg-[#FFFDF9]">
                      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                        {/* Category Photo */}
                        <div className="lg:col-span-4 relative aspect-[4/3] lg:aspect-auto lg:min-h-[240px] bg-[#F5ECDA] overflow-hidden">
                          {!imgErrors[category.id] ? (
                            <img
                              src={category.photo}
                              alt={t(category.photoAlt)}
                              width={1200}
                              height={896}
                              loading="lazy"
                              decoding="async"
                              onError={() =>
                                setImgErrors((prev) => ({
                                  ...prev,
                                  [category.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover object-top"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm font-medium text-[#231936]">
                              {t(category.title)}
                            </div>
                          )}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231936]/45 via-transparent to-transparent"
                          />
                          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#241937]/92 px-3 py-1 text-[11px] font-medium text-[#FCF7ED] tabular-nums">
                            <Sparkles
                              className="w-3 h-3 text-[#E6C272] shrink-0"
                              aria-hidden="true"
                            />
                            <span>
                              {isHi
                                ? `${category.services.length} परामर्श सेवाएँ`
                                : `${category.services.length} Readings`}
                            </span>
                          </span>
                        </div>

                        {/* Category Summary & CTAs */}
                        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
                          <div className="space-y-3">
                            <p
                              className={`text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E1C] tabular-nums ${
                                isHi ? 'font-hindi' : ''
                              }`}
                            >
                              {isHi
                                ? `श्रेणी ${catLabel} · महिला ज्योतिष परामर्श`
                                : `Category ${catLabel} · Women-Only Guidance`}
                            </p>

                            <h2
                              id={`heading-${category.id}`}
                              className={`text-2xl sm:text-3xl font-semibold text-[#231936] leading-tight ${
                                isHi ? 'font-hindi' : 'font-editorial'
                              }`}
                            >
                              {t(category.title)}
                            </h2>

                            <p
                              className={`text-sm sm:text-base font-medium text-[#B85A14] ${
                                isHi ? 'font-hindi' : ''
                              }`}
                            >
                              {t(category.tagline)}
                            </p>

                            <p
                              className={`text-sm text-[#433A4B] leading-[1.68] max-w-2xl ${
                                isHi ? 'font-hindi' : ''
                              }`}
                            >
                              {t(category.description)}
                            </p>
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#C89535]/20">
                            <p
                              className={`text-xs text-[#433A4B] ${isHi ? 'font-hindi' : ''}`}
                            >
                              <strong className="font-semibold text-[#9A6E1C]">
                                {isHi ? 'किसके लिए: ' : 'Best for: '}
                              </strong>
                              {t(category.idealFor)}
                            </p>

                            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                              <Button
                                to={`${ROUTES.booking}?service=${category.bookingServiceId}`}
                                variant="primary"
                                size="md"
                              >
                                <span>{isHi ? 'कॉल बुक करें' : 'Book Consultation'}</span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              </Button>
                              <a
                                href={buildTopicWhatsApp(t(category.title))}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                              >
                                <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{isHi ? 'WhatsApp' : 'WhatsApp'}</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sub-Service Cards Grid — Matching 3-Column Rounded Reference Design */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
                      {category.services.map((sub, subIdx) => {
                        const isMiddleFeatured = subIdx % 3 === 1;
                        return (
                          <EditorialServiceTierCard
                            key={sub.id}
                            title={t(sub.title)}
                            imageSrc={sub.photo}
                            imageAlt={
                              isHi
                                ? `${t(sub.title)} — ${t(category.title)}`
                                : `${t(sub.title)} — ${t(category.title)} consultation`
                            }
                            highlightLabel={t(sub.chartFocus)}
                            bullets={buildSubServiceBullets(category, sub, language)}
                            featured={isMiddleFeatured}
                            isHindi={isHi}
                            actions={
                              <div className="grid grid-cols-2 gap-2.5">
                                <Button
                                  to={`${ROUTES.booking}?service=${sub.bookingServiceId}&topic=${sub.id}`}
                                  variant="secondary"
                                  size="md"
                                  className={`w-full px-3 text-xs sm:text-[13px] ${
                                    isMiddleFeatured
                                      ? '!bg-[#7C8460] !border-[#7C8460] !text-[#FCF7ED] hover:!bg-[#6A7150]'
                                      : '!bg-[#FFFDF9] !border-[#C9B3A1] !text-[#4E3629] hover:!border-[#4E3629]'
                                  }`}
                                >
                                  <span>{isHi ? 'स्लॉट बुक' : 'Book Slot'}</span>
                                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                </Button>

                                <a
                                  href={buildTopicWhatsApp(t(category.title), t(sub.title))}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap"
                                >
                                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>{isHi ? 'WhatsApp' : 'WhatsApp'}</span>
                                </a>
                              </div>
                            }
                          />
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          {/* Home & Shop Protection Highlight */}
          <div className="editorial-card rounded-2xl p-6 sm:p-8 border-[#C89535]/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex justify-center bg-[#F7EFE1] rounded-2xl border border-[#C89535]/30 py-6">
                <NazarBattuCharm />
              </div>
              <div className="lg:col-span-8 space-y-5">
                <h2
                  className={`text-2xl font-semibold text-[#231936] ${
                    isHi ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {isHi
                    ? 'दुकान व घर के लिए नज़र दोष व नींबू-मिर्च-कोयला उपाय'
                    : 'Home & Shop Energy Protection Remedies'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {NAZAR_TOTKE_LIST.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#C89535]/30 bg-[#F7EFE1] p-4 space-y-2"
                    >
                      <h3
                        className={`text-sm font-semibold text-[#9A6E1C] ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        {t(item.title)}
                      </h3>
                      <p
                        className={`text-xs text-[#433A4B] leading-[1.65] ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        {t(item.method)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <WomenSafeSpaceSection />
      <ConsultationJourneySection background="cream" showGlobalRegions />
      <ClientReviewsSection limit={6} background="parchment" />
      <FaqAccordionSection background="cream" />
    </div>
  );
}
