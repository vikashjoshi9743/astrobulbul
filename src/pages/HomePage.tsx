import { AnnouncementStrip } from '@/src/components/common/AnnouncementStrip';
import { ClientReviewsSection } from '@/src/components/common/ClientReviewsSection';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { FestivalOfferBanner } from '@/src/components/common/FestivalOfferBanner';
import { HonestPromiseStrip } from '@/src/components/common/HonestPromiseStrip';
import { WomenSafeSpaceSection } from '@/src/components/common/WomenSafeSpaceSection';
import { CompatibilityPreviewSection } from '@/src/features/home/CompatibilityPreviewSection';
import { LifeSolutionsSection } from '@/src/features/home/LifeSolutionsSection';
import { QuickProblemsMarquee } from '@/src/features/home/QuickProblemsMarquee';
import { RelationshipHeroSection } from '@/src/features/home/RelationshipHeroSection';
import { ServiceProblemBannerCarousel } from '@/src/features/home/ServiceProblemBannerCarousel';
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
      <ServiceProblemBannerCarousel />
      <LifeSolutionsSection />
      <HonestPromiseStrip />
      <CompatibilityPreviewSection />
      <FestivalOfferBanner
        placement="home"
        withContainer
        sectionClassName="py-8 sm:py-10 bg-[#FCF7ED] border-b border-[#C89535]/20"
      />
      <ClientReviewsSection limit={6} background="cream" />
      <WomenSafeSpaceSection />
      <EmotionalMessageBanner variant="home" />
    </>
  );
}
