import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
  Globe2,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { StructuredData } from '@/src/components/common/StructuredData';
import { WomenSafeSpaceSection } from '@/src/components/common/WomenSafeSpaceSection';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  GLOBAL_LOCATIONS_DATA,
  TOTAL_GLOBAL_COUNTRIES,
  type GlobalRegionId,
} from '@/src/data/globalLocationsData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import {
  BRAND_NAME,
  SCHEMA_IDS,
  SERVED_COUNTRY_CODES,
  toAbsoluteUrl,
} from '@/src/lib/siteConfig';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

export function LocationsPage() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';
  const [activeRegion, setActiveRegion] = useState<'all' | GlobalRegionId>('all');
  const [query, setQuery] = useState('');

  useDocumentTitle(
    isHi
      ? 'भारत व १८ देश — वैश्विक शहर निर्देशिका | एस्ट्रो बुलबुल जोशी'
      : 'Global Cities & Countries Served | Astro Bulbul Joshi',
    isHi
      ? 'भारत, कनाडा, USA, UK, जर्मनी, UAE, क़तर, ओमान, कुवैत, ऑस्ट्रेलिया, न्यूज़ीलैंड, नेपाल, मॉरीशस, सिंगापुर, मलेशिया, फ़िजी, दक्षिण अफ़्रीका व केन्या के शहर।'
      : 'Women-only Vedic astrology cities across India, Canada, USA, UK, Germany, UAE, Qatar, Oman, Kuwait, Australia, NZ, Nepal, Mauritius, Singapore & more.',
    {
      lang: language,
      canonicalPath: ROUTES.locations,
      ogImage: '/src/assets/images/abroad_career_woman_1797834509747.webp',
    }
  );

  const areaServedSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${toAbsoluteUrl(ROUTES.locations)}#service`,
      url: toAbsoluteUrl(ROUTES.locations),
      name: `Private Vedic Astrology & Relationship Guidance Across ${TOTAL_GLOBAL_COUNTRIES} Countries`,
      serviceType: 'Private Consultations for Women — Vedic Astrology & Relationship Guidance',
      provider: {
        '@type': 'Person',
        '@id': SCHEMA_IDS.person,
        name: BRAND_NAME,
      },
      availableLanguage: ['English', 'Hindi'],
      areaServed: [...SERVED_COUNTRY_CODES],
    }),
    []
  );

  const normalizedQuery = query.trim().toLowerCase();

  const visibleRegions = useMemo(() => {
    return GLOBAL_LOCATIONS_DATA.filter(
      (region) => activeRegion === 'all' || region.id === activeRegion
    )
      .map((region) => {
        if (!normalizedQuery) return region;
        const matchingCountries = region.countries.filter((country) => {
          const countryMatch =
            country.countryName.en.toLowerCase().includes(normalizedQuery) ||
            country.countryName.hi.toLowerCase().includes(normalizedQuery);
          const cityMatch = country.cities.some((city) =>
            city.toLowerCase().includes(normalizedQuery)
          );
          return countryMatch || cityMatch;
        });
        return { ...region, countries: matchingCountries };
      })
      .filter((region) => region.countries.length > 0);
  }, [activeRegion, normalizedQuery]);

  const totalCitiesCount = useMemo(
    () =>
      GLOBAL_LOCATIONS_DATA.reduce(
        (sum, region) =>
          sum + region.countries.reduce((cSum, c) => cSum + c.cities.length, 0),
        0
      ),
    []
  );

  return (
    <div className="bg-[#FCF7ED]">
      <StructuredData id="global-locations-service" data={areaServedSchema} />

      <EditorialBanner
        breadcrumbs={[
          { label: isHi ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: isHi ? 'वैश्विक शहर व देश' : 'Global Locations' },
        ]}
        kicker={
          isHi
            ? `भारत एवं विश्व · ${TOTAL_GLOBAL_COUNTRIES} देश`
            : `INDIA & GLOBAL DIASPORA · ${TOTAL_GLOBAL_COUNTRIES} COUNTRIES`
        }
        sanskrit="देश-विदेश में नारी संवाद व मार्गदर्शन"
        title={
          isHi
            ? 'भारत व विश्वभर के सभी प्रमुख शहर जहाँ से महिलाएँ जुड़ती हैं'
            : 'Cities & Countries Served Online Across India & Worldwide'
        }
        description={
          isHi
            ? 'दिल्ली, मुंबई व जयपुर से लेकर ब्रैम्पटन, साउथॉल (लंदन), एडिसन, दुबई, दोहा, मेलबर्न, सिंगापुर, काठमांडू व डरबन तक—अपने शहर के समय अनुसार गोपनीय बात करें।'
            : 'From Delhi NCR, Mumbai, and Jaipur to Brampton, Southall (London), Edison, Dubai, Doha, Melbourne, Singapore, Kathmandu, and Durban—consult comfortably in your local time zone.'
        }
        imageSrc="/src/assets/images/abroad_career_woman_1797834509747.webp"
        imageAlt={
          isHi
            ? 'विदेश व भारत में रह रहीं महिलाओं हेतु ऑनलाइन वैदिक ज्योतिष परामर्श'
            : 'Calm Indian woman abroad journaling by sunlit window representing global online Vedic astrology'
        }
        imageAspect="fourThree"
        imageCaption={
          isHi
            ? `${TOTAL_GLOBAL_COUNTRIES} देश · ${totalCitiesCount}+ प्रमुख शहर · १००% गोपनीय`
            : `${TOTAL_GLOBAL_COUNTRIES} Countries · ${totalCitiesCount}+ Major Cities · Women Only`
        }
        isHindi={isHi}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(
                'Namaste Bulbul Joshi Ji, I found my city on your Global Locations page and would like a private consultation.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] max-w-full px-4 sm:px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold text-center transition-colors whitespace-normal sm:whitespace-nowrap sm:shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'WhatsApp पर शहर लिखें' : 'Message Your City on WhatsApp'}</span>
            </a>
            <Button to={ROUTES.booking} variant="primary" size="lg">
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'स्लॉट बुक करें' : 'Reserve Private Slot'}</span>
            </Button>
          </div>
        }
      />

      {/* Region Filters & Quick City Search */}
      <section className="py-8 sm:py-10 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container className="space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label={isHi ? 'क्षेत्र के अनुसार फ़िल्टर करें' : 'Filter locations by region'}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeRegion === 'all'}
                onClick={() => setActiveRegion('all')}
                className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  activeRegion === 'all'
                    ? 'bg-[#241937] text-[#FCF7ED]'
                    : 'bg-[#FFFDF9] text-[#433A4B] border border-[#C89535]/35 hover:text-[#231936]'
                }`}
              >
                {isHi ? `सभी क्षेत्र (${TOTAL_GLOBAL_COUNTRIES})` : `All Regions (${TOTAL_GLOBAL_COUNTRIES})`}
              </button>

              {GLOBAL_LOCATIONS_DATA.map((region) => {
                const selected = activeRegion === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveRegion(region.id)}
                    className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#241937] text-[#FCF7ED]'
                        : 'bg-[#FFFDF9] text-[#433A4B] border border-[#C89535]/35 hover:text-[#231936]'
                    }`}
                  >
                    {t(region.tabLabel)}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#9A6E1C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isHi ? 'शहर या देश खोजें…' : 'Search city or country…'}
                aria-label={isHi ? 'शहर या देश खोजें' : 'Search city or country'}
                className="w-full min-h-[42px] pl-10 pr-4 rounded-full border border-[#C89535]/45 bg-[#FFFDF9] text-base sm:text-sm text-[#231936] placeholder:text-[#7B6E86] focus:outline-none focus:ring-2 focus:ring-[#C89535]"
              />
            </div>
          </div>

          <p className="inline-flex items-center gap-1.5 text-xs text-[#433A4B]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1B6B46] shrink-0" aria-hidden="true" />
            <span>
              {isHi
                ? 'सभी परामर्श ऑनलाइन (WhatsApp वीडियो, ऑडियो कॉल व वॉइस नोट) होते हैं। कोई शुल्क वेबसाइट पर नहीं दिखाया जाता—सभी विवरण कॉल पर निजी रूप से तय होते हैं।'
                : 'All consultations are held privately online via WhatsApp video, audio call, or voice notes. Consultation details are shared privately on call.'}
            </span>
          </p>
        </Container>
      </section>

      {/* Regional Country & City Directory */}
      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="space-y-14">
          {visibleRegions.length === 0 ? (
            <div className="editorial-card rounded-2xl p-8 bg-[#FFFDF9] text-center space-y-3">
              <p className="text-sm text-[#433A4B]">
                {isHi
                  ? 'यह शहर सूची में नहीं मिला—चिंता न करें, हम दुनिया के किसी भी देश से ऑनलाइन परामर्श देती हैं।'
                  : 'That city was not found in the quick list—we consult privately online across every country and time zone.'}
              </p>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setQuery('');
                  setActiveRegion('all');
                }}
              >
                {isHi ? 'सभी शहर दिखाएँ' : 'Show All Countries & Cities'}
              </Button>
            </div>
          ) : (
            visibleRegions.map((region) => (
              <div key={region.id} id={region.id} className="space-y-6">
                <SectionHeading
                  sanskritLabel={region.sanskritLabel}
                  kicker={t(region.tabLabel).toUpperCase()}
                  title={t(region.heading)}
                  subtitle={t(region.description)}
                />

                <div
                  className={`grid grid-cols-1 gap-5 ${
                    region.countries.length === 1
                      ? 'md:grid-cols-1'
                      : 'md:grid-cols-2'
                  }`}
                >
                  {region.countries.map((country) => (
                    <article
                      key={country.countryCode}
                      className="editorial-card rounded-2xl p-6 bg-[#FFFDF9] flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#C89535]/20">
                          <div>
                            <h3
                              className={`text-xl font-semibold text-[#231936] flex items-center gap-2 ${
                                isHi ? 'font-hindi' : 'font-editorial'
                              }`}
                            >
                              <Globe2 className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                              <span>{t(country.countryName)}</span>
                            </h3>
                            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6178]">
                              <Clock className="w-3.5 h-3.5 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                              <span>
                                {country.timezone} · {t(country.callWindow)}
                              </span>
                            </p>
                          </div>

                          <span className="text-[11px] font-semibold tracking-[0.08em] text-[#9A6E1C] uppercase">
                            {country.cities.length} {country.cities.length === 1 ? (isHi ? 'प्रमुख क्षेत्र' : 'Hub') : (isHi ? 'प्रमुख शहर' : 'Cities')}
                          </span>
                        </div>

                        <p className="text-sm text-[#433A4B] leading-[1.68]">
                          {t(country.note)}
                        </p>

                        <div className="space-y-2">
                          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{isHi ? 'मुख्य सेवा शहर' : 'Featured Cities & Areas'}</span>
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {country.cities.map((city) => {
                              const isHit =
                                normalizedQuery.length > 0 &&
                                city.toLowerCase().includes(normalizedQuery);
                              return (
                                <span
                                  key={city}
                                  className={`px-3 py-1 rounded-full text-xs font-medium border ${
                                    isHit
                                      ? 'bg-[#241937] text-[#FCF7ED] border-[#241937]'
                                      : 'bg-[#FCF7ED] text-[#352C40] border-[#C89535]/30'
                                  }`}
                                >
                                  {city}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#C89535]/15 flex flex-wrap items-center gap-3">
                        <a
                          href={buildWhatsAppUrl(t(country.whatsappPrompt))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>
                            {isHi
                              ? `${t(country.countryName)} से बात करें`
                              : `WhatsApp · ${country.countryCode}`}
                          </span>
                        </a>

                        {country.dedicatedPath && (
                          <Link
                            to={country.dedicatedPath}
                            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full border border-[#C89535] bg-[#FCF7ED] text-[#241937] hover:bg-[#F5EAD5] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                          >
                            <span>
                              {isHi ? 'विस्तृत पृष्ठ पढ़ें' : 'Full Country Page'}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))
          )}
        </Container>
      </section>

      <WomenSafeSpaceSection />
    </div>
  );
}
