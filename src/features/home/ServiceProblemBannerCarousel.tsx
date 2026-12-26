import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  MessageCircle,
  Pause,
  Play,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { ROUTES } from '@/src/lib/routes';
import { getServiceCategoryIcon } from '@/src/lib/serviceIcons';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

interface ProblemBannerSlide {
  id: string;
  tabLabel: { en: string; hi: string };
  kicker: { en: string; hi: string };
  headline: { en: string; hi: string };
  subline: { en: string; hi: string };
  imageSrc: string;
  imageAlt: { en: string; hi: string };
  exploreTo: string;
  exploreLabel: { en: string; hi: string };
  waMessage: { en: string; hi: string };
}

const SLIDE_INTERVAL_MS = 3000;

const PROBLEM_BANNERS: readonly ProblemBannerSlide[] = [
  {
    id: 'love-relationship',
    tabLabel: { en: 'Love', hi: 'प्रेम' },
    kicker: {
      en: 'Love & Relationship Guidance',
      hi: 'प्रेम और रिश्ते · निजी मार्गदर्शन',
    },
    headline: {
      en: 'When Love Feels Heavy, Your Heart Deserves Gentle Clarity.',
      hi: 'दिल टूटा हो या प्यार में उलझन — आप अकेली नहीं हैं।',
    },
    subline: {
      en: 'Breakups, silence, distance, or trust worries — listened to with warmth, complete privacy, and honest timing.',
      hi: 'ब्रेकअप, दूरी, एकतरफ़ा प्यार या भरोसे की चिंता — बिना जज किए, शांत और गोपनीय सलाह।',
    },
    imageSrc: '/src/assets/images/love_marriage_emotional_1797834508760.webp',
    imageAlt: {
      en: 'Warm golden-hour couple holding hands symbolizing love and relationship clarity',
      hi: 'प्रेम और आपसी विश्वास को दर्शाती भावनात्मक तस्वीर',
    },
    exploreTo: `${ROUTES.services}?category=love-relationship`,
    exploreLabel: { en: 'Explore Love Readings', hi: 'प्रेम सेवाएँ देखें' },
    waMessage: {
      en: 'Namaste Aaradhya Ji, I am going through a love/relationship concern and would like private guidance.',
      hi: 'नमस्ते आराध्या जी, मुझे प्रेम या रिश्ते से जुड़ी उलझन पर गोपनीय मार्गदर्शन चाहिए।',
    },
  },
  {
    id: 'marriage-astrology',
    tabLabel: { en: 'Marriage', hi: 'विवाह' },
    kicker: {
      en: 'Marriage & Kundli Astrology',
      hi: 'विवाह ज्योतिष · शुभ संयोग',
    },
    headline: {
      en: 'Delay Doesn’t Mean Denial — Your Right Chapter Will Bloom.',
      hi: 'देरी हो या परिवार की चिंता — सही समय पर सब सुंदर होता है।',
    },
    subline: {
      en: 'Love marriage talks, marriage timing, calm Kundli match, or second marriage — guidance without scary Dosha fear.',
      hi: 'प्रेम विवाह सहमति, विवाह योग, गुण मिलान व दूसरे विवाह पर भय-मुक्त मार्गदर्शन।',
    },
    imageSrc: '/src/assets/images/vivah_milan_emotional_1797834508556.webp',
    imageAlt: {
      en: 'Traditional Indian bridal hands symbolizing auspicious marriage guidance',
      hi: 'शुभ विवाह और मंगल मिलान को दर्शाती तस्वीर',
    },
    exploreTo: `${ROUTES.services}?category=marriage-astrology`,
    exploreLabel: { en: 'Explore Marriage Readings', hi: 'विवाह सेवाएँ देखें' },
    waMessage: {
      en: 'Namaste Aaradhya Ji, I would like private guidance about marriage timing / love marriage / Kundli matching.',
      hi: 'नमस्ते आराध्या जी, मुझे विवाह योग, प्रेम विवाह या कुंडली मिलान पर परामर्श लेना है।',
    },
  },
  {
    id: 'husband-married-life',
    tabLabel: { en: 'Married Life', hi: 'दांपत्य' },
    kicker: {
      en: 'Husband & Married Life',
      hi: 'पति और वैवाहिक जीवन',
    },
    headline: {
      en: 'When Silence Grows at Home, You Deserve a Safe Place to Speak.',
      hi: 'रिश्ते में दूरी और घर का तनाव — अब दिल की बात सुरक्षित कहिए।',
    },
    subline: {
      en: 'Emotional distance, misunderstandings, or in-law stress — private woman-to-woman listening without judgment.',
      hi: 'पति से अनबन, विश्वास की कमी या ससुराल की चुनौतियों पर 100% गोपनीय महिला-से-महिला संवाद।',
    },
    imageSrc: '/src/assets/images/married_life_harmony_1797834507383.webp',
    imageAlt: {
      en: 'Calm married couple moment representing harmony and understanding',
      hi: 'दांपत्य जीवन में शांति और आपसी समझ को दर्शाती तस्वीर',
    },
    exploreTo: `${ROUTES.services}?category=husband-married-life`,
    exploreLabel: { en: 'Explore Married Life Help', hi: 'दांपत्य सेवाएँ देखें' },
    waMessage: {
      en: 'Namaste Aaradhya Ji, I would like to speak privately about my married life and family peace.',
      hi: 'नमस्ते आराध्या जी, मुझे अपने वैवाहिक जीवन और घर की शांति के लिए गोपनीय बात करनी है।',
    },
  },
  {
    id: 'career-finance',
    tabLabel: { en: 'Career', hi: 'करियर' },
    kicker: {
      en: 'Career, Money & Abroad Growth',
      hi: 'करियर, वित्त और विदेश अवसर',
    },
    headline: {
      en: 'Your Hard Work Deserves Direction, Growth & Financial Peace.',
      hi: 'सपनों की उड़ान और आर्थिक आज़ादी — हर कदम पर स्पष्ट दिशा।',
    },
    subline: {
      en: 'Job shifts, promotions, business, studies, and abroad moves — aligned with your strongest timing windows.',
      hi: 'नौकरी बदलाव, प्रमोशन, बिज़नेस, पढ़ाई और विदेश अवसरों का सटीक समय जानें।',
    },
    imageSrc: '/src/assets/images/career_varshphal_woman_1797834508147.webp',
    imageAlt: {
      en: 'Confident woman planning her career growth and financial independence',
      hi: 'करियर और आत्मनिर्भरता की योजना बनाती महिला',
    },
    exploreTo: `${ROUTES.services}?category=career-finance`,
    exploreLabel: { en: 'Explore Career Readings', hi: 'करियर सेवाएँ देखें' },
    waMessage: {
      en: 'Namaste Aaradhya Ji, I would like guidance on my career, job, business, or abroad opportunities.',
      hi: 'नमस्ते आराध्या जी, मुझे करियर, नौकरी, बिज़नेस या विदेश अवसरों पर मार्गदर्शन चाहिए।',
    },
  },
  {
    id: 'family-children',
    tabLabel: { en: 'Family', hi: 'परिवार' },
    kicker: {
      en: 'Family & Children Harmony',
      hi: 'परिवार और संतान सुख',
    },
    headline: {
      en: 'Peace at Home & Brighter Paths for the Ones You Love Most.',
      hi: 'परिवार की मुस्कान और बच्चों का उज्ज्वल भविष्य — सच्चा साथ।',
    },
    subline: {
      en: 'Family harmony, child guidance, education timing, and gentle everyday habits that bring warmth back home.',
      hi: 'घर में शांति, संतान सुख, पढ़ाई व पारिवारिक तालमेल हेतु सरल और सात्विक सुझाव।',
    },
    imageSrc: '/src/assets/images/family_children_harmony_1797848993059.webp',
    imageAlt: {
      en: 'Warm loving mother and family moment representing peace and harmony',
      hi: 'परिवार में स्नेह, सुख और शांति को दर्शाती तस्वीर',
    },
    exploreTo: `${ROUTES.services}?category=family-children`,
    exploreLabel: { en: 'Explore Family Readings', hi: 'परिवार सेवाएँ देखें' },
    waMessage: {
      en: 'Namaste Aaradhya Ji, I would like private guidance for my family harmony / children.',
      hi: 'नमस्ते आराध्या जी, मुझे अपने परिवार की शांति और बच्चों के भविष्य के बारे में परामर्श लेना है।',
    },
  },
  {
    id: 'personal-spiritual',
    tabLabel: { en: 'Inner Peace', hi: 'मानसिक शांति' },
    kicker: {
      en: 'Personal & Spiritual Healing',
      hi: 'आत्मिक शांति और मानसिक सुकून',
    },
    headline: {
      en: 'Tired of Being Strong for Everyone? It’s Time for Your Peace.',
      hi: 'सबकी फ़िक्र करते-करते थक गईं? अब खुद के सुकून की बारी है।',
    },
    subline: {
      en: 'Calm overthinking, rebuild self-belief, and embrace gentle daily Vedic routines suited to your busy life.',
      hi: 'मानसिक तनाव, आत्मविश्वास, जीवन का उद्देश्य और मन को हल्का करने वाले सरल वैदिक उपाय।',
    },
    imageSrc: '/src/assets/images/personal_spiritual_growth_1797848992144.webp',
    imageAlt: {
      en: 'Serene woman finding calm inner peace and spiritual strength',
      hi: 'मानसिक शांति और आत्मिक शक्ति को दर्शाती शांत तस्वीर',
    },
    exploreTo: `${ROUTES.services}?category=personal-spiritual`,
    exploreLabel: { en: 'Explore Peace Readings', hi: 'शांति परामर्श देखें' },
    waMessage: {
      en: 'Namaste Aaradhya Ji, I am feeling stressed/confused and would like calm personal guidance.',
      hi: 'नमस्ते आराध्या जी, मेरा मन बहुत परेशान रहता है—मुझे शांति और स्पष्टता हेतु मार्गदर्शन चाहिए।',
    },
  },
  {
    id: 'special-readings',
    tabLabel: { en: 'Tarot & More', hi: 'टैरो व विशेष' },
    kicker: {
      en: 'Tarot, Numerology & Prashna',
      hi: 'विशेष परामर्श · टैरो व अंकज्योतिष',
    },
    headline: {
      en: 'Don’t Know Your Birth Time? Clarity Is Still Within Reach.',
      hi: 'जन्म समय पता नहीं? फिर भी आपके सवालों का सटीक जवाब है।',
    },
    subline: {
      en: 'Tarot spreads, Numerology, Prashna Kundli, and year-ahead guidance explained simply and kindly.',
      hi: 'टैरो कार्ड, अंकज्योतिष (मूलांक), प्रश्न कुंडली और वार्षिक भविष्यफल — सरल भाषा में।',
    },
    imageSrc: '/src/assets/images/astrology_tarot_numerology_1797829811116.webp',
    imageAlt: {
      en: 'Tarot cards, journal, and warm candle symbolizing intuitive readings',
      hi: 'टैरो कार्ड और शांत दीपक को दर्शाती आध्यात्मिक तस्वीर',
    },
    exploreTo: `${ROUTES.services}?category=special-readings`,
    exploreLabel: { en: 'Explore Special Readings', hi: 'विशेष सेवाएँ देखें' },
    waMessage: {
      en: 'Namaste Aaradhya Ji, I would like a Tarot / Numerology / Prashna consultation.',
      hi: 'नमस्ते आराध्या जी, मुझे टैरो कार्ड, अंकज्योतिष या प्रश्न कुंडली परामर्श चाहिए।',
    },
  },
  {
    id: 'vastu-home-energy',
    tabLabel: { en: 'Vastu', hi: 'वास्तु' },
    kicker: {
      en: 'Vastu & Home Energy',
      hi: 'वास्तु और गृह ऊर्जा',
    },
    headline: {
      en: 'Bring Calm, Warmth & Positive Energy Back Into Your Space.',
      hi: 'बिना तोड़-फोड़ के अपने घर को फिर से सकारात्मक और शांत बनाएँ।',
    },
    subline: {
      en: 'Simple, zero-demolition Vastu shifts designed for modern homes, rented apartments, and workspaces.',
      hi: 'घर, बेडरूम, किराए के फ्लैट और कार्यस्थल के लिए सरल व आधुनिक वास्तु संतुलन।',
    },
    imageSrc: '/src/assets/images/astrology_vastu_harmony_1797829810535.webp',
    imageAlt: {
      en: 'Bright harmonious home interior symbolizing gentle Vastu energy',
      hi: 'सकारात्मक और शांत घर की ऊर्जा को दर्शाती वास्तु तस्वीर',
    },
    exploreTo: ROUTES.booking,
    exploreLabel: { en: 'Book Vastu Guidance', hi: 'वास्तु परामर्श बुक करें' },
    waMessage: {
      en: 'Namaste Aaradhya Ji, I would like simple, no-demolition Vastu guidance for my home/flat.',
      hi: 'नमस्ते आराध्या जी, मुझे अपने घर या फ़्लैट के लिए सरल वास्तु मार्गदर्शन चाहिए।',
    },
  },
  {
    id: 'muhurta-panchang',
    tabLabel: { en: 'Muhurta', hi: 'शुभ मुहूर्त' },
    kicker: {
      en: 'Shubh Muhurta & Panchang',
      hi: 'शुभ मुहूर्त व दैनिक पंचांग',
    },
    headline: {
      en: 'Begin Life’s Meaningful Chapters at Their Most Auspicious Hour.',
      hi: 'जीवन की हर नई शुरुआत — शुभ तिथि और सकारात्मक समय के साथ।',
    },
    subline: {
      en: 'Weddings, engagements, housewarmings, new jobs, and travel dates adjusted to your local country time zone.',
      hi: 'सगाई, विवाह, गृह प्रवेश, नई नौकरी और विदेश यात्रा का मुहूर्त आपके टाइम-ज़ोन अनुसार।',
    },
    imageSrc: '/src/assets/images/banner_panchang_muhurta_1797595531095.webp',
    imageAlt: {
      en: 'Traditional Vedic Panchang and auspicious Muhurta timing guide',
      hi: 'वैदिक पंचांग और शुभ मुहूर्त तिथि गणना',
    },
    exploreTo: ROUTES.panchang,
    exploreLabel: { en: 'Open Daily Panchang', hi: 'पंचांग देखें' },
    waMessage: {
      en: 'Namaste Aaradhya Ji, I would like an auspicious Muhurta date for an upcoming occasion.',
      hi: 'नमस्ते आराध्या जी, मुझे किसी शुभ कार्य के लिए सही तिथि और मुहूर्त पूछना है।',
    },
  },
];

