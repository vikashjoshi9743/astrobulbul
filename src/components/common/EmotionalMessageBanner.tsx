import { motion } from 'framer-motion';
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
      <circle cx="60" cy="60" r="52" stroke="#C89535" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="60" cy="60" r="36" stroke="#C27D78" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="14" stroke="#C89535" strokeOpacity="0.45" strokeWidth="1.2" />
      <path
        d="M60 12C65 28 72 35 88 40C72 45 65 52 60 68C55 52 48 45 32 40C48 35 55 28 60 12Z"
        fill="#C89535"
        fillOpacity="0.14"
        stroke="#C89535"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      <path
        d="M60 108C55 92 48 85 32 80C48 75 55 68 60 52C65 68 72 75 88 80C72 85 65 92 60 108Z"
        fill="#C27D78"
        fillOpacity="0.14"
        stroke="#C27D78"
        strokeOpacity="0.38"
        strokeWidth="1"
      />
      <circle cx="60" cy="60" r="3.5" fill="#C89535" fillOpacity="0.55" />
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
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-full overflow-hidden rounded-[20px] border border-[#C89535]/30 bg-gradient-to-r from-[#FBF0EC] via-[#FCF7ED] to-[#F8EBD9] px-6 py-5 md:min-h-[116px] flex flex-col items-center justify-center text-center shadow-[0_12px_30px_-20px_rgba(154,110,28,0.35)]"
        >
          {/* Left & Right Symmetrical Rangoli / Mandala Accents */}
          <motion.div
            aria-hidden="true"
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute -left-8 sm:-left-4 top-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 opacity-80"
          >
            <RangoliAccent className="w-full h-full" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute -right-8 sm:-right-4 top-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 opacity-80"
          >
            <RangoliAccent className="w-full h-full" />
          </motion.div>

          <p
            className={`relative z-10 max-w-3xl text-[#231936] leading-[1.28] tracking-[-0.015em] ${
              isHi
                ? 'font-hindi text-[20px] sm:text-[24px] md:text-[26px] font-semibold'
                : 'font-editorial italic text-[21px] sm:text-[25px] md:text-[28px] font-semibold'
            }`}
          >
            {t(copy.title)}
          </p>
          <p
            className={`relative z-10 mt-1.5 max-w-2xl text-[#5D4E57] leading-[1.45] ${
              isHi
                ? 'font-hindi text-[13px] sm:text-[15px] font-normal'
                : 'text-[13px] sm:text-[15px] font-normal tracking-[0.005em]'
            }`}
          >
            {t(copy.subtitle)}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
