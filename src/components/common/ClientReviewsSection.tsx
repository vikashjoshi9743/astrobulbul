import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Globe2,
  HeartHandshake,
  Info,
  Lock,
  MessageCircle,
  MessageSquarePlus,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Trash2,
} from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  TOTAL_GLOBAL_CITIES,
  TOTAL_GLOBAL_COUNTRIES,
} from '@/src/data/globalLocationsData';
import type { ClientReviewItem, ReviewLanguage } from '@/src/data/reviewsSeedData';
import {
  loadReviews,
  removeLocalReview,
  submitReview,
} from '@/src/lib/reviewsRepository';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

interface ClientReviewsSectionProps {
  limit?: number;
  background?: 'cream' | 'parchment';
  id?: string;
  showReviewBoard?: boolean;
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
      en: 'Every conversation happens directly with Astro Aaradhya—never handed to male staff, strangers, or promotional call centers.',
      hi: 'हर परामर्श सीधे एस्ट्रो आराध्या से होता है—किसी पुरुष स्टाफ या कॉल-सेंटर से कभी बात नहीं कराई जाती।',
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

const LANGUAGE_LABELS: Record<ReviewLanguage, string> = {
  en: 'English',
  hi: 'हिन्दी',
  pa: 'ਪੰਜਾਬੀ',
};

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating
              ? 'fill-[#C89535] text-[#C89535]'
              : 'fill-transparent text-[#C89535]/35'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ClientReviewsSection({
  limit,
  background = 'parchment',
  id = 'client-reviews',
  showReviewBoard = true,
}: ClientReviewsSectionProps) {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  const [reviews, setReviews] = useState<ClientReviewItem[]>(() => loadReviews());
  const [filterLang, setFilterLang] = useState<'all' | ReviewLanguage>('all');
  const [showForm, setShowForm] = useState(false);

  // Interactive 1★–5★ submission form state
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [reviewLang, setReviewLang] = useState<ReviewLanguage>(
    language === 'hi' ? 'hi' : 'en'
  );
  const [topic, setTopic] = useState('');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [savedBanner, setSavedBanner] = useState(false);

  const feedbackWaUrl = buildWhatsAppUrl(
    isHi
      ? 'नमस्ते आराध्या जी, मैं अपने परामर्श का अनुभव साझा करना चाहती हूँ।'
      : 'Namaste Aaradhya Ji, I would like to share my honest consultation feedback.'
  );

  const counts = useMemo(() => {
    const out = { all: reviews.length, en: 0, hi: 0, pa: 0 };
    for (const r of reviews) {
      out[r.language] = (out[r.language] ?? 0) + 1;
    }
    return out;
  }, [reviews]);

  const { ratedCount, avgRating } = useMemo(() => {
    const rated = reviews.filter((r): r is ClientReviewItem & { rating: number } => typeof r.rating === 'number');
    if (rated.length === 0) return { ratedCount: 0, avgRating: '0.0' };
    const sum = rated.reduce((acc, r) => acc + r.rating, 0);
    return { ratedCount: rated.length, avgRating: (sum / rated.length).toFixed(1) };
  }, [reviews]);

  const hasSampleReviews = useMemo(() => reviews.some((r) => Boolean(r.isSample)), [reviews]);

  const filteredReviews = useMemo(() => {
    const base =
      filterLang === 'all'
        ? reviews
        : reviews.filter((r) => r.language === filterLang);
    return limit ? base.slice(0, limit) : base;
  }, [reviews, filterLang, limit]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setFormError(
        isHi
          ? 'कृपया अपना नाम या इनिशियल लिखें (कम से कम 2 अक्षर)।'
          : 'Please enter your name or initials (at least 2 characters).'
      );
      return;
    }
    if (city.trim().length < 2 || country.trim().length < 2) {
      setFormError(
        isHi
          ? 'कृपया अपना शहर और देश लिखें।'
          : 'Please enter both your city and country.'
      );
      return;
    }
    if (comment.trim().length < 10) {
      setFormError(
        isHi
          ? 'कृपया कम से कम 10 अक्षरों में अपनी समीक्षा लिखें।'
          : 'Please write a short comment (at least 10 characters).'
      );
      return;
    }
    if (rating < 1 || rating > 5) {
      setFormError(
        isHi
          ? 'कृपया 1 से 5 स्टार के बीच रेटिंग चुनें।'
          : 'Please select a star rating from 1 to 5.'
      );
      return;
    }

    const created = submitReview({
      name,
      city,
      country,
      language: reviewLang,
      rating,
      topic,
      comment,
    });

    setReviews((prev) => [created, ...prev]);
    setFilterLang('all');
    setName('');
    setCity('');
    setCountry('');
    setTopic('');
    setComment('');
    setRating(5);
    setHoverRating(0);
    setFormError(null);
    setSavedBanner(true);
    setShowForm(false);
  };

