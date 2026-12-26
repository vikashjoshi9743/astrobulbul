import { useMemo, useState } from 'react';
import { MessageCircle, Pause, Play, Sparkles } from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { MAIN_SERVICE_CATEGORIES } from '@/src/data/serviceCategoriesData';
import { getSubServiceIcon } from '@/src/lib/serviceIcons';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';
import type { LocalizedText } from '@/src/types/i18n';

interface TopProblemItem {
  id: string;
  title: LocalizedText;
  photo: string;
  photoAlt: LocalizedText;
}

const TOP_PROBLEM_IDS: readonly string[] = [
  'love-marriage',
  'breakup-separation',
  'marriage-delay',
  'ex-partner-reading',
  'one-sided-love',
  'kundli-matching',
  'long-distance-relationship',
  'husband-wife-problems',
  'foreign-career-opportunities',
  'future-life-partner',
  'career-prediction',
  'tarot-card-reading',
];

export function QuickProblemsMarquee() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const items = useMemo<TopProblemItem[]>(() => {
    const byId = new Map<string, TopProblemItem>();
    for (const category of MAIN_SERVICE_CATEGORIES) {
      for (const service of category.services) {
        if (!byId.has(service.id)) {
          byId.set(service.id, {
            id: service.id,
            title: service.title,
            photo: service.photo,
            photoAlt: service.title,
          });
        }
      }
    }
    return TOP_PROBLEM_IDS.map((id) => byId.get(id)).filter(
      (item): item is TopProblemItem => Boolean(item)
    );
  }, []);

  const isPaused = userPaused || hoverPaused;

  const renderCard = (item: TopProblemItem, keyPrefix: string, ariaHidden = false) => {
    const label = t(item.title);
    const ItemIcon = getSubServiceIcon(item.id);
    const waUrl = buildWhatsAppUrl(
      isHi
        ? `नमस्ते आराध्या जी, मुझे "${item.title.hi}" के बारे में निजी मार्गदर्शन चाहिए।`
        : `Namaste Aaradhya Ji, I would like private guidance about "${item.title.en}".`
    );

    return (
      <a
        key={`${keyPrefix}-${item.id}`}
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={ariaHidden ? -1 : undefined}
        aria-hidden={ariaHidden || undefined}
        className="group flex items-center gap-3 w-[224px] sm:w-[248px] shrink-0 rounded-2xl border border-[#8F7448] bg-[#FFFDF9] p-2 elevation-e1 hover:border-[#7B5613] hover:-translate-y-0.5 transition-all duration-200"
      >
        <div className="relative shrink-0">
          <img
            src={item.photo}
            alt={ariaHidden ? '' : t(item.photoAlt)}
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover bg-[#F5ECDA]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-1 -right-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FCF7ED] border border-[#4B2E8A]/25 text-[#4B2E8A]"
          >
            <ItemIcon className="w-3.5 h-3.5" />
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-semibold text-[#241937] leading-[1.5] line-clamp-2 group-hover:text-[#7B5613] transition-colors ${
              isHi ? 'font-hindi' : ''
            }`}
          >
            {label}
          </p>
          <span
            className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#1B6B46] ${
              isHi ? 'font-hindi' : ''
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isHi ? 'WhatsApp करें' : 'Ask on WhatsApp'}</span>
          </span>
        </div>
      </a>
    );
  };

  return (
    <section
      id="quick-problems"
      aria-labelledby="quick-problems-heading"
      className="relative w-full overflow-hidden bg-[#F7EFE1] border-b border-[#C89535]/25 py-4 sm:py-6"
    >
      <Container className="mb-3 flex items-center justify-between gap-3">
        <p
          id="quick-problems-heading"
          className={`inline-flex items-center gap-2 text-xs font-semibold text-[#7B5613] ${
            isHi ? 'font-hindi' : 'uppercase tracking-[0.08em]'
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#9E4B0F] shrink-0" aria-hidden="true" />
          <span>
            {isHi
              ? 'अपनी समस्या चुनें · सीधे WhatsApp पर बात करें'
              : 'Tap Your Concern · Direct WhatsApp Guidance'}
          </span>
        </p>

        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-pressed={userPaused}
          aria-label={
            userPaused
              ? isHi
                ? 'स्लाइडर चलाएँ'
                : 'Play scrolling concerns'
              : isHi
                ? 'स्लाइडर रोकें'
                : 'Pause scrolling concerns'
          }
          className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#8F7448] bg-[#FFFDF9] text-[#241937] hover:border-[#7B5613] transition-colors shrink-0 cursor-pointer"
        >
          {userPaused ? (
            <Play className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Pause className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </Container>

      <div
        className="relative w-full overflow-x-auto sm:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocusCapture={() => setHoverPaused(true)}
        onBlurCapture={() => setHoverPaused(false)}
        onTouchStart={() => setHoverPaused(true)}
        onTouchEnd={() => setHoverPaused(false)}
        onTouchCancel={() => setHoverPaused(false)}
      >
        {/* Soft edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F7EFE1] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F7EFE1] to-transparent"
        />

        <div
          className="marquee-track flex items-stretch gap-3 pr-3 sm:gap-4 sm:pr-4"
          data-paused={isPaused ? 'true' : 'false'}
        >
          {items.map((item) => renderCard(item, 'primary', false))}
          {items.map((item) => renderCard(item, 'loop', true))}
        </div>
      </div>
    </section>
  );
}
