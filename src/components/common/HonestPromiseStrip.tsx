import { Clock, HeartHandshake, Lock, MessageCircle, ShieldCheck, Trash2 } from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';

const PROMISES = [
  {
    id: 'free-first-msg',
    icon: MessageCircle,
    title: {
      en: 'Free First WhatsApp Message',
      hi: 'पहला WhatsApp संदेश बिल्कुल निःशुल्क',
    },
    desc: {
      en: 'Ask briefly before booking—no pressure, no obligation.',
      hi: 'बुक करने से पहले संक्षेप में पूछें—कोई दबाव नहीं।',
    },
  },
  {
    id: 'personal-reply',
    icon: Lock,
    title: {
      en: 'Answered Personally by Aaradhya Ji',
      hi: 'सीधे आराध्या जी से निजी संवाद',
    },
    desc: {
      en: 'No male staff or call-center team ever sees your chart.',
      hi: 'किसी पुरुष स्टाफ या कॉल-सेंटर तक आपकी कुंडली नहीं जाती।',
    },
  },
  {
    id: 'no-fear',
    icon: ShieldCheck,
    title: {
      en: 'Zero Fear Tactics or Forced Remedies',
      hi: 'भय-मुक्त, बिना महंगे उपाय का दबाव',
    },
    desc: {
      en: 'Clear, calm guidance—never scary Doshas or pricey rituals.',
      hi: 'डरावने दोष नहीं, केवल शांत और व्यावहारिक मार्गदर्शन।',
    },
  },
  {
    id: 'delete-anytime',
    icon: Trash2,
    title: {
      en: 'Birth Details Deleted Anytime',
      hi: 'जब चाहें विवरण हटवाएँ',
    },
    desc: {
      en: 'Message once on WhatsApp to remove your shared details.',
      hi: 'एक संदेश पर आपका जन्म विवरण तुरंत हटा दिया जाता है।',
    },
  },
  {
    id: 'call-flexibility',
    icon: Clock,
    title: {
      en: 'Audio or Video · Global Time Zones',
      hi: 'ऑडियो/वीडियो कॉल · हर टाइम-ज़ोन',
    },
    desc: {
      en: 'Private slots suited to India, UK, USA, Canada, UAE & Australia.',
      hi: 'भारत व विदेश के समय के अनुसार सहज गोपनीय स्लॉट।',
    },
  },
] as const;

export function HonestPromiseStrip() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  return (
    <section
      id="honest-promise"
      aria-labelledby="honest-promise-heading"
      className="py-8 sm:py-10 bg-[#FFFDF9] border-b border-[#C89535]/20"
    >
      <Container>
        <div className="rounded-2xl border border-[#C89535]/30 bg-gradient-to-br from-[#FCF7ED] via-[#FFFDF9] to-[#F6F0FA] px-5 py-6 sm:px-8 sm:py-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#C89535]/20">
            <div className="inline-flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-[#4B2E8A] shrink-0" aria-hidden="true" />
              <h2
                id="honest-promise-heading"
                className={`text-lg sm:text-xl font-semibold title-royal-gradient w-fit ${
                  isHi ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {isHi
                  ? 'हमारा सच्चा वचन — हर बहन की सुरक्षा व सम्मान'
                  : 'Our Honest Promise — Privacy, Calm & Zero Pressure'}
              </h2>
            </div>
            <span
              className={`text-xs font-medium text-[#1B6B46] ${isHi ? 'font-hindi' : ''}`}
            >
              {isHi
                ? 'सिर्फ़ वही लिखा है जो हम सच में निभाते हैं'
                : 'Simple commitments we genuinely stand by'}
            </span>
          </div>

          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
            {PROMISES.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id} className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4EEF9] border border-[#4B2E8A]/20 text-[#4B2E8A]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <p
                      className={`text-xs sm:text-[13px] font-semibold text-[#231936] leading-snug ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      {t(item.title)}
                    </p>
                    <p
                      className={`text-[11px] sm:text-xs text-[#433A4B] leading-[1.5] ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      {t(item.desc)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
