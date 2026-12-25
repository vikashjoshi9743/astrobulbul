import { domAnimation, LazyMotion } from 'framer-motion';
import { AppRouter } from '@/src/app/AppRouter';
import { LanguageProvider } from '@/src/contexts/LanguageContext';

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <LanguageProvider>
        <AppRouter />
      </LanguageProvider>
    </LazyMotion>
  );
}
