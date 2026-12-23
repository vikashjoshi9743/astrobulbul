import { AnnouncementStrip } from '@/src/components/common/AnnouncementStrip';
import { ClientReviewsSection } from '@/src/components/common/ClientReviewsSection';
import { ConsultationJourneySection } from '@/src/components/common/ConsultationJourneySection';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { WomenSafeSpaceSection } from '@/src/components/common/WomenSafeSpaceSection';
import { AstrologerConsultSection } from '@/src/features/home/AstrologerConsultSection';
import { CompatibilityPreviewSection } from '@/src/features/home/CompatibilityPreviewSection';
import { CosmicPillarsSection } from '@/src/features/home/CosmicPillarsSection';
import { KeepsakeRoadmapPreview } from '@/src/features/home/KeepsakeRoadmapPreview';
import { LifeSolutionsSection } from '@/src/features/home/LifeSolutionsSection';
import { QuickBirthDetailsSection } from '@/src/features/home/QuickBirthDetailsSection';
import { QuickProblemsMarquee } from '@/src/features/home/QuickProblemsMarquee';
import { RelationshipHeroSection } from '@/src/features/home/RelationshipHeroSection';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function HomePage() {
  const { language } = useLanguage();

  useDocumentTitle(
    language === 'hi'
      ? 'एस्ट्रो बुलबुल जोशी — महिलाओं हेतु वैदिक ज्योतिष | DIVINE UNIVERSE'
      : 'Astro Bulbul Joshi — Women-Only Vedic Astrology & Love Guidance',
    language === 'hi'
      ? 'केवल महिलाओं व युवतियों के लिए गोपनीय जन्म कुंडली, प्रेम विवाह, ब्रेकअप स्पष्टता, करियर व विदेश मार्गदर्शन — एस्ट्रो बुलबुल जोशी द्वारा।'
      : 'Private woman-to-woman Vedic astrology by Astro Bulbul Joshi. Love marriage approval, breakup clarity, Kundli match, career & abroad guidance worldwide.',
    { lang: language }
  );

  return (
    <>
      <AnnouncementStrip />
      <RelationshipHeroSection />
      <QuickProblemsMarquee />
      <LifeSolutionsSection />
      <CompatibilityPreviewSection />
      <AstrologerConsultSection />
      <ConsultationJourneySection background="cream" showGlobalRegions />
      <QuickBirthDetailsSection />
      <ClientReviewsSection limit={6} background="cream" />
      <WomenSafeSpaceSection />
      <KeepsakeRoadmapPreview />
      <EmotionalMessageBanner variant="home" />
      <CosmicPillarsSection />
    </>
  );
}
