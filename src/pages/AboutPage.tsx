import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe2,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { ClientReviewsSection } from '@/src/components/common/ClientReviewsSection';
import { ConsultationJourneySection } from '@/src/components/common/ConsultationJourneySection';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { FaqAccordionSection } from '@/src/components/common/FaqAccordionSection';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { WomenSafeSpaceSection } from '@/src/components/common/WomenSafeSpaceSection';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  FOUNDER_TIMELINE,
  IMPACT_STATS,
} from '@/src/data/astrologerShowcaseData';
import { ASTROLOGY_BANNER_IMAGE, FEMALE_ASTROLOGER_PORTRAIT } from '@/src/data/sanatanPoojaData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

const LINEAGE_PILLARS = [
  {
    id: 'parashari',
    image: ASTROLOGY_BANNER_IMAGE,
    sanskrit: 'पाराशरी ज्योतिष परंपरा',
    title: {
      en: 'Classical Parashari & Nirayana Science',
      hi: 'शास्त्रीय पाराशरी एवं निरयण ज्योतिष विज्ञान',
    },
    body: {
      en: 'Every Kundli reading combines Lagna, Chandra, Navamsha, and Vimshottari Dasha calculations rooted in Brihat Parashara Hora Shastra.',
      hi: 'प्रत्येक कुंडली विश्लेषण बृहत्पाराशर होरा शास्त्र के अनुसार लग्न, चंद्र, नवांश और विंशोत्तरी दशा पर आधारित होता है।',
    },
  },
  {
    id: 'tarot-vastu',
    image: '/src/assets/images/astrology_tarot_numerology_1797829811116.webp',
    sanskrit: 'टैरो · अंकज्योतिष · वास्तु',
    title: {
      en: 'Intuitive Tarot, Numerology & Vastu',
      hi: 'टैरो कार्ड, अंकज्योतिष एवं सरल वास्तु',
    },
    body: {
      en: 'Thoughtful card spreads, birth-number balance, and no-demolition Vastu tips designed for modern homes, careers, and emotional peace.',
      hi: 'सटीक टैरो मार्गदर्शन, मूलांक-भाग्यांक संतुलन और बिना तोड़-फोड़ के घर व कार्यस्थल हेतु सरल वास्तु उपाय।',
    },
  },
  {
    id: 'compassion',
    image: '/src/assets/images/sub_inlaws_family_1797851345318.webp',
    sanskrit: 'सद्भाव एवं मार्गदर्शन',
    title: {
      en: 'Love Marriage, Family & Home Peace',
      hi: 'प्रेम विवाह, कुटुंब सुख एवं गृह शांति',
    },
    body: {
      en: 'Compassionate, non-fear-based guidance for relationship harmony, marriage approval, emotional clarity, and peaceful everyday living.',
      hi: 'बिना किसी भय के प्रेम विवाह सहमति, दांपत्य शांति, भावनात्मक स्पष्टता और शांत गृह जीवन हेतु करुणामय मार्गदर्शन।',
    },
  },
] as const;

const PROMISE_PILLARS = [
  {
    id: 'zero-fear',
    icon: ShieldCheck,
    title: { en: 'Zero Fear-Mongering', hi: 'भय-मुक्त मार्गदर्शन' },
    desc: {
      en: 'No scary Dosha labels or costly ritual pressure—only empowering timing and honest clarity.',
      hi: 'डरावने दोष या महंगे अनुष्ठानों का दबाव नहीं—केवल स्पष्ट और सकारात्मक मार्गदर्शन।',
    },
  },
  {
    id: 'private',
    icon: HeartHandshake,
    title: { en: '100% Private & Judgment-Free', hi: 'पूर्णतः गोपनीय व संवेदनशील' },
    desc: {
      en: 'A safe space exclusively for women and girls to discuss love, marriage, and life openly.',
      hi: 'केवल महिलाओं और युवतियों के लिए प्रेम, विवाह व जीवन पर खुलकर बात करने का सुरक्षित स्थान।',
    },
  },
  {
    id: 'bilingual',
    icon: Globe2,
    title: { en: 'Global · English & Hindi', hi: 'देश-विदेश · अंग्रेज़ी व हिन्दी' },
    desc: {
      en: 'Built for seekers in India, UK, USA, UAE, Canada & Australia in whichever language feels like home.',
      hi: 'भारत और विदेश के साधकों के लिए अंग्रेज़ी या हिन्दी में सहज संवाद।',
    },
  },
  {
    id: 'practical',
    icon: Sparkles,
    title: { en: 'Practical Daily Remedies', hi: 'सरल व व्यावहारिक उपाय' },
    desc: {
      en: 'Gentle mantras, mindful colors, Vastu balance, and habits that fit modern busy routines.',
      hi: 'आधुनिक दिनचर्या में आसानी से अपनाए जाने वाले सौम्य मंत्र, शुभ रंग और सरल वास्तु उपाय।',
    },
  },
] as const;

