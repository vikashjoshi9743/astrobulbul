import { ArrowLeft } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { SITE_COPY } from '@/src/data/translations';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { BRAND_NAME } from '@/src/lib/siteConfig';

export function NotFoundPage() {
  const { language, t } = useLanguage();

  useDocumentTitle(
    `404 — ${t(SITE_COPY.notFound.title)} | ${BRAND_NAME}`,
    t(SITE_COPY.notFound.description),
    {
      lang: language,
      robots: 'noindex, follow',
      includeCanonical: false,
    }
  );

  return (
    <section className="py-20 sm:py-28 flex items-center min-h-[calc(100vh-12rem)] supports-[height:100dvh]:min-h-[calc(100dvh-12rem)] bg-[#FCF7ED]">
      <Container>
        <div className="max-w-2xl mx-auto editorial-card rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center">
          <p className="font-sanskrit text-base font-medium text-[#B85A14]">
            {SITE_COPY.notFound.sanskrit}
          </p>
          <p className="mt-2 font-editorial text-6xl sm:text-7xl font-semibold tracking-[0.06em] text-[#9A6E1C] tabular-nums">
            {SITE_COPY.notFound.code}
          </p>
          <h1
            className={`mt-4 w-fit max-w-full text-2xl sm:text-4xl font-semibold title-royal-gradient pb-1 ${
              language === 'hi' ? 'font-hindi' : 'font-editorial'
            }`}
          >
            {t(SITE_COPY.notFound.title)}
          </h1>
          <p
            className={`mt-4 text-sm sm:text-base text-[#433A4B] leading-[1.7] max-w-xl ${
              language === 'hi' ? 'font-hindi' : ''
            }`}
          >
            {t(SITE_COPY.notFound.description)}
          </p>
          <div className="mt-8">
            <Button to={ROUTES.home} variant="primary" size="lg">
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t(SITE_COPY.notFound.returnHome)}</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
