import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  CHANDRA_MOODS,
  type ChandraCardItem,
  type ChandraMoodId,
} from '@/src/data/chandraSandeshData';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

const STORAGE_KEY = 'divine_universe_daily_card_v2';

const FOLLOW_UP_CHIPS = [
  {
    id: 'timeline',
    en: 'When will things improve?',
    hi: 'मेरा समय कब बेहतर होगा?',
  },
  {
    id: 'next-step',
    en: 'What should I do next?',
    hi: 'मुझे आगे क्या कदम उठाना चाहिए?',
  },
  {
    id: 'partner-family',
    en: 'Check partner / family harmony',
    hi: 'साथी / परिवार से तालमेल जाँचें',
  },
] as const;

interface SavedDraw {
  dateKey: string;
  moodId: ChandraMoodId;
  cardIndex: number;
}

function getTodayKey(): string {
  return new Date().toISOString().split('T')[0];
}

export function ChandraSandeshSection() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  const [moodId, setMoodId] = useState<ChandraMoodId>('love');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [followUpId, setFollowUpId] = useState<string>(FOLLOW_UP_CHIPS[0].id);
  const [isSavedToday, setIsSavedToday] = useState(false);

  // Restore today's gentle draw if visitor returns on the same day
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedDraw;
      if (
        parsed.dateKey === getTodayKey() &&
        CHANDRA_MOODS.some((m) => m.id === parsed.moodId) &&
        parsed.cardIndex >= 0 &&
        parsed.cardIndex <= 2
      ) {
        setMoodId(parsed.moodId);
        setSelectedIdx(parsed.cardIndex);
        setIsSavedToday(true);
      }
    } catch {
      // Ignore storage access errors gracefully
    }
  }, []);

  const currentMood = CHANDRA_MOODS.find((m) => m.id === moodId) ?? CHANDRA_MOODS[0];
  const drawnCard: ChandraCardItem | null =
    selectedIdx !== null ? currentMood.cards[selectedIdx] : null;
  const selectedFollowUp =
    FOLLOW_UP_CHIPS.find((c) => c.id === followUpId) ?? FOLLOW_UP_CHIPS[0];

  const handleMoodChange = (nextMood: ChandraMoodId) => {
    setMoodId(nextMood);
    setSelectedIdx(null);
    setIsSavedToday(false);
  };

  const handleDrawCard = (idx: number) => {
    setSelectedIdx(idx);
    setIsSavedToday(true);
    try {
      const payload: SavedDraw = {
        dateKey: getTodayKey(),
        moodId,
        cardIndex: idx,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  };

  const handleReset = () => {
    setSelectedIdx(null);
    setIsSavedToday(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const waHref = drawnCard
    ? isHi
      ? buildWhatsAppUrl(
          `नमस्ते बुलबुल जोशी जी, मैंने "${t(currentMood.label)}" के लिए आज का फ़्री मार्गदर्शन कार्ड "${t(drawnCard.title)}" निकाला। मेरा सवाल है: ${selectedFollowUp.hi}`
        )
      : buildWhatsAppUrl(
          `Namaste Bulbul Joshi Ji, I pulled today's Free Guidance Card "${drawnCard.title.en}" under "${currentMood.label.en}". My question: ${selectedFollowUp.en}`
        )
    : buildWhatsAppUrl(
        isHi
          ? `नमस्ते बुलबुल जोशी जी, मुझे "${t(currentMood.label)}" पर व्यक्तिगत मार्गदर्शन चाहिए।`
          : `Namaste Bulbul Joshi Ji, I would love personal guidance regarding "${currentMood.label.en}".`
      );

  return (
    <section
      id="daily-guidance-card"
      aria-labelledby="daily-guidance-heading"
      className="py-9 sm:py-12 lg:py-20 bg-[#F7EFE1] border-b border-[#C89535]/25"
    >
      <Container className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div id="daily-guidance-heading">
            <SectionHeading
              sanskritLabel={isHi ? 'बिल्कुल मुफ़्त · बिना लॉगिन' : undefined}
              kicker={
                isHi
                  ? 'दैनिक फ़्री मार्गदर्शन · भारत व विदेश'
                  : '100% FREE · NO LOGIN OR EMAIL NEEDED'
              }
              title={
                isHi
                  ? 'आज का फ़्री मार्गदर्शन कार्ड'
                  : 'Today’s Free Guidance Card'
              }
              subtitle={
                isHi
                  ? 'कोई लॉगिन या ईमेल नहीं—अपनी समस्या का विषय चुनें, 3 में से कोई 1 कार्ड खोलें और तुरंत आज का संदेश व अगला कदम जानें।'
                  : 'Pick your topic below and tap one card to read today’s calming message—plus your next step to ask Bulbul Joshi directly.'
              }
            />
          </div>

          <p
            className={`inline-flex items-center gap-2 text-xs font-medium text-[#1B6B46] shrink-0 ${
              isHi ? 'font-hindi' : ''
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isHi
                ? 'प्रतिदिन नया संदेश · पूरी तरह निजी'
                : 'Private on your device · Zero spam'}
            </span>
          </p>
        </div>

        {/* Step 1: 1-Tap Mood Selector */}
        <div className="space-y-3">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.1em] text-[#9A6E1C] ${
              isHi ? 'font-hindi normal-case tracking-normal text-sm' : ''
            }`}
          >
            {isHi ? 'चरण 1: आज आपका मन किस बात पर जवाब चाहता है?' : 'Step 1 · Choose your topic'}
          </p>
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label={isHi ? 'विषय चुनें' : 'Choose your topic'}
          >
            {CHANDRA_MOODS.map((mood) => {
              const active = mood.id === moodId;
              return (
                <button
                  key={mood.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleMoodChange(mood.id)}
                  className={`min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#241937] text-[#FCF7ED] shadow-sm'
                      : 'bg-[#FFFDF9] text-[#352C40] border border-[#C89535]/35 hover:border-[#9A6E1C]'
                  } ${isHi ? 'font-hindi' : ''}`}
                >
                  {t(mood.label)}
                </button>
              );
            })}
          </div>
          <p className={`text-xs text-[#6E6178] ${isHi ? 'font-hindi' : ''}`}>
            {t(currentMood.shortHint)}
          </p>
        </div>

        {/* Step 2: 3 Interactive Cards OR Revealed Message + Actionable Next Steps */}
        {!drawnCard ? (
          <div className="space-y-4">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.1em] text-[#9A6E1C] ${
                isHi ? 'font-hindi normal-case tracking-normal text-sm' : ''
              }`}
            >
              {isHi
                ? 'चरण 2: किसी भी 1 कार्ड पर टैप करें और अपना संदेश पढ़ें'
                : 'Step 2 · Tap any card below to reveal your message'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
              {currentMood.cards.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleDrawCard(idx)}
                  aria-label={
                    isHi
                      ? `मार्गदर्शन कार्ड ${idx + 1} खोलें`
                      : `Open guidance card ${idx + 1}`
                  }
                  className="group relative rounded-3xl bg-[#241937] border border-[#C89535]/55 px-6 py-10 sm:py-12 text-center shadow-[0_18px_40px_-24px_rgba(35,25,54,0.45)] hover:-translate-y-1.5 hover:border-[#E6C272] transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-4 min-h-[235px]"
                >
                  <span
                    aria-hidden="true"
                    className="w-14 h-14 rounded-full border border-[#E6C272]/60 bg-[#352650] flex items-center justify-center text-2xl text-[#E6C272] group-hover:scale-110 transition-transform"
                  >
                    {idx === 0 ? '☽' : idx === 1 ? '✧' : '❀'}
                  </span>
                  <div className="space-y-1.5">
                    <p
                      className={`text-xs uppercase tracking-[0.14em] text-[#E6C272] ${
                        isHi ? 'font-hindi normal-case tracking-normal' : ''
                      }`}
                    >
                      {isHi ? `कार्ड 0${idx + 1}` : `Card 0${idx + 1}`}
                    </p>
                    <p
                      className={`text-lg font-semibold text-[#FCF7ED] ${
                        isHi ? 'font-hindi' : 'font-editorial'
                      }`}
                    >
                      {isHi ? 'संदेश खोलने के लिए टैप करें' : 'Tap to Open Card'}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6C272]/15 border border-[#E6C272]/35 px-3.5 py-1 text-[11px] font-medium text-[#E6C272] group-hover:bg-[#E6C272] group-hover:text-[#241937] transition-colors">
                    <span>{isHi ? 'आज का संकेत देखें' : 'Reveal Message'}</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-[#C89535]/50 bg-[#FFFDF9] p-6 sm:p-8 lg:p-10 shadow-[0_22px_50px_-28px_rgba(35,25,54,0.28)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              {/* Revealed Card Visual */}
              <div className="lg:col-span-4 rounded-2xl bg-[#241937] border border-[#C89535]/55 px-6 py-9 text-center flex flex-col items-center justify-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="w-16 h-16 rounded-full border border-[#E6C272]/65 bg-[#352650] flex items-center justify-center text-3xl text-[#E6C272]"
                >
                  {drawnCard.symbol}
                </span>
                {isHi && (
                  <p className="font-sanskrit text-sm text-[#E6C272]">{drawnCard.sanskrit}</p>
                )}
                <p
                  className={`text-2xl font-semibold text-[#FCF7ED] leading-snug ${
                    isHi ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {t(drawnCard.title)}
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#FCF7ED]/75">
                  {t(currentMood.label)}
                  {isSavedToday ? (isHi ? ' · आज का कार्ड' : ' · Today’s Card') : ''}
                </p>
              </div>

              {/* Message + Interactive Follow-Up Step + Clear CTAs */}
              <div className="lg:col-span-8 space-y-5">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#9A6E1C]">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isHi ? 'आपका आज का मार्गदर्शन संदेश' : 'Your Guidance Message Today'}</span>
                  </p>
                  <p
                    className={`text-base sm:text-lg text-[#231936] leading-[1.72] font-medium ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    “{t(drawnCard.message)}”
                  </p>
                </div>

                {/* Simple Action Reflection */}
                <div className="rounded-2xl border border-[#C89535]/28 bg-[#F7EFE1] px-4 py-3.5 text-xs sm:text-sm text-[#352C40]">
                  <strong className="text-[#9A6E1C] font-semibold">
                    {isHi ? 'आज क्या करें: ' : 'Try this today: '}
                  </strong>
                  <span className={isHi ? 'font-hindi' : ''}>{t(drawnCard.reflection)}</span>
                </div>

                {/* Step 3: Interactive Next-Question Selector */}
                <div className="space-y-2.5 pt-1">
                  <p
                    className={`text-xs font-semibold text-[#231936] ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    {isHi
                      ? 'चरण 3: अब बुलबुल जोशी जी से अपना अगला सवाल चुनें'
                      : 'Step 3 · Choose what you want to ask Bulbul Joshi next'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {FOLLOW_UP_CHIPS.map((chip) => {
                      const active = chip.id === followUpId;
                      return (
                        <button
                          key={chip.id}
                          type="button"
                          onClick={() => setFollowUpId(chip.id)}
                          aria-pressed={active}
                          className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#241937] text-[#FCF7ED]'
                              : 'bg-[#FCF7ED] text-[#352C40] border border-[#C89535]/35 hover:border-[#9A6E1C]'
                          } ${isHi ? 'font-hindi' : ''}`}
                        >
                          {t(chip)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clear Next Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {isHi ? 'यह सवाल WhatsApp पर भेजें' : 'Send This Question on WhatsApp'}
                    </span>
                  </a>

                  <Link
                    to={ROUTES.booking}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 py-2.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#35254F] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isHi ? 'फ़्री 10-मिनट परिचय बुक करें' : 'Book Free 10-Min Intro'}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 rounded-full border border-[#C89535]/50 bg-[#FCF7ED] text-[#241937] hover:bg-[#F5EAD5] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isHi ? 'दूसरा कार्ड' : 'Pick Another Card'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
