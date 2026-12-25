import { ArrowRight, Calendar, Clock, Globe2, Lock, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { FestivalOfferBanner } from '@/src/components/common/FestivalOfferBanner';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { StructuredData } from '@/src/components/common/StructuredData';
import { WomenSafeSpaceSection } from '@/src/components/common/WomenSafeSpaceSection';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  INTERNATIONAL_HREFLANGS,
  INTERNATIONAL_MARKETS,
  type CountryMarketData,
} from '@/src/data/internationalSeoData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { BRAND_NAME, SCHEMA_IDS, toAbsoluteUrl } from '@/src/lib/siteConfig';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

interface CountryLandingPageProps {
  country?: CountryMarketData;
  countrySlug?: CountryMarketData['slug'];
}

export function CountryLandingPage({
  country: countryProp,
  countrySlug,
}: CountryLandingPageProps) {
  const country =
    countryProp ??
    INTERNATIONAL_MARKETS.find((m) => m.slug === countrySlug) ??
    INTERNATIONAL_MARKETS[0];
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  useDocumentTitle(t(country.seoTitle), t(country.seoDescription), {
    lang: language,
    hreflangs: INTERNATIONAL_HREFLANGS,
    canonicalPath: country.path,
    ogImage: country.heroImage,
  });

  const pageUrl = toAbsoluteUrl(country.path);
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    url: pageUrl,
    name: `Vedic Astrology & Relationship Guidance for Women in ${country.countryName.en}`,
    serviceType: 'Private Consultations for Women — Vedic Astrology & Relationship Guidance',
    provider: {
      '@type': 'Person',
      '@id': SCHEMA_IDS.person,
      name: BRAND_NAME,
    },
    areaServed: {
      '@type': 'Country',
      name: country.countryName.en,
    },
    availableLanguage: ['English', 'Hindi'],
    description: t(country.seoDescription),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: country.faqs.map((faq) => ({
      '@type': 'Question',
      name: isHi ? faq.q.hi : faq.q.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: isHi ? faq.a.hi : faq.a.en,
      },
    })),
  };

  const waHref = buildWhatsAppUrl(t(country.whatsappPrompt));
  const siblingCountries = INTERNATIONAL_MARKETS.filter((m) => m.slug !== country.slug);

  return (
    <div className="bg-[#FCF7ED]">
      <StructuredData id={`country-service-${country.slug}`} data={serviceSchema} />
      <StructuredData id={`country-faq-${country.slug}`} data={faqSchema} />

      <EditorialBanner
        breadcrumbs={[
          { label: isHi ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: t(country.countryName) },
        ]}
        kicker={t(country.kicker)}
        sanskrit={country.sanskritLine}
        title={t(country.h1)}
        description={t(country.intro)}
        imageSrc={country.heroImage}
        imageAlt={t(country.heroAlt)}
        imageAspect="fourThree"
        imageCaption={`${country.timezone} · ${isHi ? '१००% गोपनीय महिला परामर्श' : '100% Private · Woman-to-Woman'}`}
        isHindi={isHi}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'WhatsApp पर बात करें' : 'Message on WhatsApp'}</span>
            </a>
            <Button to={ROUTES.booking} variant="primary" size="lg">
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'स्लॉट बुक करें' : 'Reserve Private Slot'}</span>
            </Button>
          </div>
        }
      />

      {/* Local Session Window & Major Cities Strip */}
      <section className="py-10 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 space-y-1.5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{country.timezone}</span>
            </p>
            <p className="text-base font-semibold text-[#231936]">{t(country.callWindow)}</p>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B6B46]">
              <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t(country.localNote)}</span>
            </p>
          </div>

          <div className="md:col-span-7 md:pl-6 md:border-l md:border-[#C89535]/30 space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6E1C]">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {isHi ? `${t(country.countryName)} में प्रमुख शहर` : `Popular Cities Served Online Across ${country.countryName.en}`}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {country.cities.map((city) => (
                <span
                  key={city}
                  className="px-3 py-1 rounded-full border border-[#C89535]/35 bg-[#FFFDF9] text-xs font-medium text-[#433A4B]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FestivalOfferBanner
        placement="locations"
        withContainer
        compact
        sectionClassName="py-7 sm:py-9 bg-[#FCF7ED] border-b border-[#C89535]/20"
      />

      {/* Market-Specific Topics */}
      <section className="py-9 sm:py-12 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="space-y-10">
          <SectionHeading
            sanskritLabel="स्थानीय जीवन व भावनात्मक स्पष्टता"
            kicker={t(country.countryName).toUpperCase()}
            title={t(country.localFocusTitle)}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {country.localFocusPoints.map((pt, idx) => (
              <article key={pt.title.en} className="editorial-card rounded-2xl p-6 bg-[#FFFDF9] space-y-3">
                <span className="font-editorial text-2xl font-semibold text-[#9A6E1C] tabular-nums">
                  0{idx + 1}
                </span>
                <h3
                  className={`text-lg font-semibold text-[#231936] leading-snug ${
                    isHi ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {t(pt.title)}
                </h3>
                <p className="text-sm text-[#433A4B] leading-[1.7]">{t(pt.body)}</p>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button to={ROUTES.services} variant="secondary" size="md">
              <Sparkles className="w-4 h-4 text-[#9A6E1C]" aria-hidden="true" />
              <span>{isHi ? 'सभी 9 सेवाएँ देखें' : 'Explore All 9 Readings'}</span>
            </Button>
            <Button to={ROUTES.loveMatch} variant="secondary" size="md">
              <span>{isHi ? 'गुण मिलान जांचें' : 'Check Love Match'}</span>
            </Button>
            <Button to={ROUTES.guides} variant="secondary" size="md">
              <span>{isHi ? 'उपयोगी लेख पढ़ें' : 'Read Calm Guides'}</span>
            </Button>
          </div>
        </Container>
      </section>

      {/* Country-Specific FAQs */}
      <section className="py-8 sm:py-10 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container className="max-w-4xl space-y-6">
          <SectionHeading
            sanskritLabel="सामान्य प्रश्न"
            kicker={isHi ? 'त्वरित उत्तर' : 'COUNTRY FAQ'}
            title={
              isHi
                ? `${t(country.countryName)} से जुड़ी प्रमुख शंकाएँ`
                : `Questions Women in ${country.countryName.en} Ask`
            }
          />
          <div className="space-y-4">
            {country.faqs.map((faq) => (
              <article key={faq.q.en} className="editorial-card rounded-2xl p-6 bg-[#FFFDF9] space-y-2">
                <h3
                  className={`text-base sm:text-lg font-semibold text-[#231936] ${
                    isHi ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {t(faq.q)}
                </h3>
                <p className="text-sm text-[#433A4B] leading-[1.7]">{t(faq.a)}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <WomenSafeSpaceSection />

      {/* Sibling Regions Internal Linking */}
      <section className="py-10 sm:py-12 bg-[#FCF7ED]">
        <Container className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
              <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'अन्य देश जहाँ हमारी सेवाएँ उपलब्ध हैं' : 'Other Regions We Serve Privately'}</span>
            </p>
            <Link
              to={ROUTES.locations}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#231936] hover:text-[#9A6E1C] underline underline-offset-4 decoration-[#C89535]/60 transition-colors whitespace-nowrap"
            >
              <span>{isHi ? 'सभी २८ देश व ११३ शहर देखें' : 'View All 28 Countries & 113 Cities'}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {siblingCountries.map((m) => (
              <Link
                key={m.slug}
                to={m.path}
                className="editorial-card rounded-xl px-4 py-3 bg-[#FFFDF9] flex items-center justify-between gap-2 text-xs sm:text-sm font-medium text-[#231936] hover:border-[#C89535] hover:text-[#9A6E1C] transition-colors"
              >
                <span className="truncate">{t(m.countryName)}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
