import { useEffect, useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  getDailyCutoffCountdown,
  triggerFirstIntroModal,
  type DailyCutoffCountdown,
} from '@/src/lib/dailyWindow';

export function AnnouncementStrip() {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const [countdown, setCountdown] = useState<DailyCutoffCountdown>(() =>
    getDailyCutoffCountdown()
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getDailyCutoffCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      role="region"
      aria-label={
        isHi
          ? 'आज की फ़्री परिचय विंडो'
          : 'Today’s free first intro window'
      }
      className="relative z-30 w-full bg-[#241937] text-[#FCF7ED] border-b border-[#C89535]/40 min-h-[42px] px-3 py-1.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs"
    >
      <div className="inline-flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#E6C272] shrink-0" aria-hidden="true" />
        <span className={`font-medium text-[#FCF7ED] ${isHi ? 'font-hindi' : ''}`}>
          {isHi
            ? 'आज का फ़्री 10-मिनट पहला परिचय कॉल (केवल महिलाएँ)'
            : 'Free 10-Min First Clarity Intro · Women Only'}
        </span>
      </div>

      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#352650] border border-[#E6C272]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#E6C272] tabular-nums whitespace-nowrap">
        <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span>
          {isHi
            ? `समय शेष ${countdown.hours}:${countdown.minutes}:${countdown.seconds} IST`
            : `${countdown.isTomorrowWindow ? 'Next batch' : 'Closes in'} ${countdown.hours}:${countdown.minutes}:${countdown.seconds} IST`}
        </span>
      </span>

      <button
        type="button"
        onClick={triggerFirstIntroModal}
        className={`inline-flex items-center gap-1 min-h-[28px] px-3.5 py-0.5 rounded-full bg-[#E6C272] text-[#241937] hover:bg-[#F3D895] text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
          isHi ? 'font-hindi' : ''
        }`}
      >
        <span>{isHi ? 'अभी बुक करें' : 'Claim Free Intro'}</span>
        <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
      </button>

      <span className="hidden lg:inline text-[11px] text-[#FCF7ED]/75 tracking-[0.02em] whitespace-nowrap">
        · 100% Private Woman-to-Woman Guidance · Love, Marriage &amp; Relationship Clarity · Worldwide Online
      </span>
    </div>
  );
}
