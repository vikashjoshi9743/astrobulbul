import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { ROUTES } from '@/src/lib/routes';

const DEVOTEE_AVATARS = [
  {
    src: '/src/assets/images/client_avatar_ananya_1797591110627.webp',
    alt: 'Client portrait — Priya',
  },
  {
    src: '/src/assets/images/client_avatar_meera_1797591114331.webp',
    alt: 'Client portrait — Meera',
  },
  {
    src: '/src/assets/images/client_avatar_priya_1797591114774.webp',
    alt: 'Client portrait — Neha',
  },
  {
    src: '/src/assets/images/client_avatar_kavya_1797591115237.webp',
    alt: 'Client portrait — Kavya',
  },
];

function GoldenLotusIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path d="M16 5C13.6 9.5 12.6 13.8 16 19.5C19.4 13.8 18.4 9.5 16 5Z" fill="#C98A2C" />
      <path d="M10.2 9.5C9.4 13.8 11.1 17.5 15.2 20.2C14.2 15.2 12.8 11.6 10.2 9.5Z" fill="#D69E3B" />
      <path d="M21.8 9.5C19.2 11.6 17.8 15.2 16.8 20.2C20.9 17.5 22.6 13.8 21.8 9.5Z" fill="#D69E3B" />
      <path d="M5.5 15.2C6.8 19.2 10.4 21.5 15 21.6C12.2 18.5 9.2 16.2 5.5 15.2Z" fill="#B97B22" />
      <path d="M26.5 15.2C22.8 16.2 19.8 18.5 17 21.6C21.6 21.5 25.2 19.2 26.5 15.2Z" fill="#B97B22" />
      <path d="M9.5 23.2C12 24.4 20 24.4 22.5 23.2C20.2 25.2 11.8 25.2 9.5 23.2Z" fill="#C98A2C" />
    </svg>
  );
}

interface HeroHeadlinePair {
  lead: string;
  accent: string;
}

const HERO_ROTATION_MS = 4600;

const HERO_HEADLINES: Record<'en' | 'hi', readonly HeroHeadlinePair[]> = {
  en: [
    { lead: 'Discover the', accent: 'Universe Within.' },
    { lead: 'Your Heart', accent: 'Deserves Clarity.' },
    { lead: 'Find Your Path to', accent: 'Love & Happiness.' },
    { lead: 'When Life Feels Uncertain,', accent: 'Find Your Direction.' },
    { lead: 'Understand Your Stars.', accent: 'Understand Yourself.' },
    { lead: 'A Safe Space for', accent: 'Your Heart & Soul.' },
  ],
  hi: [
    { lead: 'अपने भीतर छिपे', accent: 'ब्रह्मांड को पहचानें।' },
    { lead: 'आपके दिल को भी', accent: 'सही दिशा व स्पष्टता मिले।' },
    { lead: 'प्यार और खुशियों की ओर', accent: 'अपना रास्ता खोजें।' },
    { lead: 'जब जीवन में उलझन हो,', accent: 'तब सही दिशा खोजें।' },
    { lead: 'अपने सितारों को समझें,', accent: 'खुद को पहचानें।' },
    { lead: 'आपके दिल और आत्मा की', accent: 'एक सुरक्षित जगह।' },
  ],
};

function CelestialStarMark({ className = 'w-3 h-3' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.5C12.9 7.1 16.9 11.1 22.5 12C16.9 12.9 12.9 16.9 12 22.5C11.1 16.9 7.1 12.9 1.5 12C7.1 11.1 11.1 7.1 12 1.5Z" />
    </svg>
  );
}

