import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { CheckCircle2, Clock, Lock, MessageCircle, Sparkles, X } from 'lucide-react';
import { useFestivalOffer } from '@/src/contexts/FestivalOffersContext';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { MAIN_SERVICE_CATEGORIES } from '@/src/data/serviceCategoriesData';
import { useDialogAccessibility } from '@/src/hooks/useDialogAccessibility';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import {
  getDailyCutoffCountdown,
  OPEN_FIRST_INTRO_EVENT,
  type DailyCutoffCountdown,
} from '@/src/lib/dailyWindow';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

const SESSION_KEY = 'astro_aaradhya_intro_seen_v1';

function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

function MandalaCornerArc() {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-10 -right-10 w-40 h-40 opacity-25"
    >
      <circle
        cx="80"
        cy="80"
        r="70"
        stroke="#E6C272"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <circle cx="80" cy="80" r="50" stroke="#E6C272" strokeWidth="1" />
      <circle cx="80" cy="80" r="28" stroke="#C89535" strokeWidth="1.2" />
      <path
        d="M80 18C87 40 96 49 118 56C96 63 87 72 80 94C73 72 64 63 42 56C64 49 73 40 80 18Z"
        fill="#E6C272"
        fillOpacity="0.16"
        stroke="#E6C272"
        strokeWidth="1"
      />
    </svg>
  );
}

interface FirstIntroModalProps {
  initialOpen?: boolean;
}

