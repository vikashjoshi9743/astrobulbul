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

        {/* Balanced 3x3 Editorial Grid (7 Main Categories + 2 Dedicated Astrology Offerings) */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {[
            ...MAIN_SERVICE_CATEGORIES.map((category) => ({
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
                ? `नमस्ते बुलबुल जोशी जी, मुझे "${t(category.title)}" से जुड़ा गोपनीय परामर्श लेना है।`
                : `Namaste Bulbul Joshi Ji, I would like private guidance on ${category.title.en}.`,
            })),
            {
              id: 'vastu-home-energy',
              title: isHi ? 'वास्तु और गृह ऊर्जा' : 'Vastu & Home Energy',
              imageSrc: '/src/assets/images/astrology_vastu_harmony_1797829810535.webp',
              imageAlt: isHi
                ? 'शांत और सकारात्मक घर की ऊर्जा को दर्शाती वास्तु तस्वीर'
                : 'Calm sunlit interior symbolizing practical Vastu and home harmony guidance',
              tagline: isHi
                ? 'बिना तोड़-फोड़ के घर व कार्यस्थल में शांति और सकारात्मक ऊर्जा'
                : 'Practical, non-demolition Vastu for peaceful homes & workspaces',
              description: isHi
                ? 'अपने घर, बेडरूम, किराए के फ्लैट या दुकान की ऊर्जा संतुलित करने हेतु सरल और आधुनिक वास्तु उपाय—बिना किसी महंगे बदलाव के।'
                : 'Gentle, everyday Vastu adjustments designed for modern homes, rented apartments, bedrooms, and shops—no demolition or costly rituals.',
              idealFor: isHi
                ? 'परिवार, गृहणियाँ और विदेश में किराए के घर में रहने वाली महिलाएँ'
                : 'Families, homemakers & women living in rented flats in India or abroad',
              countBadge: isHi ? '4 विशेष विषय' : '4 Key Areas',
              listLabel: isHi ? 'मुख्य शामिल मार्गदर्शन' : 'Popular areas covered',
              bulletItems: isHi
                ? [
                    { label: 'गृह व बेडरूम शांति वास्तु', meta: 'सकारात्मक नींद व दांपत्य सामंजस्य' },
                    { label: 'किराए के फ्लैट हेतु सरल वास्तु', meta: 'बिना तोड़-फोड़ के दिशा संतुलन' },
                    { label: 'करियर, डेस्क व दुकान वास्तु', meta: 'फ़ोकस और आर्थिक स्थिरता' },
                    { label: 'सरल गृह ऊर्जा शुद्धि', meta: 'सकारात्मक दैनिक घरेलू उपाय' },
                  ]
                : [
                    { label: 'Home & Bedroom Harmony', meta: 'Calm sleep & couple warmth' },
                    { label: 'Rented Apartment Vastu', meta: 'Zero-demolition easy shifts' },
                    { label: 'Desk, Career & Shop Vastu', meta: 'Focus & steady growth flow' },
                    { label: 'Energy Clearing & Protection', meta: 'Gentle everyday remedies' },
                  ],
              footerNote: isHi
                ? 'फ़्लोर-प्लान या दिशाएँ WhatsApp पर भेजकर समझें'
                : 'Share simple directions or layout privately on call',
              exploreTo: ROUTES.booking,
              exploreLabel: isHi ? 'बुक करें' : 'Book Session',
              waMessage: isHi
                ? 'नमस्ते बुलबुल जोशी जी, मुझे घर/फ़्लैट के लिए सरल वास्तु मार्गदर्शन चाहिए।'
                : 'Namaste Bulbul Joshi Ji, I would like practical Vastu guidance for my home/flat.',
            },
            {
              id: 'muhurta-panchang',
              title: isHi ? 'शुभ मुहूर्त व पंचांग' : 'Shubh Muhurta & Panchang',
              imageSrc: '/src/assets/images/banner_panchang_muhurta_1797595531095.webp',
              imageAlt: isHi
                ? 'वैदिक पंचांग और शुभ मुहूर्त तिथि गणना'
                : 'Traditional Vedic Panchang and auspicious Muhurta timing guide',
              tagline: isHi
                ? 'जीवन के हर नए और महत्वपूर्ण कदम के लिए सही शुभ समय'
                : 'Auspicious dates and timing for life’s meaningful milestones',
              description: isHi
                ? 'विवाह, सगाई, गृह प्रवेश, नई नौकरी, व्यवसाय या विदेश यात्रा की शुरुआत अपने स्थानीय समय क्षेत्र के अनुसार शुभ तिथि व मुहूर्त में करें।'
                : 'Choose calm, auspicious windows for weddings, engagements, new jobs, relocations, or ceremonies—adjusted to your local country time zone.',
              idealFor: isHi
                ? 'विवाह, गृह प्रवेश, यात्रा या नई शुरुआत की योजना बना रहे परिवार'
                : 'Women & families planning weddings, moves, jobs, or new beginnings',
              countBadge: isHi ? 'दैनिक पंचांग' : 'Daily Guide',
              listLabel: isHi ? 'मुख्य शामिल मार्गदर्शन' : 'Timing guidance inside',
              bulletItems: isHi
                ? [
                    { label: 'विवाह व सगाई मुहूर्त', meta: 'दोनों परिवारों की सुविधा अनुसार' },
                    { label: 'गृह प्रवेश व नया घर', meta: 'शुभ तिथि, वार और नक्षत्र' },
                    { label: 'नई नौकरी व विदेश यात्रा', meta: 'स्थानीय टाइम-ज़ोन के अनुसार' },
                    { label: 'दैनिक तिथि, नक्षत्र व राहुकाल', meta: 'सरल ऑनलाइन पंचांग देखें' },
                  ]
                : [
                    { label: 'Wedding & Engagement Dates', meta: 'Balanced for both families' },
                    { label: 'Housewarming & Relocation', meta: 'Auspicious tithi & nakshatra' },
                    { label: 'Job Start & Abroad Travel', meta: 'Adjusted to your time zone' },
                    { label: 'Daily Tithi & Rahu Kaal', meta: 'Quick online Panchang check' },
                  ],
              footerNote: isHi
                ? 'भारत और विदेश—दोनों के टाइम-ज़ोन में गणना'
                : 'Calculated for India & international time zones',
              exploreTo: ROUTES.panchang,
              exploreLabel: isHi ? 'पंचांग देखें' : 'Open Panchang',
              waMessage: isHi
                ? 'नमस्ते बुलबुल जोशी जी, मुझे किसी शुभ कार्य के लिए मुहूर्त पूछना है।'
                : 'Namaste Bulbul Joshi Ji, I would like an auspicious Muhurta date consultation.',
            },
          ].map((card, idx) => {
            const isMiddleFeatured = idx % 3 === 1;
            const waUrl = buildWhatsAppUrl(card.waMessage);

            return (
              <StaggerItem key={card.id} className="h-full">
                <EditorialServiceTierCard
                  title={card.title}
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
                            ? 'bg-[#7C8460] border-[#7C8460] text-[#FCF7ED] hover:bg-[#6A7150]'
                            : 'bg-[#FFFDF9] border-[#C9B3A1] text-[#4E3629] hover:border-[#4E3629]'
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
