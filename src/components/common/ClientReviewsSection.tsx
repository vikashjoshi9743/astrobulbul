import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Globe2,
  HeartHandshake,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { TOTAL_GLOBAL_COUNTRIES, TOTAL_GLOBAL_CITIES } from '@/src/data/globalLocationsData';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

interface ClientReviewsSectionProps {
  limit?: number;
  background?: 'cream' | 'parchment';
  id?: string;
}

const TRUST_HIGHLIGHTS = [
  {
    id: 'love-family',
    icon: HeartHandshake,
    title: {
      en: 'Love Marriage & Family Talks',
      hi: 'प्रेम विवाह व पारिवारिक सहमति',
    },
    desc: {
      en: 'Calm timing windows and honest guidance to help you navigate family conversations with patience, warmth, and self-respect.',
      hi: 'धैर्य, सम्मान और सही समय की समझ के साथ प्रेम विवाह और पारिवारिक बातचीत को शांत ढंग से आगे बढ़ाने का मार्गदर्शन।',
    },
    tag: { en: 'Empathy-First', hi: 'संवेदनशील संवाद' },
  },
  {
    id: 'breakup-clarity',
    icon: Sun,
    title: {
      en: 'Breakup & Emotional Clarity',
      hi: 'ब्रेकअप और भावनात्मक शांति',
    },
    desc: {
      en: 'A safe, non-judgmental space to unpack heavy feelings, understand emotional cycles, and regain calm confidence in your next step.',
      hi: 'मन की भारी उलझन साझा करने, भावनात्मक चक्र को समझने और आत्मविश्वास के साथ आगे बढ़ने का सुरक्षित स्थान।',
    },
    tag: { en: 'Zero Judgment', hi: 'बिना किसी झिझक' },
  },
  {
    id: 'kundli-no-fear',
    icon: ShieldCheck,
    title: {
      en: 'Honest Kundli & Match Insights',
      hi: 'भय-मुक्त कुंडली व गुण मिलान',
    },
    desc: {
      en: 'Balanced compatibility reading based on real birth charts and Navamsha—never fear tactics, scary Dosha labels, or pressure.',
      hi: 'जन्म विवरण और नवांश पर आधारित संतुलित मिलान—बिना किसी डर, डरावने दोष या अनुचित दबाव के।',
    },
    tag: { en: 'Transparent', hi: 'स्पष्ट व सच्चा' },
  },
  {
    id: 'career-abroad',
    icon: Compass,
    title: {
      en: 'Career & Abroad Decisions',
      hi: 'करियर, नौकरी व विदेश अवसर',
    },
    desc: {
      en: 'Grounded Vedic perspective on job changes, studies, relocation, and financial stability across India and international time zones.',
      hi: 'नौकरी बदलाव, पढ़ाई, विदेश यात्रा और आर्थिक स्थिरता पर भारत व विदेश के समय क्षेत्र अनुसार स्पष्ट मार्गदर्शन।',
    },
    tag: { en: 'Global Slots', hi: 'विश्वव्यापी समय' },
  },
  {
    id: 'woman-to-woman',
    icon: Lock,
    title: {
      en: 'Woman-to-Woman Privacy',
      hi: 'केवल महिला-से-महिला गोपनीयता',
    },
    desc: {
      en: 'Every conversation happens directly with Astro Bulbul Joshi—never handed to male staff, strangers, or promotional call centers.',
      hi: 'हर परामर्श सीधे एस्ट्रो बुलबुल जोशी से होता है—किसी पुरुष स्टाफ या कॉल-सेंटर से कभी बात नहीं कराई जाती।',
    },
    tag: { en: '100% Private', hi: 'पूर्ण गोपनीय' },
  },
  {
    id: 'gentle-remedies',
    icon: Sparkles,
    title: {
      en: 'Simple, Everyday Remedies',
      hi: 'सरल और व्यावहारिक उपाय',
    },
    desc: {
      en: 'Easy mantras, calm daily routines, and subtle Vastu shifts suited to modern girls, working women, and rented apartments.',
      hi: 'आधुनिक छात्राओं, कामकाजी महिलाओं और किराए के घर में रहने वाली महिलाओं के अनुकूल सरल व सात्विक उपाय।',
    },
    tag: { en: 'Practical', hi: 'सहज व सरल' },
  },
] as const;

