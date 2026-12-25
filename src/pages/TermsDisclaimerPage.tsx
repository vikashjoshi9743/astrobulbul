import { AlertCircle, Mail, MessageCircle, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ASTROLOGY_BANNER_IMAGE } from '@/src/data/sanatanPoojaData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  SERVICE_REGION,
  WHATSAPP_DISPLAY_PHONE,
} from '@/src/lib/whatsapp';

const TERMS_SECTIONS = [
  {
    id: 'disclaimer',
    title: {
      en: '1. Astrology Guidance Disclaimer',
      hi: '1. ज्योतिष मार्गदर्शन अस्वीकरण (Disclaimer)',
    },
    body: {
      en: 'Vedic astrology, Kundli analysis, Tarot reading, numerology, and Vastu guidance offered on ASTRO AARADHYA are spiritual and interpretive advisory services intended solely for personal reflection and clarity. They are not a substitute for licensed medical, mental health, legal, immigration, or financial advice. Every life decision remains your own personal responsibility, and specific outcomes cannot be guaranteed.',
      hi: 'ASTRO AARADHYA पर उपलब्ध वैदिक ज्योतिष, कुंडली, टैरो, अंकज्योतिष एवं वास्तु सेवाएँ केवल व्यक्तिगत मार्गदर्शन और आत्म-चिंतन हेतु हैं। ये किसी डॉक्टर, वकील, मानसिक स्वास्थ्य विशेषज्ञ या वित्तीय सलाहकार का विकल्प नहीं हैं। किसी भी निर्णय की ज़िम्मेदारी आपकी स्वयं की होती है और किसी निश्चित परिणाम की गारंटी नहीं दी जाती।',
    },
  },
  {
    id: 'eligibility',
    title: {
      en: '2. Eligibility & Respectful Conduct',
      hi: '2. पात्रता एवं शिष्ट आचरण',
    },
    body: {
      en: 'Our consultation sanctuary is created exclusively to support women and young girls in a respectful, judgment-free setting. Independent bookings require the client to be 18 years or older. We reserve the right to decline or terminate any conversation involving abusive language, harassment, unlawful requests, or third-party spying/harm.',
      hi: 'यह मंच महिलाओं और युवतियों के लिए सुरक्षित व सम्मानजनक वातावरण हेतु बनाया गया है। स्वतंत्र बुकिंग के लिए आयु 18 वर्ष या अधिक होना आवश्यक है। अभद्र भाषा, गैर-कानूनी अनुरोध या किसी अन्य व्यक्ति की जासूसी/हानि से जुड़े प्रश्नों को अस्वीकार करने का अधिकार सुरक्षित है।',
    },
  },
  {
    id: 'consult-details',
    title: {
      en: '3. Consultation Arrangement & Terms Discussed on Call',
      hi: '3. परामर्श विवरण व समय निर्धारण',
    },
    body: {
      en: 'ASTRO AARADHYA does not display fixed online prices or collect automated card payments on this website. All reading scope, duration, and applicable consultation details are communicated clearly and transparently during your WhatsApp confirmation or introductory call before any session begins.',
      hi: 'ASTRO AARADHYA की वेबसाइट पर कोई निश्चित ऑनलाइन शुल्क नहीं दिखाया जाता और न ही कोई स्वचालित ऑनलाइन पेमेंट लिया जाता है। सत्र शुरू होने से पहले परामर्श का विवरण, समय और व्यवस्था स्पष्ट रूप से WhatsApp या कॉल पर साझा की जाती है।',
    },
  },
  {
    id: 'reschedule',
    title: {
      en: '4. Rescheduling & Cancellation Policy',
      hi: '4. समय परिवर्तन (Reschedule) व रद्द करने की नीति',
    },
    body: {
      en: 'Life schedules change unexpectedly—especially across time zones. You may reschedule your confirmed appointment slot by notifying us on WhatsApp at least 4 hours prior to your scheduled call at no inconvenience. If Astro Aaradhya needs to adjust a slot due to unforeseen circumstances, you will be informed promptly with priority alternatives.',
      hi: 'यदि किसी कारणवश आप तय समय पर कॉल न ले सकें, तो कम से कम 4 घंटे पहले WhatsApp पर सूचित करके नया समय ले सकती हैं। किसी अपरिहार्य स्थिति में यदि हमारी ओर से समय बदलना पड़े तो आपको तुरंत सूचना व प्राथमिकता वाला नया स्लॉट दिया जाएगा।',
    },
  },
  {
    id: 'intellectual-property',
    title: {
      en: '5. Content & Confidentiality',
      hi: '5. सामग्री एवं गोपनीयता',
    },
    body: {
      en: 'All written text, visual design, brand artwork, and custom consultation summaries on ASTRO AARADHYA belong to ASTRO AARADHYA and may not be copied, scraped, or republished without written consent. Likewise, personal readings shared with you remain private between you and Astro Aaradhya.',
      hi: 'इस वेबसाइट की सभी सामग्री, डिज़ाइन, चित्र और परामर्श सारांश ASTRO AARADHYA की संपत्ति हैं। बिना लिखित अनुमति इन्हें कॉपी या पुनः प्रकाशित नहीं किया जा सकता। आपकी निजी रीडिंग भी पूर्णतः गोपनीय रखी जाती है।',
    },
  },
  {
    id: 'updates',
    title: {
      en: '6. Policy Updates & Governing Context',
      hi: '6. नीति में परिवर्तन एवं क्षेत्राधिकार',
    },
    body: {
      en: 'We may update these Terms & Disclaimer periodically to remain aligned with applicable digital communication standards. Continued use of this website indicates acceptance of the latest published version. Applicable disputes shall be handled amicably under standard laws of India.',
      hi: 'आवश्यकता पड़ने पर इन नियमों व अस्वीकरण को समय-समय पर अद्यतन किया जा सकता है। वेबसाइट का निरंतर उपयोग नवीनतम शर्तों की स्वीकृति माना जाएगा। किसी भी विवाद का समाधान भारत के प्रचलित कानूनों के अंतर्गत सौहार्दपूर्ण रूप से किया जाएगा।',
    },
  },
] as const;