export function FirstIntroModal({ initialOpen = false }: FirstIntroModalProps) {
  const { language, t } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const isHi = language === 'hi';
  const festivalOffer = useFestivalOffer('introModal');

  const [open, setOpen] = useState(initialOpen);
  const [countdown, setCountdown] = useState<DailyCutoffCountdown>(() =>
    getDailyCutoffCountdown()
  );
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState<string>(MAIN_SERVICE_CATEGORIES[0].id);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Run the 1-second countdown timer ONLY while the modal is open
  useEffect(() => {
    if (!open) return;
    setCountdown(getDailyCutoffCountdown());
    const timer = window.setInterval(() => {
      setCountdown(getDailyCutoffCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [open]);

  // Listen for manual open clicks (e.g., from AnnouncementStrip)
  useEffect(() => {
    const handleOpen = () => {
      setSubmitted(false);
      setError(null);
      setOpen(true);
    };
    window.addEventListener(OPEN_FIRST_INTRO_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_FIRST_INTRO_EVENT, handleOpen);
  }, []);

  const selectedCategory =
    MAIN_SERVICE_CATEGORIES.find((c) => c.id === categoryId) ??
    MAIN_SERVICE_CATEGORIES[0];

  const handleClose = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore
    }
    setOpen(false);
  }, []);

  useDialogAccessibility(open, handleClose, dialogRef);

  const whatsappUrl = buildWhatsAppUrl(
    festivalOffer
      ? isHi
        ? `${t(festivalOffer.whatsappMessage)}\nनाम: ${name.trim()}\nमुख्य विषय: ${t(selectedCategory.title)}\nWhatsApp नंबर: ${phone.trim()}`
        : `${t(festivalOffer.whatsappMessage)}\nName: ${name.trim()}\nTopic: ${selectedCategory.title.en}\nWhatsApp: ${phone.trim()}`
      : isHi
        ? `नमस्ते आराध्या जी, मैं आज का फ़्री 10-मिनट पहला परिचय कॉल बुक करना चाहती हूँ।\nनाम: ${name.trim()}\nमुख्य विषय: ${t(selectedCategory.title)}\nWhatsApp नंबर: ${phone.trim()}`
        : `Namaste Aaradhya Ji, I would like to request my Free 10-Min First Clarity Intro.\nName: ${name.trim()}\nTopic: ${selectedCategory.title.en}\nWhatsApp: ${phone.trim()}`
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError(
        isHi
          ? 'कृपया अपना नाम और WhatsApp नंबर लिखें।'
          : 'Please enter your name and WhatsApp number.'
      );
      return;
    }
    if (!isValidPhone(phone)) {
      setError(
        isHi
          ? 'कृपया देश कोड सहित सही WhatsApp नंबर लिखें (8 से 15 अंक)।'
          : 'Please enter a valid WhatsApp number (8 to 15 digits, including country code).'
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          key="first-intro-backdrop"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#231936]/45 backdrop-blur-[3px] p-3 sm:p-5"
        >
          <m.div
            ref={dialogRef}
            id="first-intro-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="first-intro-modal-title"
            tabIndex={-1}
            initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[740px] max-h-[88vh] overflow-y-auto rounded-2xl border border-[#C89535]/50 bg-[#FFFDF9] shadow-[0_28px_72px_-20px_rgba(35,25,54,0.52)]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label={isHi ? 'बंद करें' : 'Close popup'}
              className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full border border-[#C89535]/40 bg-[#FFFDF9]/95 text-[#231936] hover:border-[#241937] hover:bg-[#F5ECDA] inline-flex items-center justify-center cursor-pointer transition-colors shadow-sm"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[270px_1fr]">
              {/* Left Compact Editorial Plum Panel */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#241937] via-[#2B1F42] to-[#1D142E] text-[#FCF7ED] px-5 py-4 pr-12 md:p-6 md:pr-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-[#C89535]/30">
                <MandalaCornerArc />

                <div className="relative z-10 space-y-2">
                  <p
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#E6C272] ${
                      isHi ? 'font-hindi normal-case tracking-normal text-xs' : ''
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {festivalOffer
                        ? t(festivalOffer.badge)
                        : isHi
                          ? 'केवल महिलाओं हेतु'
                          : 'First-Time Women Visitors'}
                    </span>
                  </p>

                  <h2
                    id="first-intro-modal-title"
                    className={`text-[20px] sm:text-[22px] font-semibold text-[#FCF7ED] leading-[1.24] ${
                      isHi ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {festivalOffer
                      ? t(festivalOffer.title)
                      : isHi
                        ? 'फ़्री 10-मिनट पहला परिचय कॉल'
                        : 'Free 10-Min First Clarity Intro'}
                  </h2>

                  <p
                    className={`text-[12px] text-[#FCF7ED]/78 leading-[1.55] ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    {festivalOffer
                      ? t(festivalOffer.subtitle)
                      : isHi
                        ? '30 सेकंड में अपनी मुख्य चिंता लिखें। दैनिक बैच रात्रि 9:30 IST तक खुला है।'
                        : 'Share your main question in 30 seconds. Daily private batch closes at 9:30 PM IST.'}
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap md:flex-col items-start gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#352650] border border-[#E6C272]/40 px-2.5 py-1 text-[11px] font-semibold text-[#E6C272] tabular-nums">
                    <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className={isHi ? 'font-hindi' : ''}>
                      {isHi
                        ? `शेष समय: ${countdown.hours}:${countdown.minutes}:${countdown.seconds}`
                        : `${countdown.isTomorrowWindow ? 'Next' : 'Closes in'} ${countdown.hours}:${countdown.minutes}:${countdown.seconds}`}
                    </span>
                  </div>

                  <p
                    className={`inline-flex items-center gap-1.5 text-[11px] text-[#FCF7ED]/75 ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    <Lock className="w-3 h-3 text-[#E6C272] shrink-0" aria-hidden="true" />
                    <span>
                      {isHi
                        ? '100% गोपनीय · कोई स्पैम कॉल नहीं'
                        : '100% Private · Zero spam calls'}
                    </span>
                  </p>
                </div>
              </div>

              {/* Right Compact Horizontal Form Panel */}
              <div className="bg-gradient-to-br from-[#FCF7ED] to-[#FFFDF9] p-5 sm:px-6 sm:py-5 flex flex-col justify-center">
                {submitted ? (
                  <div className="py-3 text-center space-y-3 md:pr-4">
                    <CheckCircle2
                      className="w-10 h-10 text-[#1B6B46] mx-auto"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h3
                        className={`text-lg font-semibold text-[#231936] ${
                          isHi ? 'font-hindi' : 'font-editorial'
                        }`}
                      >
                        {festivalOffer
                          ? isHi
                            ? 'आपका नव वर्ष परामर्श संदेश तैयार है'
                            : 'Your Festival Inquiry Is Ready'
                          : isHi
                            ? 'आपका फ़्री परिचय अनुरोध तैयार है'
                            : 'Your Free Intro Request Is Ready'}
                      </h3>
                      <p
                        className={`text-xs sm:text-[13px] text-[#433A4B] leading-[1.55] max-w-sm mx-auto ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        {festivalOffer
                          ? isHi
                            ? 'नीचे हरे बटन पर क्लिक करके आराध्या जी को WhatsApp पर अपना विवरण भेजें—स्लॉट अभी बुक नहीं हुआ है।'
                            : 'Tap below to send your details on WhatsApp. Your slot is confirmed only after reply.'
                          : isHi
                            ? 'नीचे हरे बटन पर क्लिक करके आराध्या जी को WhatsApp पर अपना विवरण भेजें—कोई शुल्क नहीं।'
                            : 'Tap below to send your details straight to Aaradhya Ji on WhatsApp.'}
                      </p>
                    </div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-w-[230px] min-h-[42px] px-5 py-2.5 rounded-xl bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isHi ? 'WhatsApp पर भेजें' : 'Send Request on WhatsApp'}
                      </span>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3 md:pt-2">
                    {error && (
                      <div
                        role="alert"
                        className="rounded-lg border border-[#B85A14]/45 bg-[#F5ECDA] px-3 py-2 text-xs font-medium text-[#231936]"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="intro-name"
                          className={`block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1 ${
                            isHi ? 'font-hindi normal-case tracking-normal text-xs' : ''
                          }`}
                        >
                          {isHi ? 'आपका नाम *' : 'Your Name *'}
                        </label>
                        <input
                          id="intro-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={isHi ? 'जैसे: प्रिया' : 'e.g., Priya'}
                          className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FFFDF9] px-3 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="intro-phone"
                          className={`block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1 ${
                            isHi ? 'font-hindi normal-case tracking-normal text-xs' : ''
                          }`}
                        >
                          {isHi ? 'WhatsApp नंबर *' : 'WhatsApp Number *'}
                        </label>
                        <input
                          id="intro-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 / +44 / +1 ..."
                          className="w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FFFDF9] px-3 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="intro-topic"
                        className={`block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1 ${
                          isHi ? 'font-hindi normal-case tracking-normal text-xs' : ''
                        }`}
                      >
                        {isHi ? 'मुख्य समस्या / विषय' : 'Your Main Topic'}
                      </label>
                      <select
                        id="intro-topic"
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className={`w-full h-10 rounded-lg border border-[#C89535]/40 bg-[#FFFDF9] px-3 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none transition-colors ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        {MAIN_SERVICE_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {t(cat.title)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 w-full h-11 px-5 rounded-xl bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors cursor-pointer shadow-[0_8px_18px_-10px_rgba(27,107,70,0.55)]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {festivalOffer
                          ? t(festivalOffer.ctaText)
                          : isHi
                            ? 'फ़्री 10-मिनट परिचय प्राप्त करें'
                            : 'Claim Free 10-Min Intro'}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
