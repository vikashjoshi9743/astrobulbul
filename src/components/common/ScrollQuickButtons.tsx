import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { useLanguage } from '@/src/contexts/LanguageContext';

export function ScrollQuickButtons() {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const [visible, setVisible] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setVisible(y > 180);
      setAtBottom(maxScroll - y < 160);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  if (!visible) {
    return null;
  }

  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReduced() ? 'auto' : 'smooth',
    });
  };

  const scrollToFooter = () => {
    const footer = document.getElementById('site-footer');
    const targetTop = footer
      ? footer.getBoundingClientRect().top + window.scrollY
      : document.documentElement.scrollHeight;
    window.scrollTo({
      top: targetTop,
      left: 0,
      behavior: prefersReduced() ? 'auto' : 'smooth',
    });
  };

  return (
    <div
      role="group"
      aria-label={isHi ? 'पेज पर ऊपर या नीचे जाएँ' : 'Quick page scroll controls'}
      className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] sm:bottom-[calc(5.25rem+env(safe-area-inset-bottom))] sm:right-[calc(1.5rem+env(safe-area-inset-right))] z-30 flex flex-col gap-2"
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={isHi ? 'सबसे ऊपर जाएँ' : 'Scroll to top'}
        title={isHi ? 'सबसे ऊपर जाएँ' : 'Scroll to top'}
        className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C89535]/60 bg-[#241937]/92 backdrop-blur-sm text-[#E6C272] elevation-e2 transition-all cursor-pointer hover:bg-[#352650] hover:border-[#E6C272] hover:-translate-y-0.5"
      >
        <ArrowUp className="w-5 h-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={scrollToFooter}
        disabled={atBottom}
        aria-label={isHi ? 'सबसे नीचे फ़ुटर पर जाएँ' : 'Scroll to footer'}
        title={isHi ? 'फ़ुटर पर जाएँ' : 'Scroll to footer'}
        className={`inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C89535]/60 bg-[#241937]/92 backdrop-blur-sm text-[#E6C272] elevation-e2 transition-all cursor-pointer ${
          atBottom
            ? 'opacity-40 cursor-default pointer-events-none'
            : 'hover:bg-[#352650] hover:border-[#E6C272] hover:-translate-y-0.5 opacity-100'
        }`}
      >
        <ArrowDown className="w-5 h-5" aria-hidden="true" />
      </button>
    </div>
  );
}
