import { ArrowLeft, ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { FestivalOfferBanner } from '@/src/components/common/FestivalOfferBanner';
import { StructuredData } from '@/src/components/common/StructuredData';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { getGuideBySlug, SEO_GUIDES } from '@/src/data/seoGuidesData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { BRAND_NAME, SCHEMA_IDS, toAbsoluteUrl } from '@/src/lib/siteConfig';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const isHi = language === 'hi';
  const guide = slug ? getGuideBySlug(slug) : undefined;

  useDocumentTitle(
    guide ? t(guide.seoTitle) : `Guide Not Found | ${BRAND_NAME}`,
    guide ? t(guide.seoDescription) : 'Explore calm Vedic astrology guides for women.',
    {
      lang: language,
      ogType: 'article',
      ogImage: guide?.image,
      canonicalPath: guide?.path,
      robots: guide ? 'index, follow' : 'noindex, follow',
      includeCanonical: Boolean(guide),
    }
  );

  if (!guide) {
    return <NotFoundPage />;
  }

  const articleUrl = toAbsoluteUrl(guide.path);
  const articleImageUrl = toAbsoluteUrl(guide.image);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${articleUrl}#article`,
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    headline: t(guide.title),
    description: t(guide.seoDescription),
    image: [articleImageUrl],
    articleSection: t(guide.clusterLabel),
    author: {
      '@type': 'Person',
      '@id': SCHEMA_IDS.person,
      name: BRAND_NAME,
    },
    publisher: {
      '@type': 'Person',
      '@id': SCHEMA_IDS.person,
      name: BRAND_NAME,
    },
    inLanguage: isHi ? 'hi' : 'en',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: t(guide.faq.q),
        acceptedAnswer: {
          '@type': 'Answer',
          text: t(guide.faq.a),
        },
      },
    ],
  };

  const relatedGuides = SEO_GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div className="bg-[#FCF7ED]">
      <StructuredData id={`article-${guide.slug}`} data={articleSchema} />
      <StructuredData id={`article-faq-${guide.slug}`} data={faqSchema} />

      <EditorialBanner
        breadcrumbs={[
          { label: isHi ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: isHi ? 'गाइड व लेख' : 'Guides', to: ROUTES.guides },
          { label: t(guide.clusterLabel) },
        ]}
        kicker={`${t(guide.clusterLabel)} · ${t(guide.readTime)}`}
        sanskrit="समीक्षा हेतु मूल संपादकीय गाइड"
        title={t(guide.title)}
        description={t(guide.summary)}
        imageSrc={guide.image}
        imageAlt={t(guide.imageAlt)}
        imageAspect="fourThree"
        imageCaption={isHi ? 'एस्ट्रो आराध्या · शांत वैदिक दृष्टिकोण' : 'Astro Aaradhya · Calm Vedic Perspective'}
        isHindi={isHi}
      />

      <article className="py-8 sm:py-10 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="max-w-3xl space-y-8">
          {guide.sections.map((section) => (
            <section key={section.heading.en} className="space-y-3">
              <h2
                className={`text-xl sm:text-2xl font-semibold text-[#231936] leading-snug ${
                  isHi ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {t(section.heading)}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[15px] text-[#433A4B] leading-[1.82]">
                  {t(p)}
                </p>
              ))}
            </section>
          ))}

          {/* Article FAQ Callout */}
          <section className="editorial-card rounded-2xl p-6 sm:p-7 bg-[#F7EFE1] space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
              {isHi ? 'प्रमुख प्रश्न' : 'QUICK FAQ'}
            </p>
            <h3
              className={`text-lg font-semibold text-[#231936] ${
                isHi ? 'font-hindi' : 'font-editorial'
              }`}
            >
              {t(guide.faq.q)}
            </h3>
            <p className="text-sm text-[#433A4B] leading-[1.75]">{t(guide.faq.a)}</p>
          </section>

          {/* Calm Next Step CTA */}
          <div className="rounded-2xl border border-[#C89535]/40 bg-[#FFFDF9] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#1B6B46]">
                {isHi ? 'गोपनीय महिला परामर्श · विवरण कॉल पर तय' : 'Private Woman-to-Woman Reading · Details on call'}
              </p>
              <p className="text-sm font-semibold text-[#231936]">{t(guide.relatedServiceLabel)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button to={guide.relatedServicePath} variant="primary" size="md">
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'बुक करें' : 'Book Slot'}</span>
              </Button>
              <a
                href={buildWhatsAppUrl(`Namaste Aaradhya Ji, I just read "${guide.title.en}" and have a private question.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <FestivalOfferBanner
            placement="guides"
            compact
            className="my-2"
          />

          <Link
            to={ROUTES.guides}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9A6E1C] hover:text-[#231936] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isHi ? 'सभी गाइड्स पर वापस जाएँ' : 'Back to All Guides'}</span>
          </Link>
        </Container>
      </article>

      {/* Related Guides */}
      <section className="py-12 bg-[#F7EFE1]">
        <Container className="max-w-5xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
            {isHi ? 'संबंधित अध्ययन' : 'CONTINUE READING'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedGuides.map((rg) => (
              <Link
                key={rg.slug}
                to={rg.path}
                className="editorial-card rounded-2xl p-5 bg-[#FFFDF9] flex flex-col justify-between gap-3 hover:border-[#C89535] transition-colors"
              >
                <div>
                  <p className="text-[11px] font-medium text-[#9A6E1C]">{t(rg.clusterLabel)}</p>
                  <h3
                    className={`mt-1 text-base font-semibold text-[#231936] leading-snug ${
                      isHi ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(rg.title)}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#241937]">
                  <span>{isHi ? 'पढ़ें' : 'Read'}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
