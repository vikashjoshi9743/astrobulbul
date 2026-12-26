import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronDown, ChevronUp, Heart, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

export function WhatsAppFloatButton() {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  const href = buildWhatsAppUrl(
    language === 'hi'
      ? 'नमस्ते आराध्या जी, मुझे एस्ट्रो आराध्या से ज्योतिष परामर्श / कुंडली मिलान की जानकारी चाहिए।'
      : 'Namaste Aaradhya Ji, I would like astrology, love match, or Kundli guidance.'
  );

  return (
    <div
      ref={wrapperRef}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:right-[calc(1.5rem+env(safe-area-inset-right))] z-40 flex flex-col items-end gap-2.5"
    >
      {open && (
        <div
          role="dialog"
          aria-label={language === 'hi' ? 'आराध्या से तुरंत जुड़ें' : 'Quick actions with Aaradhya'}
          className="w-[270px] rounded-2xl border border-[#C89535]/50 bg-[#FFFDF9] p-4 shadow-[0_18px_40px_-14px_rgba(35,25,54,0.32)] space-y-3"
        >
          <div className="flex items-center gap-3 pb-3 border-b border-[#C89535]/20">
            <img
              src="/images/astro-aaradhya-logo.webp"
              alt="Astro Aaradhya"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="w-10 h-10 rounded-full object-cover bg-[#FCF7ED] p-0.5 ring-2 ring-[#C89535]/40 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#231936] truncate">
                {language === 'hi' ? 'गोपनीय परामर्श सहायता' : 'Private Consultation Desk'}
              </p>
              <p className="text-[11px] text-[#1B6B46] font-medium">
                {language === 'hi' ? 'व्यक्तिगत व गोपनीय · भारत व विदेश' : 'Private · India & Global'}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'WhatsApp पर चैट करें' : 'Chat on WhatsApp'}</span>
            </a>

            <Link
              to={ROUTES.booking}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-xs sm:text-sm font-medium transition-colors"
            >
              <Calendar className="w-4 h-4 text-[#E8C988] shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'परामर्श स्लॉट बुक करें' : 'Book Consultation'}</span>
            </Link>

            <Link
              to={ROUTES.loveMatch}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 w-full min-h-[40px] px-3.5 py-2 rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] text-[#231936] hover:bg-[#F5EAD5] text-xs font-medium transition-colors"
            >
              <Heart className="w-4 h-4 text-[#B85A14] shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'गुण व मूलांक मिलान' : 'Love Match & Moolank'}</span>
            </Link>

            <Link
              to={ROUTES.services}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 w-full min-h-[40px] px-3.5 py-2 rounded-xl border border-[#C89535]/25 bg-[#F7EFE1] text-[#231936] hover:bg-[#EFE2C8] text-xs font-medium transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'सभी सेवाएँ देखें' : 'View All Readings'}</span>
            </Link>

            <Link
              to={ROUTES.privacyFaq}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 w-full min-h-[38px] px-3.5 py-1.5 rounded-xl text-[#1B6B46] hover:bg-[#F3F8F5] text-xs font-medium transition-colors"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'गोपनीयता वादा व प्रश्न' : 'Privacy Promise & FAQ'}</span>
            </Link>
          </div>
        </div>
      )}

      <button
        ref={toggleBtnRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={language === 'hi' ? 'WhatsApp सहायता विकल्प खोलें' : 'Open private consultation quick menu'}
        className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[46px] pl-1.5 pr-3 sm:pr-3.5 py-1.5 rounded-full bg-[#241937]/95 backdrop-blur-sm text-[#FCF7ED] hover:bg-[#352650] border border-[#C89535]/55 shadow-[0_10px_24px_-8px_rgba(36,25,55,0.45)] transition-colors whitespace-nowrap cursor-pointer"
      >
        <img
          src="/images/astro-aaradhya-logo.webp"
          alt={language === 'hi' ? 'एस्ट्रो आराध्या लोगो' : 'Astro Aaradhya crest'}
          width={48}
          height={48}
          loading="lazy"
          decoding="async"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover bg-[#FCF7ED] p-0.5 ring-1 ring-[#E8C988]"
        />
        <span className="text-left leading-tight">
          <span className="block text-[11px] sm:text-xs font-semibold text-[#FCF7ED]">
            {language === 'hi' ? 'सीधा परामर्श' : 'Private Chat'}
          </span>
          <span className="hidden sm:block text-[10px] text-[#E8C988]">
            {language === 'hi' ? 'WhatsApp · कॉल' : 'WhatsApp · Call'}
          </span>
        </span>
        {open ? (
          <ChevronDown className="w-3.5 h-3.5 text-[#E8C988] shrink-0" aria-hidden="true" />
        ) : (
          <ChevronUp className="w-3.5 h-3.5 text-[#E8C988] shrink-0" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
