import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollQuickButtons } from '@/src/components/common/ScrollQuickButtons';
import { WhatsAppFloatButton } from '@/src/components/common/WhatsAppFloatButton';
import { Footer } from '@/src/components/layout/Footer';
import { Navbar } from '@/src/components/layout/Navbar';
import { OPEN_FIRST_INTRO_EVENT } from '@/src/lib/dailyWindow';

const FirstIntroModal = lazy(() =>
  import('@/src/components/common/FirstIntroModal').then((m) => ({
    default: m.FirstIntroModal,
  }))
);

const INTRO_SESSION_KEY = 'astro_aaradhya_intro_seen_v1';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { pathname } = useLocation();
  const [mountIntroModal, setMountIntroModal] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    let timer: number | undefined;

    const handleManualOpen = () => {
      if (timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
      }
      setMountIntroModal(true);
    };
    window.addEventListener(OPEN_FIRST_INTRO_EVENT, handleManualOpen);

    try {
      if (!window.sessionStorage.getItem(INTRO_SESSION_KEY)) {
        timer = window.setTimeout(() => {
          try {
            window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
          } catch {
            // Ignore storage errors
          }
          setMountIntroModal(true);
        }, 25000);
      }
    } catch {
      // Ignore storage errors
    }

    return () => {
      window.removeEventListener(OPEN_FIRST_INTRO_EVENT, handleManualOpen);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FCF7ED] text-[#231936] overflow-x-hidden">
      <Navbar />
      <main className="relative z-10 flex-1 pt-16 sm:pt-[72px]">{children}</main>
      <Footer />
      <ScrollQuickButtons />
      <WhatsAppFloatButton />
      {mountIntroModal && (
        <Suspense fallback={null}>
          <FirstIntroModal initialOpen />
        </Suspense>
      )}
    </div>
  );
}