export function ServiceProblemBannerCarousel() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';
  const prefersReduced = usePrefersReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = PROBLEM_BANNERS.length;
  const activeSlide = PROBLEM_BANNERS[activeIndex];
  const ActiveIcon = getServiceCategoryIcon(activeSlide.id);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const shouldAutoPlay = !isPaused && !isHovering && !prefersReduced;

  useEffect(() => {
    if (!shouldAutoPlay) return;
    const timer = window.setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldAutoPlay, activeIndex, goNext]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      id="service-problem-banners"
      aria-label={
        isHi
          ? 'मुख्य समस्याओं और सेवाओं के बदलते बैनर'
          : 'Featured Life Concerns & Service Banners'
      }
      className="py-7 sm:py-10 bg-[#FCF7ED] border-b border-[#C89535]/20"
    >
      <Container className="space-y-4">
        {/* Main Rotating Emotional Banner Card */}
        <div
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onFocus={() => setIsHovering(true)}
          onBlur={() => setIsHovering(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden rounded-3xl border border-[#C89535]/35 bg-[#241937] shadow-[0_22px_50px_-28px_rgba(36,25,55,0.55)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[370px] items-stretch">
            {/* Left: Warm Emotional Copy on Deep Plum Royal Surface */}
            <div className="relative z-10 lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-[#241937] via-[#2F204B] to-[#3B2660]">
              <AnimatePresence mode="wait">
                <m.div
                  key={`${language}-${activeSlide.id}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FCF7ED]/12 border border-[#E6C272]/40 text-[#E6C272] shrink-0">
                      <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.12em] text-[#E6C272] ${
                        isHi ? 'font-hindi tracking-[0.04em]' : ''
                      }`}
                    >
                      {t(activeSlide.kicker)}
                    </span>
                  </div>

                  <h2
                    className={`text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold text-[#FCF7ED] leading-[1.24] text-balance max-w-xl ${
                      isHi ? 'font-hindi leading-[1.35]' : 'font-editorial'
                    }`}
                  >
                    {t(activeSlide.headline)}
                  </h2>

                  <p
                    className={`text-sm sm:text-[15px] text-[#EDE3F6]/90 leading-[1.68] max-w-xl ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    {t(activeSlide.subline)}
                  </p>
                </m.div>
              </AnimatePresence>

              {/* CTAs + Controls */}
              <div className="mt-6 pt-5 border-t border-[#E6C272]/20 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppUrl(t(activeSlide.waMessage))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isHi ? 'WhatsApp पर बात करें' : 'Talk on WhatsApp'}</span>
                  </a>

                  <Link
                    to={activeSlide.exploreTo}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full border border-[#E6C272]/55 bg-[#FCF7ED]/10 text-[#FCF7ED] hover:bg-[#FCF7ED] hover:text-[#241937] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>{t(activeSlide.exploreLabel)}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={isHi ? 'पिछला बैनर' : 'Previous banner'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C272]/35 bg-[#FCF7ED]/8 text-[#FCF7ED] hover:bg-[#E6C272] hover:text-[#241937] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={
                      isPaused
                        ? isHi
                          ? 'बैनर फिर से चलाएँ'
                          : 'Resume banner rotation'
                        : isHi
                          ? 'बैनर रोकें'
                          : 'Pause banner rotation'
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C272]/35 bg-[#FCF7ED]/8 text-[#FCF7ED] hover:bg-[#E6C272] hover:text-[#241937] transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={isHi ? 'अगला बैनर' : 'Next banner'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C272]/35 bg-[#FCF7ED]/8 text-[#FCF7ED] hover:bg-[#E6C272] hover:text-[#241937] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Emotional Full-Bleed Photo Cross-Fade */}
            <div className="relative lg:col-span-5 min-h-[230px] sm:min-h-[290px] lg:min-h-full overflow-hidden bg-[#1E1430]">
              <AnimatePresence mode="sync">
                <m.img
                  key={activeSlide.imageSrc}
                  src={activeSlide.imageSrc}
                  alt={t(activeSlide.imageAlt)}
                  initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-top select-none"
                  loading="eager"
                  decoding="async"
                />
              </AnimatePresence>

              {/* Soft Royal Plum Edge Blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#3B2660] via-[#3B2660]/55 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none lg:hidden absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#3B2660] to-transparent"
              />

              {/* Subtle Privacy Pill in Photo Corner */}
              <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#241937]/85 backdrop-blur-sm border border-[#E6C272]/35 px-3 py-1 text-[11px] font-medium text-[#FCF7ED]">
                <Lock className="w-3 h-3 text-[#E6C272] shrink-0" aria-hidden="true" />
                <span>{isHi ? '100% गोपनीय परामर्श' : '100% Private'}</span>
              </span>
            </div>
          </div>

          {/* Subtle Auto-Advance Gold Progress Hairline */}
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#FCF7ED]/10" aria-hidden="true">
            {shouldAutoPlay ? (
              <m.div
                key={`progress-${activeIndex}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: SLIDE_INTERVAL_MS / 1000, ease: 'linear' }}
                className="h-full origin-left bg-gradient-to-r from-[#C89535] via-[#E6C272] to-[#C89535]"
              />
            ) : (
              <div
                className="h-full bg-[#E6C272]/55"
                style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
              />
            )}
          </div>
        </div>

        {/* 9 Quick Jump Problem Chips (Direct 1-Tap Access to Every Concern) */}
        <div
          role="tablist"
          aria-label={isHi ? 'समस्या के अनुसार बैनर चुनें' : 'Jump to a concern banner'}
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {PROBLEM_BANNERS.map((slide, idx) => {
            const Icon = getServiceCategoryIcon(slide.id);
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#241937] text-[#FCF7ED] border-[#241937] shadow-sm'
                    : 'bg-[#FFFDF9] text-[#433A4B] border-[#C89535]/30 hover:border-[#4B2E8A] hover:text-[#4B2E8A]'
                } ${isHi ? 'font-hindi' : ''}`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    active ? 'text-[#E6C272]' : 'text-[#4B2E8A]'
                  }`}
                  aria-hidden="true"
                />
                <span>{t(slide.tabLabel)}</span>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
