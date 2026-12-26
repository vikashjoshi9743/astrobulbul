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
import { CITY_LANDING_PAGES, type CitySeoData } from '@/src/data/citySeoData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { BRAND_NAME, SCHEMA_IDS, toAbsoluteUrl } from '@/src/lib/siteConfig';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_PHONE } from '@/src/lib/whatsapp';

interface CityLandingPageProps {
  citySlug: CitySeoData['slug'];
}

export function CityLandingPage({ citySlug }: CityLandingPageProps) {
  const city =
    CITY_LANDING_PAGES.find((c) => c.slug === citySlug) ?? CITY_LANDING_PAGES[0];
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  useDocumentTitle(t(city.seoTitle), t(city.seoDescription), {
    lang: language,
    canonicalPath: city.path,
    ogImage: city.heroImage,
  });

  const pageUrl = toAbsoluteUrl(city.path);
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    url: pageUrl,
    name: `Private Vedic Astrology for Women in ${city.cityName.en}`,
    serviceType: 'Private Consultations for Women — Vedic Astrology & Relationship Guidance',
    provider: {
      '@type': 'Person',
      '@id': SCHEMA_IDS.person,
      name: BRAND_NAME,
      telephone: WHATSAPP_DISPLAY_PHONE,
    },
    areaServed: {
      '@type': 'City',
      name: city.cityName.en,
      containedInPlace: {
        '@type': 'Country',
        name: city.countryName,
      },
    },
    availableLanguage: ['English', 'Hindi'],
    description: t(city.seoDescription),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: city.faqs.map((faq) => ({
      '@type': 'Question',
      name: isHi ? faq.q.hi : faq.q.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: isHi ? faq.a.hi : faq.a.en,
      },
    })),
  };

  const waHref = buildWhatsAppUrl(t(city.whatsappPrompt));
  const otherCities = CITY_LANDING_PAGES.filter((c) => c.slug !== city.slug);

  return (
    <div className="bg-[#FCF7ED]">
      <StructuredData id={`city-service-${city.slug}`} data={serviceSchema} />
      <StructuredData id={`city-faq-${city.slug}`} data={faqSchema} />

      <EditorialBanner
        breadcrumbs={[
          { label: isHi ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: isHi ? 'वैश्विक शहर' : 'Locations', to: ROUTES.locations },
          { label: t(city.cityName) },
        ]}
        kicker={t(city.kicker)}
        title={t(city.h1)}
        description={t(city.intro)}
        imageSrc={city.heroImage}
        imageAlt={t(city.heroAlt)}
        imageAspect="fourThree"
        imageCaption={`${city.timezone} · ${isHi ? '१००% गोपनीय महिला परामर्श' : '100% Private · Woman-to-Woman'}`}
        isHindi={isHi}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] max-w-full px-5 sm:px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold text-center transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'WhatsApp पर बात करें' : 'Chat on WhatsApp'}</span>
            </a>
            <Button to={ROUTES.booking} variant="primary" size="lg">
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'स्लॉट बुक करें' : 'Reserve Private Slot'}</span>
            </Button>
          </div>
        }
      />

      {/* Local Guidance Focus */}
      <section className="py-10 sm:py-14 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6E1C]">
              {t(city.regionLabel)}
            </p>
            <h2 className="w-fit max-w-full font-editorial text-2xl sm:text-3xl font-bold title-royal-gradient leading-tight pb-1">
              {t(city.localFocusTitle)}
            </h2>
            <p className="text-sm sm:text-base text-[#433A4B] leading-relaxed">
              {t(city.localFocusBody)}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-medium text-[#5A4F63]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#9A6E1C]" aria-hidden="true" />
                {city.timezone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-[#1B6B46]" aria-hidden="true" />
                {isHi ? '100% गोपनीय' : '100% Confidential'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-[#9A6E1C]" aria-hidden="true" />
                {isHi ? 'हिंदी व English' : 'Hindi & English'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-[#C89535]/35 bg-[#FFFDF8] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#9A6E1C]">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <h3 className="font-editorial text-lg font-semibold text-[#231936]">
                {isHi ? 'प्रमुख परामर्श विषय' : 'Most Requested Readings'}
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-[#433A4B]">
              {city.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C89535] shrink-0" aria-hidden="true" />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button to={ROUTES.loveMatch} variant="secondary" size="md">
                {isHi ? 'गुण मिलान टूल' : 'Love Match Tool'}
              </Button>
              <Button to={city.countryPath} variant="secondary" size="md">
                {isHi ? `${city.countryName} पृष्ठ` : `${city.countryName} Guide`}
              </Button>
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

      {/* City FAQs */}
      <section className="py-10 sm:py-14 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="max-w-4xl space-y-6">
          <SectionHeading
            sanskritLabel="सामान्य प्रश्न"
            kicker={isHi ? 'स्पष्ट जानकारी' : 'FREQUENTLY ASKED'}
            title={isHi ? `${t(city.cityName)} से जुड़े प्रश्न` : `Questions From Women in ${t(city.cityName)}`}
            align="center"
          />
          <div className="space-y-4">
            {city.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#C89535]/30 bg-[#FFFDF8] p-5 sm:p-6 space-y-2"
              >
                <h3 className="font-editorial text-lg font-semibold text-[#231936]">
                  {t(faq.q)}
                </h3>
                <p className="text-sm text-[#433A4B] leading-relaxed">{t(faq.a)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <WomenSafeSpaceSection />

      {/* Other City Landing Pages */}
      <section className="py-10 sm:py-14 bg-[#F7EFE1]">
        <Container className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6E1C]">
                {isHi ? 'अन्य शहर' : 'OTHER CITIES SERVED'}
              </p>
              <h2 className="w-fit max-w-full font-editorial text-2xl font-bold title-royal-gradient mt-1 pb-1">
                {isHi ? 'प्रमुख शहर व ऑनलाइन परामर्श' : 'Explore More City Consultations'}
              </h2>
            </div>
            <Link
              to={ROUTES.locations}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A6E1C] hover:text-[#231936] transition-colors"
            >
              <span>{isHi ? 'सभी 28 देश व 113 शहर देखें' : 'View All 28 Countries & 113 Cities'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {otherCities.map((other) => (
              <Link
                key={other.slug}
                to={other.path}
                className="group flex items-center justify-between gap-2 rounded-2xl border border-[#C89535]/30 bg-[#FFFDF8] px-4 py-3.5 hover:border-[#9A6E1C] transition-colors"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <MapPin className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#231936] truncate">
                    {t(other.cityName)}
                  </span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#9A6E1C] group-hover:translate-x-0.5 transition-transform shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
