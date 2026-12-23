import { useState } from 'react';
import { Heart, MessageCircle, ShieldCheck, Sparkles, Store } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { MotionReveal, StaggerGrid, StaggerItem } from '@/src/components/common/MotionPrimitives';
import { QuickConsultModal } from '@/src/components/common/QuickConsultModal';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { NazarBattuCharm } from '@/src/components/effects/NazarBattuCharm';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  ASTROLOGER_SERVICES,
  NAZAR_TOTKE_LIST,
  type AstrologerServiceItem,
} from '@/src/data/panchangServicesData';
import { FEMALE_ASTROLOGER_PORTRAIT } from '@/src/lib/brandAssets';
import { ROUTES } from '@/src/lib/routes';

export function AstrologerConsultSection() {
  const { language, t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<AstrologerServiceItem | null>(null);

  const openConsult = (service: AstrologerServiceItem) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const getServiceIcon = (id: string) => {
    if (id === 'love-marriage') return <Heart className="w-4 h-4 text-[#B85A14]" aria-hidden="true" />;
    if (id === 'nazar-shop-raksha') return <Store className="w-4 h-4 text-[#9A6E1C]" aria-hidden="true" />;
    return <Sparkles className="w-4 h-4 text-[#241937]" aria-hidden="true" />;
  };

  return (
    <section
      id="astrologer-services"
      aria-labelledby="astrologer-services-heading"
      className="relative py-9 sm:py-12 border-b border-[#C89535]/25 bg-[#F7EFE1]"
    >
      <Container className="space-y-14">
        {/* Part 1: Astrologer Consultation Highlight Banner Photo Card + Services Grid */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div id="astrologer-services-heading">
              <SectionHeading
                sanskritLabel="व्यक्तिगत परामर्श · प्रेम विवाह · टैरो एवं कुण्डली"
                kicker={
                  language === 'hi'
                    ? 'एस्ट्रो बुलबुल जोशी · व्यक्तिगत परामर्श'
                    : 'Private Astrology Consultations'
                }
                title={
                  language === 'hi'
                    ? 'प्रेम विवाह, करियर, वास्तु एवं जीवन समाधान हेतु बात करें'
                    : 'Speak With Bulbul Joshi for Love, Career & Life Clarity'
                }
                subtitle={
                  language === 'hi'
                    ? 'प्रेम विवाह की बाधाएँ हों, कुंडली मिलान हो, या व्यापार व घर की ऊर्जा—अपनी आवश्यकता के अनुसार सीधा परामर्श चुनें।'
                    : 'Choose a dedicated session—from Love Marriage & Kundli matching to Tarot, Numerology, and practical Vastu remedies.'
                }
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button to={ROUTES.booking} variant="primary" size="md">
                <span>{language === 'hi' ? 'स्लॉट बुक करें' : 'Book Appointment'}</span>
              </Button>
              <Button to={ROUTES.services} variant="secondary" size="md">
                <span>{language === 'hi' ? 'सभी सेवाएँ देखें' : 'View All Services'}</span>
              </Button>
            </div>
          </div>

          {/* Warm Editorial Female Astrologer Feature Banner Card */}
          <MotionReveal className="mt-8 editorial-card group rounded-2xl p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center transition-all duration-300 hover:-translate-y-1 hover:border-[#C89535]/75 hover:shadow-[0_16px_34px_-18px_rgba(200,149,53,0.32)]">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F5ECDA]">
                <img
                  src={FEMALE_ASTROLOGER_PORTRAIT}
                  alt={
                    language === 'hi'
                      ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी कुंडली विश्लेषण करते हुए'
                      : 'Vedic astrologer Astro Bulbul Joshi reviewing a birth chart at her oak desk'
                  }
                  width={1200}
                  height={896}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-3 px-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6E1C]">
                {language === 'hi'
                  ? 'संवेदनशील परामर्श एवं सरल ज्योतिष उपाय'
                  : 'PERSONALIZED JYOTISH, TAROT & VASTU'}
              </p>
              <h3
                className={`text-xl sm:text-2xl font-semibold text-[#231936] ${
                  language === 'hi' ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {language === 'hi'
                  ? 'प्रेम विवाह, पारिवारिक सुख व करियर उन्नति का सही मार्गदर्शन'
                  : 'Compassionate Guidance for Love Marriage, Career & Inner Peace'}
              </h3>
              <p className="text-sm sm:text-base text-[#433A4B] leading-[1.68]">
                {language === 'hi'
                  ? 'नीचे दी गई किसी भी सेवा कार्ड पर क्लिक करें और तुरंत अपने प्रश्न व जन्म विवरण के साथ बुलबुल जोशी जी से बात बुक करें।'
                  : 'Select any reading below to schedule a confidential 1-on-1 session with Astro Bulbul Joshi grounded in classical Parashari Jyotish and intuition.'}
              </p>
            </div>
          </MotionReveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ASTROLOGER_SERVICES.map((service) => (
              <StaggerItem key={service.id} className="h-full">
                <article
                  className="editorial-card h-full rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C89535]/80 hover:shadow-[0_14px_32px_-16px_rgba(200,149,53,0.35)]"
                >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[#B85A14] font-medium ${
                        language === 'hi' ? 'font-sanskrit' : 'uppercase tracking-[0.06em]'
                      }`}
                    >
                      {getServiceIcon(service.id)}
                      <span>{language === 'hi' ? service.sanskrit : service.duration.en}</span>
                    </span>
                    <span className="font-editorial text-[#9A6E1C] font-semibold tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3
                    className={`mt-3 text-lg sm:text-xl font-semibold text-[#231936] ${
                      language === 'hi' ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(service.title)}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#433A4B] leading-[1.68]">
                    {t(service.summary)}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#C89535]/20 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#6E6178] font-medium">{t(service.duration)}</span>
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => openConsult(service)}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{language === 'hi' ? 'बात करें' : 'Consult Now'}</span>
                  </Button>
                </div>
              </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Part 2: Shop & Home Nazar Totke (Nimbu, Hari Mirchi & Kala Koyala) */}
        <div className="editorial-card rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-xl border border-[#C89535]/30 bg-[#FCF7ED] py-6 px-4">
              <div className="inline-flex items-center gap-2 text-xs text-[#B85A14] font-medium mb-2">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span className={language === 'hi' ? 'font-sanskrit' : 'uppercase tracking-[0.06em]'}>
                  {language === 'hi' ? 'दृष्टि दोष निवारण · दुकान रक्षा' : 'Energy Protection · Home & Shop'}
                </span>
              </div>
              <NazarBattuCharm />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <p
                  className={`text-sm text-[#B85A14] font-medium ${
                    language === 'hi' ? 'font-sanskrit' : 'uppercase tracking-[0.08em] text-xs'
                  }`}
                >
                  {language === 'hi'
                    ? 'नींबू · ७ हरी मिर्च · काला कोयला टोटका'
                    : 'Traditional Lemon · Chilli · Charcoal Remedy'}
                </p>
                <h3
                  className={`mt-1.5 text-2xl sm:text-3xl font-semibold text-[#231936] ${
                    language === 'hi' ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {language === 'hi'
                    ? 'दुकान, व्यापार व घर के लिए नज़र दोष सुरक्षा उपाय'
                    : 'Traditional Shop & Home Nazar Protection (Nimbu-Mirchi-Koyala)'}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#433A4B] leading-[1.7]">
                  {language === 'hi'
                    ? 'भारतीय परंपरा में दुकान या प्रतिष्ठान को बुरी नज़र से बचाने हेतु ताज़ा नींबू, सात हरी मिर्च और काला कोयला बांधने का प्राचीन लोक-शास्त्र प्रचलित है।'
                    : 'Across India, shopkeepers and households hang fresh lemon, seven green chillies, and black charcoal on a sacred thread to ward off Drishti Dosha and keep trade harmonious.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {NAZAR_TOTKE_LIST.map((totka) => (
                  <div
                    key={totka.id}
                    className="rounded-xl border border-[#C89535]/25 bg-[#FCF7ED] p-4 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      {language === 'hi' && (
                        <p className="font-sanskrit text-[11px] text-[#B85A14] font-medium">
                          {totka.sanskrit}
                        </p>
                      )}
                      <h4
                        className={`mt-1 text-sm font-semibold text-[#231936] ${
                          language === 'hi' ? 'font-hindi' : 'font-editorial'
                        }`}
                      >
                        {t(totka.title)}
                      </h4>
                      <p className="mt-2 text-xs text-[#433A4B] leading-[1.65]">
                        {t(totka.method)}
                      </p>
                    </div>
                    <p className="pt-2 border-t border-[#C89535]/15 text-[11px] text-[#9A6E1C] font-medium">
                      {t(totka.timing)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>

      <QuickConsultModal
        open={modalOpen}
        service={selectedService}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
