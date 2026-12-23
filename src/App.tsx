import { AppRouter } from '@/src/app/AppRouter';
import { LanguageProvider } from '@/src/contexts/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <AppRouter />
    </LanguageProvider>
  );
}
