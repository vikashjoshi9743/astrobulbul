import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ROUTES } from '@/src/lib/routes';

export const CONSENT_STORAGE_KEY = 'astro_aaradhya_consent_v1';

type ConsentChoice = 'accepted' | 'rejected';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function readStoredConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === 'accepted' || raw === 'rejected') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

function persistAndApplyConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage unavailable (private browsing / restricted context); still apply in memory.
  }

  try {
    window.gtag?.('consent', 'update', {
      analytics_storage: choice === 'accepted' ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  } catch {
    // Analytics script blocked or unavailable.
  }
}

interface ConsentBannerProps {
  onDecision?: (choice: ConsentChoice) => void;
}

export function ConsentBanner({ onDecision }: ConsentBannerProps) {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const [choice, setChoice] = useState<ConsentChoice | null>(() => {
    if (typeof window === 'undefined') return null;
    return readStoredConsent();
  });

  if (choice !== null) {
    return null;
  }

  const handleDecision = (decision: ConsentChoice) => {
    persistAndApplyConsent(decision);
    setChoice(decision);
    onDecision?.(decision);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-banner-title"
      className="relative z-20 w-full border-b border-[#8F7448] bg-[#FFFDF9] px-3 py-2.5 text-[#241937] md:fixed md:bottom-[calc(1rem+env(safe-area-inset-bottom))] md:left-1/2 md:-translate-x-1/2 md:w-[calc(100%-2rem)] md:max-w-4xl md:z-50 md:rounded-2xl md:border md:p-4 md:elevation-e3"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex mt-0.5 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5ECDA] text-[#7B5613]"
          >
            <ShieldCheck className="w-5 h-5" />
          </span>
          <div className="min-w-0 space-y-0.5 sm:space-y-1">
            <h2
              id="consent-banner-title"
              className={`flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#241937] leading-[1.2] ${
                isHi ? 'font-hindi' : ''
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#7B5613] shrink-0 sm:hidden" aria-hidden="true" />
              <span>{isHi ? 'कुकी और गोपनीयता विकल्प' : 'Cookie & Privacy Preferences'}</span>
            </h2>
            <p
              className={`text-xs sm:text-sm text-[#433A4B] leading-[1.4] sm:leading-[1.5] ${
                isHi ? 'font-hindi' : ''
              }`}
            >
              {isHi
                ? 'केवल वैकल्पिक एनालिटिक्स कुकीज़। सहमति से पहले कोई गैर-ज़रूरी कुकी नहीं।'
                : 'Optional analytics cookies only. No non-essential cookies before consent.'}{' '}
              <Link
                to={ROUTES.privacyPolicy}
                className="font-semibold text-[#7B5613] underline underline-offset-2 hover:text-[#241937]"
              >
                {isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}
              </Link>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleDecision('rejected')}
            className={`inline-flex items-center justify-center min-h-[44px] sm:min-w-[168px] px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#8F7448] bg-[#FCF7ED] text-[#241937] hover:bg-[#F5ECDA] text-xs sm:text-sm font-semibold leading-tight text-center transition-colors cursor-pointer sm:whitespace-nowrap ${
              isHi ? 'font-hindi' : ''
            }`}
          >
            {isHi ? 'अनावश्यक अस्वीकार करें' : 'Reject non-essential'}
          </button>
          <button
            type="button"
            onClick={() => handleDecision('accepted')}
            className={`inline-flex items-center justify-center min-h-[44px] sm:min-w-[168px] px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#241937] bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-xs sm:text-sm font-semibold leading-tight text-center transition-colors cursor-pointer sm:whitespace-nowrap ${
              isHi ? 'font-hindi' : ''
            }`}
          >
            {isHi ? 'सभी स्वीकार करें' : 'Accept all'}
          </button>
        </div>
      </div>
    </div>
  );
}