  const handleDeleteLocal = (reviewId: string) => {
    setReviews(removeLocalReview(reviewId));
  };

  const displayedStarValue = hoverRating || rating;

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
                isHi ? 'हमारी परामर्श प्रतिबद्धता' : 'WHY WOMEN CHOOSE ASTRO AARADHYA'
              }
              title={
                isHi
                  ? 'हर महिला के लिए शांत, सच्चा और सुरक्षित मार्गदर्शन'
                  : 'Honest Guidance Built on Privacy, Respect & Calm Clarity'
              }
              subtitle={
                showReviewBoard
                  ? isHi
                    ? 'यहाँ जानिए कि भारत और विदेश की महिलाओं के वास्तविक WhatsApp परामर्श अनुभव—और नीचे अपना 1 से 5 स्टार अनुभव भी साझा करें।'
                    : 'Real client feedback shared privately on WhatsApp from India, Canada, Australia & UK—plus share your own experience below.'
                  : isHi
                    ? 'भारत और विदेश की हर महिला को हर परामर्श में शांत, गोपनीय और भय-मुक्त मार्गदर्शन मिलता है।'
                    : 'What every woman can genuinely expect in a private session—warm listening, honest chart reading, and complete privacy.'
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

        {/* 6 Core Trust Highlights */}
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

        {/* Global Multilingual Reviews & 1–5 Star Rating Board */}
        {showReviewBoard && (
        <div
          id={`${id}-board`}
          className="mt-12 sm:mt-14 pt-10 border-t border-[#C89535]/30 space-y-6"
        >
          {/* Show Preview Mode Notice only if any sample entries remain */}
          {hasSampleReviews && (
            <div className="rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-[13px] text-[#433A4B]">
              <Info className="w-4 h-4 text-[#9A6E1C] shrink-0 mt-0.5" aria-hidden="true" />
              <p className={isHi ? 'font-hindi leading-[1.6]' : 'leading-[1.55]'}>
                {isHi
                  ? 'पूर्वावलोकन मोड: लेआउट परीक्षण के लिए नीचे नमूना (Sample Preview) समीक्षाएँ दिखाई गई हैं।'
                  : 'Preview Mode: Sample reviews are shown below for layout testing.'}
              </p>
            </div>
          )}

          {/* Summary Bar + Filter Tabs + Write Review Button */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="editorial-card rounded-2xl px-4 py-3 flex items-center gap-3 bg-[#FFFDF9]">
                {ratedCount > 0 ? (
                  <>
                    <span className="font-editorial text-2xl sm:text-3xl font-bold text-[#231936] tabular-nums leading-none">
                      {avgRating}
                    </span>
                    <div className="space-y-0.5">
                      <StarDisplay rating={Math.round(Number(avgRating))} />
                      <p className="text-[11px] text-[#6E6178]">
                        {isHi
                          ? `${reviews.length} ग्राहक समीक्षाएँ (${ratedCount} स्टार रेटेड)`
                          : `${reviews.length} reviews (${ratedCount} star-rated)`}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="font-editorial text-2xl sm:text-3xl font-bold text-[#231936] tabular-nums leading-none">
                      {reviews.length}
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold text-[#1B6B46] inline-flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{isHi ? 'WhatsApp अनुभव' : 'WhatsApp Reviews'}</span>
                      </p>
                      <p className="text-[11px] text-[#6E6178]">
                        {isHi ? 'वास्तविक ग्राहक फ़ीडबैक' : 'Real client feedback'}
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div
                role="tablist"
                aria-label={isHi ? 'भाषा के अनुसार फ़िल्टर करें' : 'Filter reviews by language'}
                className="flex flex-wrap gap-2"
              >
                {(['all', 'en', 'hi', 'pa'] as const).map((langKey) => {
                  const active = filterLang === langKey;
                  const label =
                    langKey === 'all'
                      ? isHi
                        ? `सभी (${counts.all})`
                        : `All (${counts.all})`
                      : `${LANGUAGE_LABELS[langKey]} (${counts[langKey]})`;
                  return (
                    <button
                      key={langKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilterLang(langKey)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#241937] text-[#FCF7ED] border-[#241937]'
                          : 'bg-[#FFFDF9] text-[#231936] border-[#C89535]/40 hover:border-[#241937]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSavedBanner(false);
                setFormError(null);
                setShowForm((prev) => !prev);
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-sm font-semibold transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#E6C272] shrink-0" aria-hidden="true" />
              <span>
                {showForm
                  ? isHi
                    ? 'फ़ॉर्म बंद करें'
                    : 'Close Review Form'
                  : isHi
                    ? 'अपनी समीक्षा लिखें (1–5 ★)'
                    : 'Write a Review (1–5 ★)'}
              </span>
            </button>
          </div>

          {savedBanner && (
            <div
              role="status"
              className="rounded-xl border border-[#1B6B46]/35 bg-[#F3F8F5] px-4 py-3 text-xs sm:text-sm text-[#1B6B46] font-medium"
            >
              {isHi
                ? 'आपकी समीक्षा अभी इस ब्राउज़र पूर्वावलोकन में सहेजी गई है। सभी विज़िटर को दिखाने के लिए Firebase Firestore जोड़ें।'
                : 'Your review is saved in this browser preview only. Connect Firebase Firestore to publish reviews globally for all visitors.'}
            </div>
          )}

          {/* Interactive 1★–5★ Write a Review Form */}
          {showForm && (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="editorial-card rounded-2xl p-5 sm:p-7 bg-[#FFFDF9] border-[#C89535]/50 space-y-4"
            >
              <div className="space-y-1">
                <h3
                  className={`text-lg sm:text-xl font-semibold text-[#231936] ${
                    isHi ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {isHi
                    ? 'अपना अनुभव और स्टार रेटिंग साझा करें'
                    : 'Share Your Star Rating & Honest Comment'}
                </h3>
                <p className="text-xs text-[#6E6178]">
                  {isHi
                    ? 'आप 1 से 5 कोई भी स्टार चुन सकती हैं। यह पूर्वावलोकन अभी आपके ब्राउज़र में सहेजा जाएगा।'
                    : 'You can pick any rating from 1 to 5 stars. Until Firestore is connected, submissions save locally in this browser.'}
                </p>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#B85A14]/45 bg-[#F5ECDA] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#231936]"
                >
                  {formError}
                </div>
              )}

              {/* 1–5 Star Selector */}
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C]">
                  {isHi ? 'रेटिंग चुनें *' : 'Your Rating *'}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const active = starVal <= displayedStarValue;
                    return (
                      <button
                        key={starVal}
                        type="button"
                        aria-label={`${starVal} star${starVal > 1 ? 's' : ''}`}
                        aria-pressed={rating === starVal}
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(starVal)}
                        className="p-1.5 rounded-lg hover:bg-[#F5ECDA] transition-colors cursor-pointer"
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            active
                              ? 'fill-[#C89535] text-[#C89535]'
                              : 'fill-transparent text-[#C89535]/40'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-sm font-semibold text-[#231936] tabular-nums">
                    {displayedStarValue} / 5
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div>
                  <label
                    htmlFor={`${id}-name`}
                    className="block text-xs font-semibold text-[#9A6E1C] mb-1"
                  >
                    {isHi ? 'नाम / इनिशियल *' : 'Name / Initials *'}
                  </label>
                  <input
                    id={`${id}-name`}
                    type="text"
                    maxLength={60}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isHi ? 'जैसे: रिया S.' : 'e.g., Riya S.'}
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-city`}
                    className="block text-xs font-semibold text-[#9A6E1C] mb-1"
                  >
                    {isHi ? 'शहर *' : 'City *'}
                  </label>
                  <input
                    id={`${id}-city`}
                    type="text"
                    maxLength={60}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={isHi ? 'जैसे: मुंबई / London' : 'e.g., Toronto'}
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-country`}
                    className="block text-xs font-semibold text-[#9A6E1C] mb-1"
                  >
                    {isHi ? 'देश *' : 'Country *'}
                  </label>
                  <input
                    id={`${id}-country`}
                    type="text"
                    maxLength={60}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder={isHi ? 'जैसे: भारत / UK / Canada' : 'e.g., Canada'}
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-lang`}
                    className="block text-xs font-semibold text-[#9A6E1C] mb-1"
                  >
                    {isHi ? 'भाषा' : 'Language'}
                  </label>
                  <select
                    id={`${id}-lang`}
                    value={reviewLang}
                    onChange={(e) => setReviewLang(e.target.value as ReviewLanguage)}
                    className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                  >
                    <option value="en">English</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                    <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor={`${id}-topic`}
                  className="block text-xs font-semibold text-[#9A6E1C] mb-1"
                >
                  {isHi ? 'परामर्श विषय (वैकल्पिक)' : 'Topic (Optional)'}
                </label>
                <input
                  id={`${id}-topic`}
                  type="text"
                  maxLength={80}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder={
                    isHi
                      ? 'जैसे: प्रेम विवाह, करियर, कुंडली मिलान'
                      : 'e.g., Love Marriage, Career, Kundli Matching'
                  }
                  className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-3 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor={`${id}-comment`}
                    className="block text-xs font-semibold text-[#9A6E1C]"
                  >
                    {isHi ? 'आपकी टिप्पणी / अनुभव *' : 'Your Comment *'}
                  </label>
                  <span className="text-[11px] text-[#6E6178] tabular-nums">
                    {comment.length} / 600
                  </span>
                </div>
                <textarea
                  id={`${id}-comment`}
                  rows={3}
                  maxLength={600}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={
                    isHi
                      ? 'यहाँ अपना ईमानदार अनुभव लिखें (English, हिन्दी या ਪੰਜਾਬੀ में)...'
                      : 'Write your honest comment in English, Hindi, or Punjabi...'
                  }
                  className="w-full rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] p-3 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>
                    {isHi ? 'समीक्षा सबमिट करें (पूर्वावलोकन)' : 'Submit Review (Preview)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full border border-[#C89535]/40 text-[#231936] hover:bg-[#F5EAD5] text-sm font-medium transition-colors cursor-pointer"
                >
                  {isHi ? 'रद्द करें' : 'Cancel'}
                </button>
              </div>
            </form>
          )}

          {/* Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredReviews.map((item) => (
              <article
                key={item.id}
                data-review-lang={item.language}
                data-review-sample={item.isSample ? 'true' : 'false'}
                className="editorial-card rounded-2xl p-5 bg-[#FFFDF9] flex flex-col justify-between gap-4 hover:border-[#C89535]/70 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    {typeof item.rating === 'number' ? (
                      <StarDisplay rating={item.rating} />
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F8F5] border border-[#1B6B46]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#1B6B46]">
                        <MessageCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{isHi ? 'WhatsApp समीक्षा' : 'WhatsApp'}</span>
                      </span>
                    )}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="rounded-full bg-[#F5ECDA] border border-[#C89535]/30 px-2 py-0.5 text-[10px] font-semibold text-[#9A6E1C]">
                        {LANGUAGE_LABELS[item.language]}
                      </span>
                      {item.isSample ? (
                        <span className="rounded-full bg-[#EFE7F5] border border-[#5A4B75]/25 px-2 py-0.5 text-[10px] font-semibold text-[#473861]">
                          {isHi ? 'नमूना' : 'Sample'}
                        </span>
                      ) : item.isLocalDraft ? (
                        <span className="rounded-full bg-[#F3F8F5] border border-[#1B6B46]/30 px-2 py-0.5 text-[10px] font-semibold text-[#1B6B46]">
                          {isHi ? 'आपका ड्राफ़्ट' : 'Local Draft'}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {item.topic && (
                    <p className="text-xs font-semibold text-[#B85A14]">{item.topic}</p>
                  )}
                  <p className="text-sm text-[#352C40] leading-[1.68]">“{item.comment}”</p>
                </div>

                <div className="pt-3 border-t border-[#C89535]/20 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#231936] truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#6E6178] truncate">
                      {[item.city, item.country].filter(Boolean).join(', ')}
                      {item.createdAt ? ` · ${item.createdAt}` : ''}
                    </p>
                  </div>

                  {item.isLocalDraft && (
                    <button
                      type="button"
                      onClick={() => handleDeleteLocal(item.id)}
                      aria-label={isHi ? 'स्थानीय समीक्षा हटाएँ' : 'Remove local review'}
                      title={isHi ? 'हटाएँ' : 'Remove'}
                      className="p-2 rounded-lg text-[#6E6178] hover:text-[#B85A14] hover:bg-[#F5ECDA] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
        )}

        {/* Action Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={feedbackWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 max-w-full min-h-[44px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold text-center transition-colors whitespace-normal sm:whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isHi
                ? 'WhatsApp पर अनुभव साझा करें'
                : 'Share Your Experience on WhatsApp'}
            </span>
          </a>

          {limit && showReviewBoard && (
            <Link
              to={`${ROUTES.stories}#all-stories-reviews`}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>
                {isHi
                  ? `सभी ${reviews.length} समीक्षाएँ देखें`
                  : `View All ${reviews.length} Reviews`}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          )}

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
