import { Link } from 'react-router-dom';
import { Calendar, HeartHandshake, Lock, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

const SAFE_SPACE_PROMISES = [
  {
    id: 'woman-to-woman',
    icon: HeartHandshake,
    title: {
      en: 'Woman-to-Woman Only',
      hi: 'केवल महिला-से-महिला संवाद',
    },
    desc: {
      en: 'Every reading is personally conducted by Astro Aaradhya. You will never be handed to male staff, strangers, or call-center agents.',
      hi: 'प्रत्येक परामर्श स्वयं एस्ट्रो आराध्या द्वारा लिया जाता है। किसी पुरुष स्टाफ या कॉल-सेंटर से कभी बात नहीं कराई जाती।',
    },
  },
  {
    id: 'zero-leak',
    icon: Lock,
    title: {
      en: '100% Private · Zero Spam',
      hi: 'पूर्ण गोपनीयता · कोई स्पैम कॉल नहीं',
    },
    desc: {
      en: 'Your love life, chat history, and phone number stay strictly secret. Never shared with family, never used for promotional calls.',
      hi: 'आपके निजी संबंध, चैट और मोबाइल नंबर पूरी तरह गुप्त रहते हैं—कभी किसी परिवारजन या तीसरे व्यक्ति से साझा नहीं होते।',
    },
  },
  {
    id: 'no-judgment',
    icon: ShieldCheck,
    title: {
      en: 'Zero Judgment · Zero Fear',
      hi: 'बिना किसी झिझक व डर के बात करें',
    },
    desc: {
      en: 'Share a secret crush, breakup pain, love marriage worry, divorce decision, or career confusion openly—like talking to an elder sister.',
      hi: 'चाहे प्रेम संबंध हो, ब्रेकअप, प्रेम विवाह की चिंता या करियर की उलझन—यहाँ आप बड़ी बहन की तरह खुलकर मन की बात कह सकती हैं।',
    },
  },
  {
    id: 'gentle-remedies',
    icon: Sparkles,
    title: {
      en: 'Soft, Empowering Remedies',
      hi: 'सरल व सकारात्मक महिला-अनुकूल उपाय',
    },
    desc: {
      en: 'Calm mantras, color shifts, self-care habits, and gentle Vastu tips made for modern girls & women—never scary Dosha warnings.',
      hi: 'आधुनिक लड़कियों व महिलाओं की दिनचर्या के अनुकूल सरल मंत्र, शुभ रंग और सात्विक उपाय—कोई डरावने या महंगे अनुष्ठान नहीं।',
    },
  },
] as const;

export function WomenSafeSpaceSection() {
  const { language, t } = useLanguage();

  const waUrl = buildWhatsAppUrl(
    language === 'hi'
      ? 'नमस्ते आराध्या जी, मैं एक निजी व गोपनीय महिला परामर्श के लिए बात करना चाहती हूँ।'
      : 'Namaste Aaradhya Ji, I am looking for a private women-only astrology reading.'
  );

  return (
    <section
      id="women-safe-space"
      aria-labelledby="safe-space-heading"
      className="py-8 sm:py-10 bg-[#F7EFE1] border-b border-[#C89535]/25"
    >
      <Container>
        <div className="editorial-card rounded-2xl p-6 sm:p-8 lg:p-10 bg-[#FFFDF9] border-[#C89535]/40 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div id="safe-space-heading">
              <SectionHeading
                sanskritLabel="नारी विश्वास · पूर्णतः सुरक्षित एवं गोपनीय मंच"
                kicker={
                  language === 'hi'
                    ? 'केवल महिलाओं एवं युवतियों के लिए'
                    : 'EXCLUSIVELY FOR WOMEN & GIRLS'
                }
                title={
                  language === 'hi'
                    ? 'एक सुरक्षित स्थान जहाँ हर महिला बिना डर के सही रास्ता पा सके'
                    : 'A Safe, Judgment-Free Space Built Only for Women'
                }
                subtitle={
                  language === 'hi'
                    ? 'भारत और विदेश की महिलाएँ अपने सबसे निजी प्रेम, विवाह, परिवार और करियर प्रश्नों के लिए शांत व गोपनीय मार्गदर्शन हेतु एस्ट्रो आराध्या से जुड़ती हैं।'
                    : 'Women and girls across India and 28 countries connect with Astro Aaradhya for calm, confidential guidance on love, marriage, family, and career questions.'
                }
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'hi' ? 'गोपनीय WhatsApp चैट' : 'Private WhatsApp Chat'}
                </span>
              </a>
              <Button to={ROUTES.booking} variant="primary" size="md">
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{language === 'hi' ? 'स्लॉट बुक करें' : 'Book Private Slot'}</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {SAFE_SPACE_PROMISES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#C89535]/28 bg-[#FCF7ED] p-5 space-y-3"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F5ECDA] border border-[#C89535]/35 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#9A6E1C]" aria-hidden="true" />
                  </div>
                  <h3
                    className={`text-base sm:text-lg font-semibold text-[#231936] leading-snug ${
                      language === 'hi' ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(item.title)}
                  </h3>
                  <p
                    className={`text-xs sm:text-[13px] text-[#433A4B] leading-[1.68] ${
                      language === 'hi' ? 'font-hindi' : ''
                    }`}
                  >
                    {t(item.desc)}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#C89535]/20 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6E6178]">
            <p className="inline-flex items-center gap-1.5 font-medium text-[#1B6B46]">
              <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'आपका संदेश केवल एस्ट्रो आराध्या पढ़ती हैं · जानकारी अनुरोध पर हटा दी जाती है'
                  : 'Read personally by Astro Aaradhya only · Deleted anytime on request'}
              </span>
            </p>
            <Link
              to={ROUTES.privacyFaq}
              className="inline-flex items-center min-h-[36px] py-1.5 font-semibold text-[#9A6E1C] hover:text-[#231936] underline-offset-4 hover:underline whitespace-nowrap"
            >
              {language === 'hi' ? 'गोपनीयता वादा व प्रश्न →' : 'Read Full Privacy Promise →'}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
