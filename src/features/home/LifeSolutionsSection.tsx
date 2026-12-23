import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialServiceTierCard } from '@/src/components/common/EditorialServiceTierCard';
import { MotionReveal, StaggerGrid, StaggerItem } from '@/src/components/common/MotionPrimitives';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  MAIN_SERVICE_CATEGORIES,
  TOTAL_SUB_SERVICES,
} from '@/src/data/serviceCategoriesData';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

export function LifeSolutionsSection() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  return (
    <section
      id="life-solutions"
      aria-labelledby="life-solutions-heading"
      className="relative overflow-hidden py-9 sm:py-12 bg-[#F7EBE3] border-b border-[#DEC9B9]"
    >
      {/* Subtle delicate corner botanical accent matching reference aesthetic */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className="pointer-events-none absolute -top-8 -right-8 w-44 h-44 text-[#DFC2B2] opacity-70"
      >
        <circle cx="110" cy="70" r="14" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M110 56C106 32 122 18 128 32C134 44 122 58 110 56ZM124 70C148 64 162 78 148 86C136 92 122 82 124 70ZM110 84C116 108 100 124 92 110C86 98 98 82 110 84ZM96 70C72 76 58 62 72 54C84 48 98 58 96 70ZM100 60C82 40 94 22 106 36C114 44 108 58 100 60ZM120 80C138 100 126 118 114 104C106 96 112 82 120 80Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </svg>

      <Container className="relative z-10 space-y-10">
        <MotionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div id="life-solutions-heading">
            <SectionHeading
              sanskritLabel={
                isHi ? 'गोपनीय मार्गदर्शन · महिलाओं के लिए समर्पित' : undefined
              }
              kicker={
                isHi
                  ? 'महिलाओं हेतु गोपनीय मार्गदर्शन'
                  : 'PRIVATE VEDIC GUIDANCE FOR WOMEN'
              }
              title={
                isHi
                  ? 'प्रेम, विवाह, परिवार, करियर और आध्यात्मिक शांति की सभी सेवाएँ'
                  : 'Explore Readings by What Your Heart Needs'
              }
              subtitle={
                isHi
                  ? 'अपनी स्थिति से जुड़ी मुख्य श्रेणी चुनें—हर श्रेणी के अंदर विशेष गोपनीय परामर्श उपलब्ध हैं।'
                  : 'Choose a category below to explore every focused reading inside it—private, empathetic, and discussed calmly on call.'
              }
            />
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1B6B46] shrink-0">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className={isHi ? 'font-hindi' : ''}>
              {isHi
                ? '100% गोपनीय · भय-मुक्त परामर्श'
                : '100% Private · Zero Fear Tactics'}
            </span>
          </div>
        </MotionReveal>

        {/* 3-Column Rounded Card Showcase Matching Reference Design (Middle Highlighted) */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {MAIN_SERVICE_CATEGORIES.map((category, idx) => {
            const isMiddleFeatured = idx % 3 === 1 || idx === MAIN_SERVICE_CATEGORIES.length - 1;
            const isLastCentered = idx === MAIN_SERVICE_CATEGORIES.length - 1;
            const bullets = category.services.slice(0, 4).map((sub) => t(sub.title));
            const remainingCount = category.services.length - 4;

            const waUrl = buildWhatsAppUrl(
              isHi
                ? `नमस्ते बुलबुल जोशी जी, मुझे "${t(category.title)}" से जुड़ा गोपनीय परामर्श लेना है।`
                : `Namaste Bulbul Joshi Ji, I would like private guidance on ${category.title.en}.`
            );

            return (
              <StaggerItem key={category.id} className="h-full">
                <EditorialServiceTierCard
                  title={t(category.title)}
                imageSrc={category.photo}
                imageAlt={t(category.photoAlt)}
                highlightLabel={
                  isHi ? 'गोपनीय परामर्श' : 'Private Consultation'
                }
                bullets={bullets}
                footerNote={
                  remainingCount > 0
                    ? isHi
                      ? `+ ${remainingCount} और विशेष परामर्श शामिल`
                      : `+ ${remainingCount} more readings inside`
                    : isHi
                      ? 'विवरण कॉल पर निजी रूप से तय'
                      : 'Details shared privately on call'
                }
                featured={isMiddleFeatured}
                isHindi={isHi}
                className={
                  isLastCentered
                    ? 'md:col-span-2 md:max-w-[440px] md:mx-auto md:w-full lg:col-span-1 lg:col-start-2 lg:max-w-none'
                    : ''
                }
                actions={
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      to={`${ROUTES.services}?category=${category.id}`}
                      className={`inline-flex items-center justify-center gap-1 min-h-[42px] px-3 py-2 rounded-full border text-xs font-semibold transition-colors whitespace-nowrap ${
                        isMiddleFeatured
                          ? 'bg-[#7C8460] border-[#7C8460] text-[#FCF7ED] hover:bg-[#6A7150]'
                          : 'bg-[#FFFDF9] border-[#C9B3A1] text-[#4E3629] hover:border-[#4E3629]'
                      } ${isHi ? 'font-hindi' : ''}`}
                    >
                      <span>{isHi ? 'सभी देखें' : 'Explore All'}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isHi ? 'WhatsApp' : 'WhatsApp'}</span>
                    </a>
                  </div>
                }
              />
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Full Catalog CTA */}
        <div className="flex justify-center pt-2">
          <Button to={ROUTES.services} variant="primary" size="lg" className="group px-4 sm:px-7">
            <span>
              {isHi
                ? `सभी ${MAIN_SERVICE_CATEGORIES.length} श्रेणियाँ व ${TOTAL_SUB_SERVICES} परामर्श देखें`
                : `Browse All ${MAIN_SERVICE_CATEGORIES.length} Categories & ${TOTAL_SUB_SERVICES} Readings`}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
