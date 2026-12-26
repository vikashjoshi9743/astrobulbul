import { domAnimation, LazyMotion } from 'framer-motion';
import { AppRouter } from '@/src/app/AppRouter';
import { FestivalOffersProvider } from '@/src/contexts/FestivalOffersContext';
import { LanguageProvider } from '@/src/contexts/LanguageContext';

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <LanguageProvider>
        <FestivalOffersProvider>
          <AppRouter />
        </FestivalOffersProvider>
      </LanguageProvider>
    </LazyMotion>
  );
}