export function RelationshipHeroSection() {
  const { language } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const [bannerError, setBannerError] = useState(false);
  const [avatarErrors, setAvatarErrors] = useState<Record<number, boolean>>({});
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const headlines = HERO_HEADLINES[language];

  useEffect(() => {
    setHeadlineIndex(0);
  }, [language]);

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, HERO_ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [headlines.length, isPaused, prefersReduced]);

  const currentHeadline = headlines[headlineIndex];

  const scrollToProfile = () => {
    const target = document.getElementById('life-solutions');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-labelledby="discover-universe-banner-heading"
      className="relative overflow-hidden bg-[#FCF7ED] text-[#221933] border-b border-[#C89535]/35"
    >
      {/* Subtle Moving Gradient Light in Background */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{
            x: [0, 24, -12, 0],
            y: [0, -14, 10, 0],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(214,158,59,0.22) 0%, rgba(252,247,237,0) 70%)',
          }}
        />
      )}

      {/* Main Content Foreground — Balanced Editorial Height so next section peeks above fold */}
      <Container className="relative z-10 py-8 sm:py-10 lg:py-8 px-6 sm:px-10 lg:min-h-[430px] xl:min-h-[460px] flex items-center">
        <div className="w-full lg:w-[49%] xl:w-[47%]">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2 sm:gap-2.5 w-full max-w-md">
              <CelestialStarMark className="w-3 h-3 text-[#C89535] shrink-0" />
              <p className="text-[10.5px] sm:text-xs font-semibold tracking-[0.06em] sm:tracking-[0.12em] uppercase text-[#9A6E1C] leading-snug">
                {language === 'hi'
                  ? 'केवल महिलाओं हेतु · एस्ट्रो बुलबुल जोशी'
                  : 'Women-Only Sanctuary · Astro Bulbul Joshi'}
              </p>
              <span aria-hidden="true" className="hidden sm:block h-px flex-1 max-w-[44px] bg-gradient-to-r from-[#C89535]/75 to-transparent" />
            </div>

            {/* Signature Editorial Two-Line Rotating Headline */}
            <div
              className="mt-3 w-full max-w-xl"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              <div className="min-h-[82px] sm:min-h-[98px] lg:min-h-[112px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={`${language}-${headlineIndex}`}
                    id="discover-universe-banner-heading"
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full tracking-[-0.02em] text-balance ${
                      language === 'hi'
                        ? 'font-sanskrit text-[clamp(1.65rem,2.95vw,2.6rem)] leading-[1.24]'
                        : 'font-editorial text-[clamp(1.85rem,3.1vw,2.95rem)] leading-[1.08]'
                    }`}
                  >
                    <motion.span
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      className="block font-semibold text-[#231936]"
                    >
                      {currentHeadline.lead}
                    </motion.span>
                    <motion.span
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.46, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className={`block bg-gradient-to-r from-[#8D6114] via-[#B85A14] to-[#C89535] bg-clip-text text-transparent pb-0.5 ${
                        language === 'hi'
                          ? 'font-semibold mt-0.5'
                          : 'italic font-medium'
                      }`}
                    >
                      {currentHeadline.accent}
                    </motion.span>
                  </motion.h1>
                </AnimatePresence>
              </div>

              {/* Delicate Celestial Hairline & Interactive Progress Controls */}
              <div className="mt-2.5 flex items-center gap-3 max-w-sm">
                <span className="text-[11px] font-semibold tabular-nums tracking-[0.08em] text-[#9A6E1C] shrink-0">
                  {String(headlineIndex + 1).padStart(2, '0')}
                  <span className="text-[#C89535]/60"> / {String(headlines.length).padStart(2, '0')}</span>
                </span>
                <div
                  className="flex items-center gap-1.5 flex-1"
                  role="tablist"
                  aria-label={language === 'hi' ? 'मुख्य संदेश चुनें' : 'Choose hero message'}
                >
                  {headlines.map((item, idx) => {
                    const isActive = idx === headlineIndex;
                    return (
                      <button
                        key={`${language}-dot-${item.lead}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`${item.lead} ${item.accent}`}
                        onClick={() => setHeadlineIndex(idx)}
                        className="group relative flex-1 h-5 flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C89535] rounded"
                      >
                        <span className="relative block w-full h-[2px] rounded-full bg-[#C89535]/25 overflow-hidden transition-colors group-hover:bg-[#C89535]/45">
                          {isActive && (
                            <motion.span
                              key={`${language}-bar-${headlineIndex}-${isPaused ? 'p' : 'r'}`}
                              initial={{ scaleX: prefersReduced || isPaused ? 1 : 0 }}
                              animate={{ scaleX: 1 }}
                              transition={
                                prefersReduced || isPaused
                                  ? { duration: 0 }
                                  : { duration: HERO_ROTATION_MS / 1000, ease: 'linear' }
                              }
                              style={{ transformOrigin: 'left center' }}
                              className="absolute inset-0 bg-gradient-to-r from-[#9A6E1C] to-[#C89535]"
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <CelestialStarMark className="w-2.5 h-2.5 text-[#C89535]/80 shrink-0" />
              </div>
            </div>

            <div
              className={`mt-2 space-y-1.5 text-[13.5px] sm:text-[14.5px] text-[#433A4B] max-w-md leading-[1.55] ${
                language === 'hi' ? 'font-hindi' : ''
              }`}
            >
              <p className="font-semibold text-[#231936]">
                {language === 'hi'
                  ? 'प्यार को समझें। जीवन बदलें। मन की शांति पाएं।'
                  : 'Understand Love. Transform Your Life. Find Inner Peace.'}
              </p>
              <p>
                {language === 'hi'
                  ? 'महिलाओं के लिए एक विशेष और निजी वैदिक ज्योतिष परामर्श सेवा, जहाँ प्रेम, विवाह, रिश्तों, करियर और जीवन की महत्वपूर्ण चुनौतियों के लिए व्यक्तिगत, गोपनीय और संवेदनशील मार्गदर्शन मिलता है।'
                  : "A special and private Vedic astrology consultation service for women, offering personal, confidential and compassionate guidance to help you navigate love, marriage, relationships, career and life's important challenges."}
              </p>
              <p className="text-xs font-semibold text-[#9A6E1C]">
                {language === 'hi'
                  ? 'आपकी अपनी ज्योतिष मार्गदर्शक – Astro Bulbul Joshi।'
                  : 'Personally guided by Astro Bulbul Joshi.'}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                to={ROUTES.booking}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 sm:px-6 py-2.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-sm font-medium shadow-[0_10px_24px_-10px_rgba(36,25,55,0.45)] transition-colors whitespace-nowrap shrink-0"
              >
                <span>
                  {language === 'hi' ? 'परामर्श बुक करें' : 'Book a Reading'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={scrollToProfile}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full border border-[#C89535] bg-[#FCF7ED] text-[#241937] hover:bg-[#F5EAD5] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{language === 'hi' ? 'सेवाएँ देखें' : 'View Readings'}</span>
                <GoldenLotusIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3.5">
              <div className="flex items-center" aria-label="Trusted clients">
                {DEVOTEE_AVATARS.map((avatar, idx) => (
                  <div
                    key={avatar.src}
                    className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#FCF7ED] bg-[#DFCBB2] -ml-2 first:ml-0 shadow-sm shrink-0 flex items-center justify-center"
                  >
                    {!avatarErrors[idx] ? (
                      <img
                        src={avatar.src}
                        alt={avatar.alt}
                        width={384}
                        height={384}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setAvatarErrors((prev) => ({
                            ...prev,
                            [idx]: true,
                          }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-[11px] font-semibold text-[#5A4B3C]">
                        {avatar.alt.slice(-1)}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-0.5" aria-label="5 out of 5 golden star rating">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-3.5 h-3.5 fill-[#D39321] text-[#D39321]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-xs font-medium text-[#2F253D]">
                  {language === 'hi'
                    ? '4,800+ महिलाओं व युवतियों का विश्वास'
                    : 'Trusted by 4,800+ women & girls'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Single Responsive Hero Picture: Desktop Backdrop (>=1024px) & Mobile Portrait Strip (<1024px) */}
      {!bannerError && (
        <div className="relative z-0 lg:pointer-events-none lg:absolute lg:inset-0 w-full h-[230px] sm:h-[290px] lg:h-auto overflow-hidden bg-[#FCF7ED]">
          <div className="relative h-full w-full lg:max-w-[1600px] lg:mx-auto">
            <picture>
              <source
                media="(min-width: 1024px)"
                srcSet="/images/hero-astro-bulbul-desktop.webp"
                width={1600}
                height={600}
                type="image/webp"
              />
              <img
                src="/images/hero-astro-bulbul-mobile.webp"
                alt={
                  language === 'hi'
                    ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी — वैदिक राशि चक्र एवं अर्धचंद्र चित्र'
                    : 'Astrologer Astro Bulbul Joshi portrait with golden zodiac wheel, crescent moon and olive leaves'
                }
                width={800}
                height={520}
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="h-full w-full object-cover object-[center_18%] lg:object-[right_18%] select-none"
              />
            </picture>
            {/* Desktop Seamless Cream Gradient Behind Copy */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #FCF7ED 0%, #FCF7ED 47.5%, rgba(252,247,237,0.96) 50%, rgba(252,247,237,0) 56%)',
              }}
            />
            {/* Mobile Seamless Top & Subtle Left Edge Fade */}
            <div
              aria-hidden="true"
              className="lg:hidden pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#FCF7ED] to-transparent"
            />
            <div
              aria-hidden="true"
              className="lg:hidden pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#FCF7ED]/70 to-transparent"
            />
          </div>
        </div>
      )}
    </section>
  );
}