export function TermsDisclaimerPage() {
  const { language, t } = useLanguage();

  useDocumentTitle(
    language === 'hi'
      ? 'नियम, शर्तें एवं अस्वीकरण | ASTRO AARADHYA'
      : 'Terms, Conditions & Astrology Disclaimer | ASTRO AARADHYA',
    language === 'hi'
      ? 'ASTRO AARADHYA के उपयोग की शर्तें, ज्योतिष मार्गदर्शन अस्वीकरण, समय परिवर्तन नियम और संपर्क विवरण।'
      : 'Terms of Service, astrology guidance disclaimer, rescheduling policy, and respectful use guidelines for ASTRO AARADHYA.',
    { lang: language }
  );

  return (
    <div className="bg-[#FCF7ED]">
      <EditorialBanner
        breadcrumbs={[
          { label: language === 'hi' ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: language === 'hi' ? 'नियम व अस्वीकरण' : 'Terms & Disclaimer' },
        ]}
        kicker={language === 'hi' ? 'नियम, शर्तें एवं अस्वीकरण' : 'TERMS, POLICIES & DISCLAIMER'}
        sanskrit="स्पष्ट नियम · पारदर्शी मार्गदर्शन"
        title={
          language === 'hi'
            ? 'नियम, शर्तें एवं ज्योतिष अस्वीकरण'
            : 'Terms & Conditions and Disclaimer'
        }
        description={
          language === 'hi'
            ? 'प्रभावी तिथि: दिसंबर 2026 · हमारी सेवाओं के उपयोग, समय परिवर्तन नीति और ज्योतिष मार्गदर्शन की वास्तविक सीमाओं से जुड़ी स्पष्ट जानकारी।'
            : 'Effective Date: December 2026 · Transparent consultation guidelines, rescheduling norms, and clear boundaries regarding astrological guidance.'
        }
        imageSrc={ASTROLOGY_BANNER_IMAGE}
        imageAlt={
          language === 'hi'
            ? 'वैदिक जन्म कुंडली चार्ट एवं पीतल का कंपास'
            : 'Traditional Vedic Kundli chart and brass compass representing clear ethical astrology guidance'
        }
        imageAspect="fourThree"
        imageCaption={
          language === 'hi'
            ? 'पारदर्शी, नैतिक व सम्मानजनक परामर्श मानक'
            : 'Ethical, Transparent & Non-Fear-Based Standards'
        }
        isHindi={language === 'hi'}
      />

      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="max-w-4xl space-y-6">
          <div className="rounded-2xl border border-[#C89535]/35 bg-[#F7EFE1] p-5 sm:p-6 flex items-start gap-3.5">
            <AlertCircle className="w-5 h-5 text-[#B85A14] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#231936] leading-[1.68]">
              {language === 'hi'
                ? 'महत्वपूर्ण सूचना: ज्योतिष केवल आध्यात्मिक व भावनात्मक स्पष्टता के लिए मार्गदर्शन है। यह मेडिकल, कानूनी या वित्तीय सलाह नहीं है और न ही यहाँ किसी डरावने उपाय या चमत्कारिक गारंटी का दावा किया जाता है।'
                : 'Important Notice: Astrology consultations provide spiritual perspective and personal reflection—not medical, legal, psychological, or financial advice, and never guaranteed outcomes or fear-based claims.'}
            </p>
          </div>

          <div className="space-y-4">
            {TERMS_SECTIONS.map((sec) => (
              <article key={sec.id} className="editorial-card rounded-2xl p-6 sm:p-7 bg-[#FFFDF9] space-y-2.5">
                <h2
                  className={`text-lg sm:text-xl font-semibold text-[#231936] ${
                    language === 'hi' ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {t(sec.title)}
                </h2>
                <p className="text-sm text-[#433A4B] leading-[1.75]">{t(sec.body)}</p>
              </article>
            ))}
          </div>

          <div className="editorial-card rounded-2xl p-6 sm:p-7 bg-[#F7EFE1] space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
              <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'संपर्क जानकारी' : 'Contact Information'}</span>
            </div>
            <div className="space-y-2 text-sm text-[#231936]">
              <p className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#1B6B46] shrink-0" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl('Namaste, I have a question about consultation terms.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium tabular-nums hover:text-[#1B6B46] transition-colors"
                >
                  WhatsApp · {WHATSAPP_DISPLAY_PHONE}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium hover:text-[#9A6E1C] transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p className="text-xs sm:text-sm text-[#433A4B]">{t(SERVICE_REGION)}</p>
            </div>
            <div className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm font-medium">
              <Link to={ROUTES.privacyPolicy} className="text-[#9A6E1C] underline underline-offset-4 hover:text-[#231936]">
                {language === 'hi' ? 'गोपनीयता नीति पढ़ें' : 'Read Privacy Policy'}
              </Link>
              <Link to={ROUTES.contact} className="text-[#9A6E1C] underline underline-offset-4 hover:text-[#231936]">
                {language === 'hi' ? 'संपर्क पृष्ठ पर जाएँ' : 'Go to Contact Page'}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
