import { AnnouncementStrip } from '@/src/components/common/AnnouncementStrip';
import { ClientReviewsSection } from '@/src/components/common/ClientReviewsSection';
import { ConsultationJourneySection } from '@/src/components/common/ConsultationJourneySection';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { FestivalOfferBanner } from '@/src/components/common/FestivalOfferBanner';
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
      ? 'एस्ट्रो आराध्या — महिलाओं हेतु वैदिक ज्योतिष'
      : 'Astro Aaradhya — Vedic Astrology & Love Guidance',
    language === 'hi'
      ? 'केवल महिलाओं व युवतियों के लिए गोपनीय जन्म कुंडली, प्रेम विवाह, ब्रेकअप स्पष्टता, करियर व विदेश मार्गदर्शन — एस्ट्रो आराध्या द्वारा।'
      : 'Private woman-to-woman Vedic astrology by Astro Aaradhya. Love marriage, breakup clarity, Kundli match, career & abroad guidance worldwide.',
    { lang: language }
  );

  return (
    <>
      <AnnouncementStrip />
      <RelationshipHeroSection />
      <QuickProblemsMarquee />
      <LifeSolutionsSection />
      <FestivalOfferBanner
        placement="home"
        withContainer
        sectionClassName="py-8 sm:py-10 bg-[#FCF7ED] border-b border-[#C89535]/20"
      />
      <CompatibilityPreviewSection />
      <AstrologerConsultSection />
      <ConsultationJourneySection background="cream" showGlobalRegions />
      <QuickBirthDetailsSection />
      <ClientReviewsSection limit={6} background="cream" />
      <FestivalOfferBanner
        placement="home"
        variant="strip"
        withContainer
        sectionClassName="py-5 sm:py-6 bg-[#F7EFE1] border-y border-[#C89535]/20"
      />
      <WomenSafeSpaceSection />
      <KeepsakeRoadmapPreview />
      <EmotionalMessageBanner variant="home" />
      <CosmicPillarsSection />
    </>
  );
}
