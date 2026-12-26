import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { COSMIC_PILLARS } from '@/src/data/cosmicPillars';
import { SITE_COPY } from '@/src/data/translations';

const PILLAR_THUMBNAILS: Record<string, string> = {
  universe: '/src/assets/images/banner_cosmic_mandala_1797595530624.webp',
  navagraha: '/src/assets/images/banner_navagraha_wheel_1797595529738.webp',
  rashis: '/src/assets/images/banner_zodiac_rashis_1797595529510.webp',
  nakshatra: '/src/assets/images/astrology_kundli_reading_1797829809676.webp',
  sanatan: '/src/assets/images/astrology_tarot_numerology_1797829811116.webp',
  panchang: '/src/assets/images/banner_panchang_muhurta_1797595531095.webp',
};

export function CosmicPillarsSection() {
  const { language, t } = useLanguage();

  return (
    <section
      id="cosmic-foundations"
      aria-labelledby="cosmic-foundations-heading"
      className="relative py-9 sm:py-12 bg-[#FCF7ED]"
    >
      <Container>
        <div id="cosmic-foundations-heading">
          <SectionHeading
            sanskritLabel="ज्योतिषम्"
            kicker={t(SITE_COPY.foundations.kicker)}
            title={t(SITE_COPY.foundations.heading)}
            subtitle={t(SITE_COPY.foundations.subtitle)}
          />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COSMIC_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="group editorial-card rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#C89535]/70 transition-colors duration-150"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5ECDA]">
                  <img
                    src={PILLAR_THUMBNAILS[pillar.id] ?? '/src/assets/images/banner_cosmic_mandala_1797595530624.webp'}
                    alt={t(pillar.title)}
                    width={1200}
                    height={670}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {language === 'hi' && <span className="sr-only">{pillar.sanskritName}</span>}
                </div>

                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-editorial font-semibold tracking-[0.12em] text-[#7B5613] tabular-nums">
                      {pillar.index}
                    </span>
                    {language === 'hi' && (
                      <span className="font-sanskrit text-sm text-[#9E4B0F] font-medium">
                        {pillar.sanskritName}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-3 text-xl font-semibold text-[#241937] group-hover:text-[#7B5613] transition-colors ${
                      language === 'hi' ? 'font-hindi leading-[1.4]' : 'font-editorial'
                    }`}
                  >
                    {t(pillar.title)}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm text-[#433A4B] leading-[1.68] ${
                      language === 'hi' ? 'font-hindi' : ''
                    }`}
                  >
                    {t(pillar.summary)}
                  </p>
                </div>
              </div>

              <div className="mx-6 mb-5 pt-4 border-t border-[#C89535]/20 flex items-center justify-between gap-3">
                <span className="text-[11px] sm:text-xs text-[#6E6178]">
                  {t(pillar.coordinateNote)}
                </span>

                <Link
                  to={pillar.path}
                  className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#241937] hover:text-[#7B5613] whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>{t(SITE_COPY.foundations.exploreAction)}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
