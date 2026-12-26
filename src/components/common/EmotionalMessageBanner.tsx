import { m } from 'framer-motion';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';

export type EmotionalBannerRouteKey =
  | 'home'
  | 'about'
  | 'services'
  | 'loveMatch'
  | 'stories'
  | 'booking'
  | 'contact';

interface BannerCopy {
  title: { en: string; hi: string };
  subtitle: { en: string; hi: string };
}

const BANNER_CONTENT: Record<EmotionalBannerRouteKey, BannerCopy> = {
  home: {
    title: {
      en: 'Your Feelings Matter. Your Journey Matters.',
      hi: 'आपकी भावनाएँ मायने रखती हैं। आपकी यात्रा मायने रखती है।',
    },
    subtitle: {
      en: 'A Private Space for Love, Relationships, Marriage & Life Guidance.',
      hi: 'प्रेम, रिश्तों, विवाह और जीवन मार्गदर्शन का एक शांत व गोपनीय स्थान।',
    },
  },
  about: {
    title: {
      en: 'A Little Understanding Can Mean So Much.',
      hi: 'थोड़ी-सी सच्ची समझ बहुत बड़ा सहारा बनती है।',
    },
    subtitle: {
      en: 'Guided by Experience, Empathy, and Honest Respect for Every Woman’s Story.',
      hi: 'हर महिला की कहानी के प्रति अनुभव, संवेदना और सम्मान के साथ मार्गदर्शन।',
    },
  },
  services: {
    title: {
      en: 'Guidance for Every Question That Matters.',
      hi: 'आपके हर ज़रूरी सवाल के लिए शांत और स्पष्ट मार्गदर्शन।',
    },
    subtitle: {
      en: 'Seven Thoughtful Categories and Forty-Six Private Readings Tailored to Your Life.',
      hi: 'आपके जीवन से जुड़ी 7 मुख्य श्रेणियाँ और 46 गोपनीय ज्योतिष सेवाएँ।',
    },
  },
  loveMatch: {
    title: {
      en: 'Every Heart Deserves a Meaningful Connection.',
      hi: 'हर दिल एक सच्चे और सुकून भरे रिश्ते का हक़दार है।',
    },
    subtitle: {
      en: 'Honest Compatibility Insights Without Fear Labels or Unnecessary Doubts.',
      hi: 'बिना किसी डर या अनावश्यक शंका के आपसी तालमेल की ईमानदार समझ।',
    },
  },
  stories: {
    title: {
      en: 'Every Journey Has a Story Worth Sharing.',
      hi: 'हर यात्रा में एक ऐसी कहानी होती है जो हौसला देती है।',
    },
    subtitle: {
      en: 'Quiet Reflections From Women Who Chose Clarity, Patience, and Peace of Mind.',
      hi: 'स्पष्टता, धैर्य और मानसिक शांति चुनने वाली महिलाओं के आत्मीय अनुभव।',
    },
  },
  booking: {
    title: {
      en: 'Your Time. Your Questions. Your Private Space.',
      hi: 'आपका समय। आपके सवाल। आपका गोपनीय स्थान।',
    },
    subtitle: {
      en: 'Choose a Comfortable Window in Your Local Time Zone, Completely Confidential.',
      hi: 'अपने देश के समय के अनुसार पूरी गोपनीयता में आरामदायक स्लॉट चुनें।',
    },
  },
  contact: {
    title: {
      en: 'We’re Here When You’re Ready to Talk.',
      hi: 'जब भी आप बात करने के लिए तैयार हों, हम यहाँ हैं।',
    },
    subtitle: {
      en: 'Send a Quiet Message Whenever Your Heart Needs Honest, Judgment-Free Clarity.',
      hi: 'जब भी मन शांत व निष्पक्ष स्पष्टता चाहे, बेझिझक अपना संदेश भेजें।',
    },
  },
};

interface EmotionalMessageBannerProps {
  variant: EmotionalBannerRouteKey;
}

function RangoliAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="60" cy="60" r="52" stroke="#B87D14" strokeOpacity="0.78" strokeWidth="1.6" strokeDasharray="4 4" />
      <circle cx="60" cy="60" r="36" stroke="#A84A44" strokeOpacity="0.75" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="14" stroke="#B87D14" strokeOpacity="0.88" strokeWidth="1.8" />
      <path
        d="M60 12C65 28 72 35 88 40C72 45 65 52 60 68C55 52 48 45 32 40C48 35 55 28 60 12Z"
        fill="#C89535"
        fillOpacity="0.32"
        stroke="#B87D14"
        strokeOpacity="0.85"
        strokeWidth="1.5"
      />
      <path
        d="M60 108C55 92 48 85 32 80C48 75 55 68 60 52C65 68 72 75 88 80C72 85 65 92 60 108Z"
        fill="#C27D78"
        fillOpacity="0.3"
        stroke="#A84A44"
        strokeOpacity="0.82"
        strokeWidth="1.5"
      />
      <circle cx="60" cy="60" r="4" fill="#B85A14" fillOpacity="0.9" />
    </svg>
  );
}

export function EmotionalMessageBanner({ variant }: EmotionalMessageBannerProps) {
  const { language, t } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const isHi = language === 'hi';
  const copy = BANNER_CONTENT[variant];

  return (
    <section
      aria-label={t(copy.title)}
      className="bg-[#FCF7ED] py-4 sm:py-5"
    >
      <Container>
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="festival-offer-glow festival-offer-shimmer relative w-full max-w-full overflow-hidden rounded-[22px] border border-[#C89535]/60 bg-gradient-to-br from-[#FBF0E6] via-[#FFFDF8] to-[#F4E4CE] p-1.5 shadow-[0_16px_38px_-20px_rgba(35,25,54,0.3)]"
        >
          {/* Inner Antique Gold Hairline Frame */}
          <div className="relative z-10 overflow-hidden rounded-[17px] border border-[#8F7448] bg-gradient-to-r from-[#FCF2EA]/80 via-[#FFFDF9]/90 to-[#F8EBD9]/80 px-6 py-6 sm:px-10 sm:py-7 md:min-h-[132px] flex flex-col items-center justify-center text-center">
            {/* Left & Right Symmetrical Rotating Rangoli / Mandala Accents */}
            <m.div
              aria-hidden="true"
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -left-2 sm:left-3 top-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 opacity-95 drop-shadow-[0_2px_8px_rgba(184,125,20,0.28)]"
            >
              <RangoliAccent className="w-full h-full" />
            </m.div>

            <m.div
              aria-hidden="true"
              animate={prefersReduced ? undefined : { rotate: -360 }}
              transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -right-2 sm:right-3 top-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 opacity-95 drop-shadow-[0_2px_8px_rgba(184,125,20,0.28)]"
            >
              <RangoliAccent className="w-full h-full" />
            </m.div>

            {/* Top Decorative Gold Divider with Soft Blinking Gem */}
            <div
              aria-hidden="true"
              className="relative z-10 mb-2.5 flex items-center justify-center gap-2.5"
            >
              <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#C89535]/75" />
              <span className="festival-offer-dot h-2 w-2 rounded-full bg-[#9E4B0F]" />
              <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#C89535]/75" />
            </div>

            <p
              className={`emotional-headline-blink relative z-10 w-fit max-w-3xl title-royal-gradient leading-[1.32] tracking-[-0.015em] pb-1 px-1 ${
                isHi
                  ? 'font-hindi text-[20px] sm:text-[24px] md:text-[27px] font-bold'
                  : 'font-editorial italic text-[21px] sm:text-[25px] md:text-[29px] font-bold'
              }`}
            >
              {t(copy.title)}
            </p>
            <p
              className={`relative z-10 mt-2 max-w-2xl text-[#504257] leading-[1.5] ${
                isHi
                  ? 'font-hindi text-[13px] sm:text-[15px] font-medium'
                  : 'text-[13px] sm:text-[15px] font-medium tracking-[0.005em]'
              }`}
            >
              {t(copy.subtitle)}
            </p>

            {/* Subtle Bottom Gold Flourish */}
            <div
              aria-hidden="true"
              className="relative z-10 mt-3 h-px w-24 bg-gradient-to-r from-transparent via-[#C89535]/70 to-transparent"
            />
          </div>
        </m.div>
      </Container>
    </section>
  );
}