export function ClientReviewsSection({
  background = 'parchment',
  id = 'client-reviews',
}: ClientReviewsSectionProps) {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  const feedbackWaUrl = buildWhatsAppUrl(
    isHi
      ? 'नमस्ते बुलबुल जोशी जी, मैं अपने परामर्श का अनुभव साझा करना चाहती हूँ।'
      : 'Namaste Bulbul Joshi Ji, I would like to share my honest consultation feedback.'
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`py-9 sm:py-12 lg:py-20 border-b border-[#C89535]/25 ${
        background === 'cream' ? 'bg-[#FCF7ED]' : 'bg-[#F7EFE1]'
      }`}
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div id={`${id}-heading`}>
            <SectionHeading
              sanskritLabel="गोपनीय परामर्श अनुभव · भारत एवं विदेश"
              kicker={
                isHi ? 'हमारी परामर्श प्रतिबद्धता' : 'WHY WOMEN CHOOSE ASTRO BULBUL JOSHI'
              }
              title={
                isHi
                  ? 'हर महिला के लिए शांत, सच्चा और सुरक्षित मार्गदर्शन'
                  : 'Honest Guidance Built on Privacy, Respect & Calm Clarity'
              }
              subtitle={
                isHi
                  ? 'हम किसी भी काल्पनिक या नकली समीक्षा का उपयोग नहीं करते। यहाँ जानिए कि भारत और विदेश की हर महिला को हर परामर्श में क्या अनुभव मिलता है।'
                  : 'We believe genuine trust starts with honesty—here is what every woman and girl receives in a private session with Astro Bulbul Joshi.'
              }
            />
          </div>

          <div className="editorial-card rounded-2xl px-5 py-4 flex items-center gap-4 shrink-0 self-start lg:self-auto">
            <div>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#231936] leading-none tabular-nums">
                {TOTAL_GLOBAL_COUNTRIES}
              </p>
              <p className="mt-1 text-[11px] sm:text-xs font-medium text-[#9A6E1C]">
                {isHi ? 'देश ऑनलाइन' : 'Countries Online'}
              </p>
            </div>
            <div className="h-9 w-px bg-[#C89535]/30" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="text-xs sm:text-sm font-semibold text-[#231936] inline-flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5 text-[#9A6E1C]" aria-hidden="true" />
                <span className="tabular-nums">{TOTAL_GLOBAL_CITIES}</span>
              </p>
              <p className="text-[11px] sm:text-xs text-[#6E6178]">
                {isHi ? 'शहर · हिन्दी व अंग्रेज़ी' : 'Cities · EN & HI'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {TRUST_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="editorial-card rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#C89535]/70 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F5ECDA] border border-[#C89535]/30 text-[#9A6E1C] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border border-[#C89535]/35 bg-[#FFFDF9] px-2.5 py-0.5 text-[11px] font-semibold text-[#9A6E1C] ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      {t(item.tag)}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-semibold text-[#231936] leading-snug ${
                      isHi ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(item.title)}
                  </h3>

                  <p
                    className={`text-sm text-[#352C40] leading-[1.68] ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    {t(item.desc)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={feedbackWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 max-w-full min-h-[44px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold text-center transition-colors whitespace-normal sm:whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isHi
                ? 'अपना वास्तविक अनुभव साझा करें'
                : 'Share Your Experience on WhatsApp'}
            </span>
          </a>

          <Link
            to={ROUTES.stories}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-sm font-medium transition-colors whitespace-nowrap"
          >
            <span>{isHi ? 'और मार्गदर्शन जानें' : 'Explore Client Promise'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to={ROUTES.locations}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full border border-[#C89535]/50 bg-transparent text-[#241937] hover:bg-[#F5EAD5] text-sm font-medium transition-colors whitespace-nowrap"
          >
            <Globe2 className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
            <span>
              {isHi
                ? `सभी ${TOTAL_GLOBAL_COUNTRIES} देश व ${TOTAL_GLOBAL_CITIES} शहर`
                : `All ${TOTAL_GLOBAL_COUNTRIES} Countries & ${TOTAL_GLOBAL_CITIES} Cities`}
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
