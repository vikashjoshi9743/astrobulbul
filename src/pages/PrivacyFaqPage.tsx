import { useState } from 'react';
import { ChevronDown, Globe2, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  CATEGORIZED_FAQS,
  GLOBAL_TIMEZONE_GUIDE,
  SAFETY_CHARTER,
} from '@/src/data/womenSanctuaryData';
import { FEMALE_ASTROLOGER_PORTRAIT } from '@/src/data/sanatanPoojaData';
import { StructuredData } from '@/src/components/common/StructuredData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

const FAQ_TABS = [
  { id: 'all', en: 'All Questions', hi: 'सभी प्रश्न' },
  { id: 'privacy', en: 'Privacy & Safety', hi: 'गोपनीयता व सुरक्षा' },
  { id: 'love', en: 'Love & Marriage', hi: 'प्रेम व विवाह' },
  { id: 'global', en: 'India & Abroad', hi: 'भारत व विदेश' },
  { id: 'remedies', en: 'Remedies & Process', hi: 'उपाय व प्रक्रिया' },
] as const;

export function PrivacyFaqPage() {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(CATEGORIZED_FAQS[0].id);

  useDocumentTitle(
    language === 'hi'
      ? 'महिला सुरक्षा, गोपनीयता व सामान्य प्रश्न | DIVINE UNIVERSE'
      : 'Women-Only Privacy Promise & FAQ | Astro Bulbul Joshi',
    language === 'hi'
      ? 'जानें एस्ट्रो बुलबुल जोशी महिलाओं की चैट, फ़ोन नंबर व प्रेम कहानी कैसे सुरक्षित रखती हैं—गोपनीयता, समय क्षेत्र और सरल उपायों के सभी उत्तर।'
      : 'Read our 6-point confidentiality charter and answers to common questions on privacy, love marriage readings, global call windows & simple remedies.',
    { lang: language }
  );

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CATEGORIZED_FAQS.map((faq) => ({
      '@type': 'Question',
      name: language === 'hi' ? faq.question.hi : faq.question.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: language === 'hi' ? faq.answer.hi : faq.answer.en,
      },
    })),
  };

  const visibleFaqs =
    activeTab === 'all'
      ? CATEGORIZED_FAQS
      : CATEGORIZED_FAQS.filter((item) => item.category === activeTab);

  return (
    <div className="bg-[#FCF7ED]">
      <StructuredData id="faq-page" data={faqSchema} />
      <EditorialBanner
        breadcrumbs={[
          { label: language === 'hi' ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: language === 'hi' ? 'गोपनीयता व प्रश्न' : 'Privacy & FAQ' },
        ]}
        kicker={language === 'hi' ? 'महिला सुरक्षा व गोपनीयता केंद्र' : 'PRIVACY, SAFETY & HELP CENTER'}
        sanskrit="नारी विश्वास एवं पूर्ण गोपनीयता संकल्प"
        title={
          language === 'hi'
            ? 'आपकी गोपनीयता और मानसिक शांति हमारी पहली जिम्मेदारी है'
            : 'Our Privacy Promise & Answers for Women'
        }
        description={
          language === 'hi'
            ? 'बुकिंग से पहले हर उस प्रश्न का स्पष्ट उत्तर जानें जो महिलाओं और युवतियों के मन में होता है—गोपनीयता, परिवार सुरक्षा, विदेश समय और सरल उपाय।'
            : 'Read exactly how we protect every woman’s chat, phone number, and love-life story across India and worldwide—zero spam, zero fear, zero leaks.'
        }
        imageSrc={FEMALE_ASTROLOGER_PORTRAIT}
        imageAlt={
          language === 'hi'
            ? 'एस्ट्रो बुलबुल जोशी अपनी शांत डेस्क पर'
            : 'Astro Bulbul Joshi smiling warmly at her private consultation desk'
        }
        imageAspect="fourThree"
        imageCaption={
          language === 'hi'
            ? 'केवल एस्ट्रो बुलबुल जोशी द्वारा पाठन · डेटा अनुरोध पर हटाया जाता है'
            : 'Female-Led Only · Deleted Anytime on Request'
        }
        isHindi={language === 'hi'}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(
                language === 'hi'
                  ? 'नमस्ते बुलबुल जोशी जी, मुझे गोपनीय महिला परामर्श के बारे में एक प्रश्न पूछना है।'
                  : 'Namaste Bulbul Joshi Ji, I have a quick private question before booking a reading.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'गोपनीय WhatsApp प्रश्न' : 'Ask Privately on WhatsApp'}</span>
            </a>
            <Button to={ROUTES.booking} variant="secondary" size="lg">
              <span>{language === 'hi' ? 'स्लॉट बुक करें' : 'Book Private Slot'}</span>
            </Button>
          </div>
        }
      />

      {/* 6-Point Women-Only Safety Charter */}
      <section className="py-9 sm:py-12 lg:py-20 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container className="space-y-10">
          <SectionHeading
            sanskritLabel="६-सूत्रीय विश्वास संकल्प"
            kicker={language === 'hi' ? 'हमारी गारंटी' : '6-POINT CONFIDENTIALITY CHARTER'}
            title={
              language === 'hi'
                ? 'हर महिला और युवती के लिए सुरक्षा के ६ पक्के नियम'
                : 'Six Promises Every Woman Receives Here'
            }
            subtitle={
              language === 'hi'
                ? 'चाहे आप कॉलेज की छात्रा हों, कामकाजी महिला हों या विदेश में रह रही हों—आपकी गरिमा और गोपनीयता सर्वोपरी है।'
                : 'Whether you are a college student, working professional, homemaker, or living abroad, your dignity and privacy come first.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SAFETY_CHARTER.map((rule) => (
              <article key={rule.id} className="editorial-card rounded-2xl p-6 space-y-3 bg-[#FFFDF9]">
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-2xl font-semibold text-[#9A6E1C] tabular-nums">
                    {rule.number}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#1B6B46]" aria-hidden="true" />
                </div>
                <h3
                  className={`text-lg font-semibold text-[#231936] leading-snug ${
                    language === 'hi' ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {t(rule.title)}
                </h3>
                <p className="text-sm text-[#433A4B] leading-[1.68]">{t(rule.desc)}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Global Timezone Session Window Table */}
      <section className="py-8 sm:py-10 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              sanskritLabel="भारत व विदेश समय तालिका"
              kicker={language === 'hi' ? 'सभी समय क्षेत्रों में सुविधाजनक' : 'INDIA & GLOBAL CALL WINDOWS'}
              title={
                language === 'hi'
                  ? 'आपके देश के समय अनुसार उपलब्ध कॉल स्लॉट'
                  : 'Comfortable Call Windows Worldwide'
              }
            />
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A6E1C]">
              <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'वीडियो · ऑडियो · वॉइस नोट' : 'Video · Audio · Voice Note'}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {GLOBAL_TIMEZONE_GUIDE.map((item) => (
              <div
                key={item.tz}
                className="editorial-card rounded-2xl p-5 bg-[#FFFDF9] space-y-1.5 text-center"
              >
                <p className="text-sm font-semibold text-[#231936]">{t(item.region)}</p>
                <p className="text-xs font-semibold text-[#B85A14] tabular-nums">{item.tz}</p>
                <p className="text-xs text-[#433A4B] tabular-nums pt-1 border-t border-[#C89535]/20">
                  {item.slot}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Categorized Interactive FAQ Accordion */}
      <section className="py-9 sm:py-12 lg:py-20 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container className="space-y-8">
          <SectionHeading
            sanskritLabel="अक्सर पूछे जाने वाले प्रश्न"
            kicker={language === 'hi' ? 'स्पष्ट उत्तर' : 'FREQUENTLY ASKED QUESTIONS'}
            title={
              language === 'hi'
                ? 'बुकिंग, गोपनीयता और उपायों से जुड़े हर सवाल का जवाब'
                : 'Everything Women Ask Before Booking'
            }
          />

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="FAQ categories">
            {FAQ_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setOpenFaqId(null);
                  }}
                  className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#241937] text-[#FCF7ED]'
                      : 'bg-[#FFFDF9] text-[#433A4B] border border-[#C89535]/35 hover:text-[#231936]'
                  }`}
                >
                  {t(tab)}
                </button>
              );
            })}
          </div>

          <div className="max-w-3xl space-y-3">
            {visibleFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="editorial-card rounded-2xl overflow-hidden bg-[#FFFDF9]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FCF7ED]/60 transition-colors"
                  >
                    <span
                      className={`text-sm sm:text-base font-semibold text-[#231936] ${
                        language === 'hi' ? 'font-hindi' : 'font-editorial'
                      }`}
                    >
                      {t(faq.question)}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9A6E1C] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#433A4B] leading-[1.72] border-t border-[#C89535]/15">
                      {t(faq.answer)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex items-center gap-2 text-xs font-medium text-[#1B6B46]">
            <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'फिर भी कोई संकोच हो? बिना अपना पूरा नाम बताए WhatsApp पर पूछें।'
                : 'Still unsure? Send a quick message on WhatsApp—you can even use just your first name.'}
            </span>
          </div>
        </Container>
      </section>
    </div>
  );
}
