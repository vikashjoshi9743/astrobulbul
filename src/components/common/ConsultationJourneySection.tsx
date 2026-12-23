import { Globe2 } from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { CONSULTATION_STEPS, GLOBAL_REGIONS } from '@/src/data/astrologerShowcaseData';
import { TOTAL_GLOBAL_COUNTRIES } from '@/src/data/globalLocationsData';

interface ConsultationJourneySectionProps {
  background?: 'cream' | 'parchment';
  showGlobalRegions?: boolean;
}

export function ConsultationJourneySection({
  background = 'cream',
  showGlobalRegions = true,
}: ConsultationJourneySectionProps) {
  const { language, t } = useLanguage();

  return (
    <section
      aria-labelledby="journey-heading"
      className={`py-9 sm:py-12 lg:py-20 border-b border-[#C89535]/25 ${
        background === 'cream' ? 'bg-[#FCF7ED]' : 'bg-[#F7EFE1]'
      }`}
    >
      <Container className="space-y-12">
        <div id="journey-heading">
          <SectionHeading
            sanskritLabel="सरल ४-चरणीय प्रक्रिया"
            kicker={
              language === 'hi' ? 'परामर्श कैसे काम करता है' : 'HOW YOUR READING WORKS'
            }
            title={
              language === 'hi'
                ? 'उलझन से स्पष्टता तक का शांत और सरल मार्ग'
                : 'A Calm, Step-by-Step Path From Question to Clarity'
            }
            subtitle={
              language === 'hi'
                ? 'चाहे आप भारत में हों या विदेश में—प्रत्येक परामर्श व्यक्तिगत रूप से तैयार, पूर्णतः गोपनीय और समझने में सरल होता है।'
                : 'Whether you join from India or abroad, every session is manually prepared, deeply private, and easy to act on.'
            }
          />
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONSULTATION_STEPS.map((item) => (
            <article
              key={item.step}
              className="editorial-card rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#C89535]/20">
                  <span className="font-editorial text-2xl font-semibold text-[#9A6E1C] tabular-nums">
                    {item.step}
                  </span>
                  {language === 'hi' && (
                    <span className="font-sanskrit text-xs font-medium text-[#B85A14]">
                      {item.sanskrit}
                    </span>
                  )}
                </div>
                <h3
                  className={`mt-4 text-lg font-semibold text-[#231936] ${
                    language === 'hi' ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {t(item.title)}
                </h3>
                <p
                  className={`mt-2 text-sm text-[#433A4B] leading-[1.68] ${
                    language === 'hi' ? 'font-hindi' : ''
                  }`}
                >
                  {t(item.description)}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Global India + International Regions Strip */}
        {showGlobalRegions && (
          <div className="editorial-card rounded-2xl p-6 sm:p-8 bg-[#F7EFE1]/85">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#C89535]/25">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E1C] inline-flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#B85A14]" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? `भारत एवं विश्वभर के ${TOTAL_GLOBAL_COUNTRIES} देश`
                      : `SERVING INDIA & ${TOTAL_GLOBAL_COUNTRIES} COUNTRIES WORLDWIDE`}
                  </span>
                </p>
                <h3
                  className={`text-xl sm:text-2xl font-semibold text-[#231936] ${
                    language === 'hi' ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {language === 'hi'
                    ? 'अंग्रेज़ी डिफ़ॉल्ट व हिन्दी विकल्प—हर समय क्षेत्र में उपलब्ध'
                    : 'English-First Worldwide · Switch to Hindi Anytime'}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#433A4B] max-w-sm leading-[1.6]">
                {language === 'hi'
                  ? 'WhatsApp वीडियो कॉल, फ़ोन या Zoom द्वारा सुविधाजनक स्थानीय समय में जुड़ें।'
                  : 'Flexible slots across timezones via WhatsApp Video, Zoom, or Phone.'}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {GLOBAL_REGIONS.map((region) => (
                <div
                  key={region.id}
                  className="rounded-xl border border-[#C89535]/25 bg-[#FFFDF9] p-4 space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#231936]">
                      {t(region.country)}
                    </h4>
                    <span className="text-xs font-semibold text-[#9A6E1C] tabular-nums">
                      {region.clientsCount}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#B85A14] tabular-nums">
                    {region.timezone}
                  </p>
                  <p className="text-xs text-[#6E6178] leading-[1.55]">
                    {t(region.cities)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
