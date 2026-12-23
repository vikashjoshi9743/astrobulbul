import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { SERVICE_FAQS } from '@/src/data/astrologerShowcaseData';

interface FaqAccordionSectionProps {
  background?: 'cream' | 'parchment';
}

export function FaqAccordionSection({ background = 'cream' }: FaqAccordionSectionProps) {
  const { language, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(SERVICE_FAQS[0].id);

  return (
    <section
      aria-labelledby="faq-heading"
      className={`py-9 sm:py-12 lg:py-20 ${
        background === 'cream' ? 'bg-[#FCF7ED]' : 'bg-[#F7EFE1]'
      }`}
    >
      <Container className="max-w-4xl">
        <div id="faq-heading">
          <SectionHeading
            sanskritLabel="सामान्य प्रश्न एवं स्पष्टीकरण"
            kicker={language === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'FREQUENTLY ASKED QUESTIONS'}
            title={
              language === 'hi'
                ? 'परामर्श से पहले आपके मन के मुख्य प्रश्न'
                : 'Everything to Know Before Your Reading'
            }
            subtitle={
              language === 'hi'
                ? 'समय, गोपनीयता, विदेश से बुकिंग और भाषा से जुड़ी स्पष्ट जानकारी।'
                : 'Clear answers about booking from India or abroad, privacy, birth times, and remedies.'
            }
          />
        </div>

        <div className="mt-8 space-y-3">
          {SERVICE_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="editorial-card rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F7EFE1]/60 transition-colors"
                >
                  <span
                    className={`text-base sm:text-[17px] font-semibold text-[#231936] leading-snug ${
                      language === 'hi' ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(faq.question)}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9A6E1C] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-sm text-[#433A4B] leading-[1.72] border-t border-[#C89535]/15">
                    <p className={`pt-4 ${language === 'hi' ? 'font-hindi' : ''}`}>
                      {t(faq.answer)}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
