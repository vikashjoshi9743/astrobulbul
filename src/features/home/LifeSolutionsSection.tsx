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
import { getServiceCategoryIcon } from '@/src/lib/serviceIcons';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

export function LifeSolutionsSection() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  return (
    <section
      id="life-solutions"
      aria-labelledby="life-solutions-heading"
      className="relative overflow-hidden py-9 sm:py-12 bg-[#F7EFE1] border-b border-[#C89535]/25"
    >
      {/* Subtle delicate corner botanical accent in soft antique gold */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className="pointer-events-none absolute -top-8 -right-8 w-44 h-44 text-[#C89535]/25 opacity-70"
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
                  ? 'प्रेम, विवाह, परिवार और करियर की मुख्य सेवाएँ'
                  : 'Main Readings for What Your Heart Needs'
              }
              subtitle={
                isHi
                  ? 'सीधे WhatsApp पर पूछें या अपनी विषय से जुड़ी बाकी सभी सेवाएँ देखने के लिए नीचे क्लिक करें।'
                  : 'Start calmly on WhatsApp or open any category below—all 46 readings, Vastu & Muhurta are one tap away.'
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

        {/* Balanced 3x2 Grid — 6 Main Categories (remaining readings, Vastu & Muhurta linked via CTA below) */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {MAIN_SERVICE_CATEGORIES.slice(0, 6).map((category) => ({
            id: category.id,
            title: t(category.title),
            imageSrc: category.photo,
            imageAlt: t(category.photoAlt),
            tagline: t(category.tagline),
            description: t(category.description),
            idealFor: t(category.idealFor),
            countBadge: isHi
              ? `${category.services.length} परामर्श`
              : `${category.services.length} Readings`,
            listLabel: isHi ? 'मुख्य शामिल परामर्श' : 'Popular readings inside',
            bulletItems: category.services.slice(0, 4).map((sub) => ({
              label: t(sub.title),
              meta: t(sub.chartFocus),
            })),
            footerNote:
              category.services.length > 4
                ? isHi
                  ? `+ ${category.services.length - 4} और विशेष परामर्श शामिल`
                  : `+ ${category.services.length - 4} more readings inside`
                : isHi
                  ? 'विवरण कॉल पर निजी रूप से तय'
                  : 'Session details shared privately on call',
            exploreTo: `${ROUTES.services}?category=${category.id}`,
            exploreLabel: isHi ? 'सभी देखें' : 'Explore All',
            waMessage: isHi
              ? `नमस्ते आराध्या जी, मुझे "${t(category.title)}" से जुड़ा गोपनीय परामर्श लेना है।`
              : `Namaste Aaradhya Ji, I would like private guidance on ${category.title.en}.`,
          })).map((card, idx) => {
            const isMiddleFeatured = idx % 3 === 1;
            const waUrl = buildWhatsAppUrl(card.waMessage);

            return (
              <StaggerItem key={card.id} className="h-full">
                <EditorialServiceTierCard
                  title={card.title}
                  icon={getServiceCategoryIcon(card.id)}
                  imageSrc={card.imageSrc}
                  imageAlt={card.imageAlt}
                  highlightLabel={card.tagline}
                  description={card.description}
                  idealFor={card.idealFor}
                  privacyLabel={isHi ? '100% गोपनीय' : '100% Private'}
                  countBadge={card.countBadge}
                  listLabel={card.listLabel}
                  bullets={card.bulletItems.map((b) => b.label)}
                  bulletItems={card.bulletItems}
                  footerNote={card.footerNote}
                  featured={isMiddleFeatured}
                  isHindi={isHi}
                  className="h-full"
                  actions={
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        to={card.exploreTo}
                        className={`inline-flex items-center justify-center gap-1 min-h-[42px] px-3 py-2 rounded-full border text-xs font-semibold transition-colors whitespace-nowrap ${
                          isMiddleFeatured
                            ? 'bg-[#241937] border-[#241937] text-[#FCF7ED] hover:bg-[#4B2E8A]'
                            : 'bg-[#FFFDF9] border-[#C89535]/40 text-[#231936] hover:border-[#4B2E8A] hover:text-[#4B2E8A]'
                        } ${isHi ? 'font-hindi' : ''}`}
                      >
                        <span>{card.exploreLabel}</span>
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
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button to={ROUTES.services} variant="primary" size="lg" className="group px-4 sm:px-7">
            <span>
              {isHi
                ? `बाकी सभी सेवाएँ व ${TOTAL_SUB_SERVICES} परामर्श देखें`
                : `View All ${MAIN_SERVICE_CATEGORIES.length} Categories & ${TOTAL_SUB_SERVICES} Readings`}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Button>
          <Button to={ROUTES.panchang} variant="secondary" size="lg">
            <span>{isHi ? 'शुभ मुहूर्त व पंचांग' : 'Muhurta & Panchang'}</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
