import { ArrowRight, BookOpen, Clock, FileCheck2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { FestivalOfferBanner } from '@/src/components/common/FestivalOfferBanner';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { StructuredData } from '@/src/components/common/StructuredData';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { INTERNATIONAL_MARKETS } from '@/src/data/internationalSeoData';
import { SEO_GUIDES } from '@/src/data/seoGuidesData';
import { ASTROLOGY_BANNER_IMAGE } from '@/src/data/sanatanPoojaData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { BRAND_NAME, SCHEMA_IDS, toAbsoluteUrl } from '@/src/lib/siteConfig';

export function GuidesPage() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  useDocumentTitle(
    isHi
      ? 'महिला ज्योतिष गाइड व उपयोगी लेख | एस्ट्रो आराध्या'
      : 'Vedic Astrology Guides for Women | Astro Aaradhya',
    isHi
      ? 'मांगलिक दोष की सच्चाई, प्रेम विवाह में देरी, विदेश योग और ब्रेकअप के बाद शांति—महिलाओं के लिए शांत व प्रामाणिक मार्गदर्शिकाएँ।'
      : 'Original, calm Vedic astrology guides for women on Manglik myths, love marriage timing, abroad career yoga, and healing after heartbreak.',
    { lang: language }
  );

  const hubSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${toAbsoluteUrl(ROUTES.guides)}#collection`,
    url: toAbsoluteUrl(ROUTES.guides),
    name: `Vedic Astrology Guides for Women — ${BRAND_NAME}`,
    isPartOf: { '@id': SCHEMA_IDS.website },
    inLanguage: isHi ? 'hi' : 'en',
    hasPart: SEO_GUIDES.map((g) => ({
      '@type': 'Article',
      url: toAbsoluteUrl(g.path),
      headline: t(g.title),
      description: t(g.seoDescription),
      image: [toAbsoluteUrl(g.image)],
      author: { '@type': 'Person', '@id': SCHEMA_IDS.person, name: BRAND_NAME },
    })),
  };

  return (
    <div className="bg-[#FCF7ED]">
      <StructuredData id="guides-hub" data={hubSchema} />

      <EditorialBanner
        breadcrumbs={[
          { label: isHi ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: isHi ? 'गाइड व लेख' : 'Guides' },
        ]}
        kicker={isHi ? 'ज्ञान केंद्र · बिना भय के ज्योतिष' : 'TOPIC CLUSTERS & READING HUB'}
        sanskrit="सरल ज्ञान · शांत मन · सही निर्णय"
        title={
          isHi
            ? 'महिलाओं के लिए शांत वैदिक ज्योतिष गाइड्स'
            : 'Calm, Honest Vedic Astrology Guides for Women'
        }
        description={
          isHi
            ? 'मांगलिक भ्रम, प्रेम विवाह समय, विदेश करियर योग और ब्रेकअप स्पष्टता—हर विषय को सरल हिंदी और अंग्रेज़ी में बिना डराए समझें।'
            : 'Original topic-cluster guides answering the real questions women ask across India, UK, Canada, Australia, USA & UAE—zero fear tactics, zero spam.'
        }
        imageSrc={ASTROLOGY_BANNER_IMAGE}
        imageAlt={
          isHi
            ? 'वैदिक ज्योतिष गाइड्स और जन्म कुंडली अध्ययन'
            : 'Vedic Kundli study chart with brass compass for thoughtful astrology guides'
        }
        imageAspect="fourThree"
        imageCaption={
          isHi
            ? 'समीक्षा हेतु ड्राफ्ट लेख · मूल व उपयोगी सामग्री'
            : 'Editorial Draft Collection · Review Ready Before Promotion'
        }
        isHindi={isHi}
      />

      {/* Editorial Draft Notice (Respecting "Do not publish automatically without approval") */}
      <section className="py-6 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container className="flex items-start gap-3 text-xs sm:text-sm text-[#433A4B]">
          <FileCheck2 className="w-4 h-4 text-[#9A6E1C] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            {isHi
              ? 'संपादकीय सूचना: ये गाइड्स आपके अनुमोदन हेतु मूल ड्राफ्ट के रूप में तैयार किए गए हैं। प्रचार से पहले अपनी व्यक्तिगत शैली के अनुसार इन्हें जांचकर अपडेट कर सकती हैं।'
              : 'Editorial Note: These original guides are prepared as review-ready drafts so you can approve or personalize voice and anecdotes before external promotion.'}
          </p>
        </Container>
      </section>

      {/* Guides Grid */}
      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="space-y-10">
          <SectionHeading
            sanskritLabel="प्रमुख विषय समूह"
            kicker={isHi ? 'अध्ययन सूची' : 'FEATURED GUIDES'}
            title={isHi ? 'आपकी स्थिति से जुड़ा लेख चुनें' : 'Start With the Topic Closest to Your Heart'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SEO_GUIDES.map((guide) => (
              <article
                key={guide.slug}
                className="group editorial-card rounded-2xl overflow-hidden bg-[#FFFDF9] flex flex-col hover:border-[#C89535] transition-colors"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5ECDA]">
                  <img
                    src={guide.image}
                    alt={t(guide.imageAlt)}
                    width={1200}
                    height={670}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#231936]/55 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium text-[#FCF7ED]">
                    <span>{t(guide.clusterLabel)}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {t(guide.readTime)}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h2
                      className={`text-xl font-semibold text-[#231936] leading-snug ${
                        isHi ? 'font-hindi' : 'font-editorial'
                      }`}
                    >
                      <Link to={guide.path} className="hover:text-[#9A6E1C] transition-colors">
                        {t(guide.title)}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#433A4B] leading-[1.68]">{t(guide.summary)}</p>
                  </div>

                  <div className="pt-3 border-t border-[#C89535]/20 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[#6E6178] truncate">
                      {guide.targetMarkets}
                    </span>
                    <Link
                      to={guide.path}
                      className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[#241937] hover:text-[#9A6E1C] transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isHi ? 'गाइड पढ़ें' : 'Read Guide'}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FestivalOfferBanner
        placement="guides"
        withContainer
        compact
        sectionClassName="py-8 sm:py-10 bg-[#FCF7ED] border-t border-[#C89535]/20"
      />

      {/* Regional Guidance Cross-Links */}
      <section className="py-12 sm:py-14 bg-[#F7EFE1]">
        <Container className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
            {isHi ? 'देश अनुसार ज्योतिष मार्गदर्शन' : 'Regional Astrology Pages'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {INTERNATIONAL_MARKETS.map((m) => (
              <Link
                key={m.slug}
                to={m.path}
                className="editorial-card rounded-xl px-4 py-3 bg-[#FFFDF9] text-center text-xs sm:text-sm font-medium text-[#231936] hover:border-[#C89535] hover:text-[#9A6E1C] transition-colors"
              >
                {t(m.countryName)}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