export function AboutPage() {
  const { language, t } = useLanguage();
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useDocumentTitle(
    language === 'hi'
      ? 'एस्ट्रो बुलबुल जोशी परिचय — महिला वैदिक ज्योतिषी व टैरो गाइड'
      : 'About Astro Bulbul Joshi — Female Vedic Astrologer & Guide',
    language === 'hi'
      ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी के बारे में जानें—भारत एवं विदेश की महिलाओं हेतु सुरक्षित, बिना डराने वाला वैदिक ज्योतिष व टैरो मार्गदर्शन।'
      : 'Meet Astro Bulbul Joshi, a female Vedic astrologer offering calm, non-fear-based Kundli, love marriage, Tarot, and life guidance for women across India & NRI.',
    { lang: language }
  );

  const whatsappHref = buildWhatsAppUrl(
    language === 'hi'
      ? 'नमस्ते बुलबुल जोशी जी, मैं आपकी ज्योतिष सेवाओं और परामर्श के बारे में जानना चाहती/चाहता हूँ।'
      : 'Namaste Bulbul Joshi Ji, I would like to learn more about your astrology consultations.'
  );

  return (
    <div className="bg-[#FCF7ED]">
      {/* 0. Compact Top Brand Banner */}
      <section
        aria-label={
          language === 'hi'
            ? 'एस्ट्रो बुलबुल जोशी — वैदिक ज्योतिष एवं संबंध मार्गदर्शन बैनर'
            : 'Astro Bulbul Joshi — Vedic Astrology & Relationship Guidance Banner'
        }
        className="relative w-full overflow-hidden border-b border-[#C89535]/25 bg-gradient-to-r from-[#FBF4E4] via-[#F2E9F7] to-[#EDE0C9]"
      >
        <Link
          to={ROUTES.booking}
          aria-label={
            language === 'hi'
              ? 'अपना परामर्श शुरू करें — बुकिंग पृष्ठ खोलें'
              : 'Begin Your Journey — Open Booking Page'
          }
          className="group block relative w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C89535]"
        >
          <div className="relative flex w-full items-center justify-center max-h-[160px] sm:max-h-[220px] md:max-h-[260px] lg:max-h-[300px] overflow-hidden">
            {/* Ambient edge-to-edge color extension behind compact banner on wide screens */}
            <img
              src="/assets/aistudio/Astro_Bulbul_Joshi_Cosmic_Guidance_Banner_6e161fec.png"
              alt=""
              aria-hidden="true"
              width={2048}
              height={768}
              decoding="async"
              className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-60 select-none"
            />
            <img
              src="/assets/aistudio/Astro_Bulbul_Joshi_Cosmic_Guidance_Banner_6e161fec.png"
              alt={
                language === 'hi'
                  ? 'एस्ट्रो बुलबुल जोशी — वैदिक ज्योतिष एवं संबंध मार्गदर्शन'
                  : 'Astro Bulbul Joshi — Vedic Astrology and Relationship Guidance cosmic banner'
              }
              width={2048}
              height={768}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="relative z-10 w-auto max-w-full h-auto max-h-[160px] sm:h-[220px] sm:max-h-[220px] md:h-[260px] md:max-h-[260px] lg:h-[300px] lg:max-h-[300px] object-contain object-center select-none transition-transform duration-500 ease-out group-hover:scale-[1.01] sm:[mask-image:linear-gradient(90deg,transparent_0%,black_9%,black_91%,transparent_100%)] sm:[-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_9%,black_91%,transparent_100%)]"
            />
          </div>
        </Link>
      </section>

      {/* 1. Compact Editorial Hero */}
      <EditorialBanner
        breadcrumbs={[
          { label: language === 'hi' ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: language === 'hi' ? 'एस्ट्रो बुलबुल जोशी परिचय' : 'About' },
        ]}
        kicker={language === 'hi' ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी' : 'MEET ASTRO BULBUL JOSHI · FOUNDER'}
        sanskrit="श्रद्धावान् लभते ज्ञानम् · वैदिक ज्योतिष एवं अंतर्ज्ञान"
        title={
          language === 'hi'
            ? 'केवल महिलाओं के लिए शांत, गोपनीय और करुणामय वैदिक ज्योतिष'
            : 'Calm, Confidential Vedic Astrology Built Only for Women'
        }
        description={
          language === 'hi'
            ? 'एस्ट्रो बुलबुल जोशी भारत और २८ देशों की महिलाओं व युवतियों को प्रेम विवाह, करियर व मानसिक शांति के लिए शांत और भय-मुक्त वैदिक मार्गदर्शन देती हैं।'
            : 'Astro Bulbul Joshi blends classical Parashari Jyotish, love compatibility, Tarot, Numerology, and practical Vastu—exclusively guiding women and girls across India and 28 countries.'
        }
        imageSrc={FEMALE_ASTROLOGER_PORTRAIT}
        imageAlt={
          language === 'hi'
            ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी अपनी डेस्क पर जन्म कुंडली देखती हुई'
            : 'Vedic astrologer Astro Bulbul Joshi smiling at her desk while reviewing a Kundli birth chart'
        }
        imageAspect="fourThree"
        imageCaption={
          language === 'hi'
            ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी · ज्योतिष, टैरो व वास्तु'
            : 'Astro Bulbul Joshi · Jyotish, Tarot & Vastu'
        }
        isHindi={language === 'hi'}
        actions={
          <>
            <Button to={ROUTES.booking} variant="primary" size="lg">
              <span>{language === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'WhatsApp पर जुड़ें' : 'Chat on WhatsApp'}</span>
            </a>
          </>
        }
      />

      <EmotionalMessageBanner variant="about" />

      {/* 2. Impact Stats Strip */}
      <section className="py-10 sm:py-12 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.id}
                className="editorial-card rounded-2xl px-5 py-6 text-center space-y-1"
              >
                <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#231936] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-[#9A6E1C]">{t(stat.label)}</p>
                <p className="text-xs text-[#6E6178]">{t(stat.sublabel)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Founder Story & Philosophy Letter */}
      <section className="py-9 sm:py-12 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="editorial-card rounded-2xl p-3 bg-[#FFFDF9]">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F5ECDA]">
                  <img
                    src="/src/assets/images/relationship_coach_portrait_1797591113503.webp"
                    alt={
                      language === 'hi'
                        ? 'एस्ट्रो बुलबुल जोशी — वैदिक ज्योतिष एवं संबंध मार्गदर्शक'
                        : 'Astro Bulbul Joshi portrait in soft cream editorial sanctuary lighting'
                    }
                    width={896}
                    height={1200}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p
                  className={`text-sm font-medium text-[#B85A14] ${
                    language === 'hi' ? 'font-sanskrit' : 'uppercase tracking-[0.08em] text-xs'
                  }`}
                >
                  {language === 'hi' ? 'मेरा उद्देश्य एवं साधना' : 'MY PURPOSE & PRACTICE'}
                </p>
                <h2
                  className={`mt-1.5 text-2xl sm:text-4xl font-semibold text-[#231936] leading-tight ${
                    language === 'hi' ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {language === 'hi'
                    ? 'ज्योतिष डराने के लिए नहीं, सही राह दिखाने के लिए है।'
                    : '“Astrology Should Never Scare You—It Should Light Your Next Step.”'}
                </h2>
              </div>

              <div
                className={`space-y-4 text-sm sm:text-base text-[#433A4B] leading-[1.78] ${
                  language === 'hi' ? 'font-hindi' : ''
                }`}
              >
                <p>
                  {language === 'hi'
                    ? 'मैंने अपने अनुभव में अनेक महिलाओं और परिवारों को केवल ग्रह दोष या मांगलिक के नाम पर भ्रमित और भयभीत होते देखा है। इसी भावना ने मुझे प्रेरित किया कि मैं भारतीय ऋषि परंपरा के शुद्ध ज्योतिष शास्त्र को करुणा, स्पष्टता और आधुनिक समझ के साथ प्रस्तुत करूँ।'
                    : 'I have seen how often women and young couples walk away from astrology readings feeling more anxious than before. My mission is simple: translate classical Parashari Jyotish into warm, grounded guidance that helps you make calm decisions about love, career, family, and peace of mind.'}
                </p>
                <p>
                  {language === 'hi'
                    ? 'आज चाहे कोई हरिद्वार, मुंबई या दिल्ली से जुड़े, या लंदन, दुबई, न्यूयॉर्क और सिडनी से—मेरा प्रयास रहता है कि हर महिला कॉल के बाद हल्का, स्पष्ट और आत्मविश्वासी महसूस करे।'
                    : 'Whether you are calling from Haridwar, Mumbai, Delhi, London, Dubai, New York, or Sydney, every session blends exact chart mathematics with empathetic listening—and ends with clear timelines, simple daily habits, and remedies you can genuinely live with.'}
                </p>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROMISE_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#C89535]/25 bg-[#F7EFE1]/80 p-4 flex items-start gap-3"
                    >
                      <Icon className="w-5 h-5 text-[#9A6E1C] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h3 className="text-sm font-semibold text-[#231936]">{t(item.title)}</h3>
                        <p className="mt-1 text-xs text-[#433A4B] leading-[1.6]">{t(item.desc)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Practice Overview & Consultation Focus */}
      <section className="py-9 sm:py-12 lg:py-20 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container className="space-y-12">
          <SectionHeading
            sanskritLabel="अध्ययन एवं पद्धति"
            kicker={language === 'hi' ? 'मेरी ज्योतिष यात्रा' : 'JOURNEY & PRACTICE FOCUS'}
            title={
              language === 'hi'
                ? 'अध्ययन, अनुभव और निजी मार्गदर्शन का क्रम'
                : 'Practice Overview & Consultation Focus'
            }
            subtitle={
              language === 'hi'
                ? 'महिलाओं के लिए वैदिक ज्योतिष और संबंध मार्गदर्शन पर केंद्रित निजी ऑनलाइन परामर्श।'
                : 'Vedic Astrology & Relationship Guidance — Private Consultations for Women.'
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Timeline */}
            <div className="lg:col-span-7 space-y-4">
              {FOUNDER_TIMELINE.map((milestone) => (
                <article
                  key={milestone.year}
                  className="editorial-card rounded-2xl p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start"
                >
                  <div className="shrink-0">
                    <span className="inline-block font-editorial text-2xl sm:text-3xl font-semibold text-[#9A6E1C] tabular-nums leading-none">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="space-y-1.5 border-l-0 sm:border-l border-[#C89535]/30 sm:pl-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B85A14]">
                      {t(milestone.subtitle)}
                    </p>
                    <h3
                      className={`text-lg font-semibold text-[#231936] ${
                        language === 'hi' ? 'font-hindi' : 'font-editorial'
                      }`}
                    >
                      {t(milestone.title)}
                    </h3>
                    <p className="text-sm text-[#433A4B] leading-[1.68]">
                      {t(milestone.description)}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Practice Focus Panel (neutral, factual — no unverified credentials/awards) */}
            <aside className="lg:col-span-5 editorial-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#C89535]/25">
                <Award className="w-6 h-6 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B85A14]">
                    {language === 'hi' ? 'परामर्श के मुख्य क्षेत्र' : 'AREAS OF PRACTICE'}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#231936]">
                    {language === 'hi' ? 'पद्धति एवं मार्गदर्शन' : 'Vedic Guidance Focus'}
                  </h3>
                </div>
              </div>

              <ul className="space-y-4">
                {[
                  {
                    id: 'focus-jyotish',
                    title: { en: 'Classical Vedic Astrology & Kundli Reading', hi: 'वैदिक ज्योतिष एवं जन्म कुंडली अध्ययन' },
                    detail: { en: 'Lagna, Chandra, Navamsha & Dasha analysis', hi: 'लग्न, चंद्र, नवांश व दशा विश्लेषण' },
                  },
                  {
                    id: 'focus-relationships',
                    title: { en: 'Love, Marriage & Compatibility Guidance', hi: 'प्रेम, विवाह एवं गुण मिलान मार्गदर्शन' },
                    detail: { en: 'Private, calm woman-to-woman conversations', hi: 'महिलाओं हेतु शांत व गोपनीय संवाद' },
                  },
                  {
                    id: 'focus-tarot',
                    title: { en: 'Tarot & Numerology Reflections', hi: 'टैरो कार्ड एवं अंकज्योतिष विचार' },
                    detail: { en: 'Practical clarity when birth time is unavailable', hi: 'जन्म समय उपलब्ध न होने पर भी सहायक' },
                  },
                  {
                    id: 'focus-vastu',
                    title: { en: 'Practical Home & Space Vastu Tips', hi: 'सरल गृह एवं स्थान वास्तु सुझाव' },
                    detail: { en: 'Gentle, non-fear-based daily alignment', hi: 'बिना भय व बिना तोड़-फोड़ के सरल उपाय' },
                  },
                ].map((item) => (
                  <li key={item.id} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1B6B46] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#231936]">
                        {t(item.title)}
                      </p>
                      <p className="text-xs text-[#6E6178] mt-0.5">{t(item.detail)}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#C89535]/20 flex flex-wrap gap-2.5">
                <Button to={ROUTES.services} variant="primary" size="md">
                  <span>{language === 'hi' ? 'सेवाएँ देखें' : 'Explore Services'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button>
                <Button to={ROUTES.booking} variant="secondary" size="md">
                  <span>{language === 'hi' ? 'स्लॉट बुक करें' : 'Book Now'}</span>
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* 5. Core Practice Photo Cards */}
      <section className="py-9 sm:py-11 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="space-y-10">
          <SectionHeading
            sanskritLabel="सत्यं शिवं सुन्दरम्"
            kicker={language === 'hi' ? 'परामर्श के तीन स्तंभ' : 'THREE PILLARS OF PRACTICE'}
            title={
              language === 'hi'
                ? 'शास्त्रीय ज्योतिष, अंतर्ज्ञान एवं व्यावहारिक जीवन उपाय'
                : 'How Traditional Wisdom Meets Modern Clarity'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LINEAGE_PILLARS.map((item) => (
              <article
                key={item.id}
                className="editorial-card rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#C89535]/70 transition-colors"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5ECDA]">
                    {!imgErrors[item.id] ? (
                      <img
                        src={item.image}
                        alt={t(item.title)}
                        width={1200}
                        height={896}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-4 text-sm font-medium text-[#231936]">
                        {t(item.title)}
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    {language === 'hi' && (
                      <p className="font-sanskrit text-xs font-semibold text-[#B85A14]">
                        {item.sanskrit}
                      </p>
                    )}
                    <h3
                      className={`mt-2 text-xl font-semibold text-[#231936] ${
                        language === 'hi' ? 'font-hindi' : 'font-editorial'
                      }`}
                    >
                      {t(item.title)}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm text-[#433A4B] leading-[1.7] ${
                        language === 'hi' ? 'font-hindi' : ''
                      }`}
                    >
                      {t(item.body)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Women Safe Space + Global Reach + Client Reviews + FAQs */}
      <WomenSafeSpaceSection />
      <ConsultationJourneySection background="cream" showGlobalRegions />
      <ClientReviewsSection limit={6} background="parchment" />
      <FaqAccordionSection background="cream" />
    </div>
  );
}
