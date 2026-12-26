import { useState } from 'react';
import { ArrowRight, Calendar, Clock, Sparkles, Star } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import {
  ASTROLOGY_BANNER_IMAGE,
  ASTROLOGY_SPECIALTIES_LIST,
  SACRED_POOJA_PATHS,
} from '@/src/data/sanatanPoojaData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';

export function SanatanPage() {
  const { language, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(ASTROLOGY_SPECIALTIES_LIST[0].id);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useDocumentTitle(
    language === 'hi'
      ? 'ग्रह मंत्र एवं सरल वैदिक उपाय — ASTRO AARADHYA'
      : 'Planetary Mantras & Gentle Remedies — ASTRO AARADHYA',
    language === 'hi'
      ? 'बिना किसी भय या महंगे कर्मकांड के शांत वैदिक मंत्र, ग्रह शांति उपाय और सकारात्मक दैनिक आदतें जानें।'
      : 'Explore calm planetary mantras, gentle Vedic remedies, and daily spiritual practices designed without fear or expensive rituals.',
    { lang: language }
  );

  const selectedSpecialty =
    ASTROLOGY_SPECIALTIES_LIST.find((item) => item.id === selectedId) ??
    ASTROLOGY_SPECIALTIES_LIST[0];

  return (
    <div className="bg-[#FCF7ED]">
      {/* 1. Warm Cream Editorial Hero Banner */}
      <EditorialBanner
        kicker={language === 'hi' ? 'ज्योतिष मार्गदर्शन एवं ग्रह उपाय' : 'ASTROLOGY & PLANETARY REMEDIES'}
        sanskrit="लग्न · नक्षत्र · ग्रह शांति एवं मार्गदर्शन"
        title={
          language === 'hi'
            ? 'वैदिक ज्योतिष, ग्रह मंत्र एवं सरल जीवन उपाय'
            : 'Vedic Astrology Specialties, Planetary Mantras & Remedies'
        }
        description={
          language === 'hi'
            ? 'ज्योतिषाचार्य एस्ट्रो आराध्या के साथ अपनी जन्म कुंडली, प्रेम विवाह, टैरो-अंकज्योतिष, वास्तु और ग्रह गोचर को सरल, सटीक और सकारात्मक रूप में समझें।'
            : 'Explore practical Jyotish guidance with Astro Aaradhya—covering Kundli analysis, Love & Marriage harmony, Tarot & Numerology, Vastu Shastra, and gentle planetary mantras.'
        }
        imageSrc={ASTROLOGY_BANNER_IMAGE}
        imageAlt={
          language === 'hi'
            ? 'जन्म कुंडली चार्ट, पीतल कंपास और रुद्राक्ष माला'
            : 'Editorial Vedic Kundli birth chart flat-lay with brass compass and Rudraksha mala'
        }
        imageCaption={
          language === 'hi'
            ? 'कुंडली विश्लेषण · प्रेम विवाह · वास्तु एवं टैरो'
            : 'Birth Chart Reading · Love Harmony · Vastu & Tarot'
        }
        isHindi={language === 'hi'}
        actions={
          <div className="flex flex-wrap items-center gap-3.5">
            <Button to={ROUTES.booking} variant="primary" size="lg">
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'परामर्श बुक करें' : 'Book a Reading'}</span>
            </Button>

            <Button to={ROUTES.services} variant="secondary" size="lg">
              <span>{language === 'hi' ? 'सभी सेवाएँ देखें' : 'View All Services'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>
        }
      />

      {/* 2. Interactive Astrology Specialties Gallery (Zero God Photos) */}
      <section className="py-8 sm:py-10 lg:py-20 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container>
          <SectionHeading
            sanskritLabel="ज्योतिष विशेषज्ञता"
            kicker={language === 'hi' ? 'प्रमुख परामर्श क्षेत्र' : 'SIGNATURE CONSULTATIONS'}
            title={
              language === 'hi'
                ? 'कुंडली, प्रेम विवाह, टैरो, वास्तु एवं शुभ मुहूर्त'
                : 'Explore Each Astrology Specialty'
            }
            subtitle={
              language === 'hi'
                ? 'नीचे किसी भी सेवा कार्ड पर क्लिक करें और उसका विवरण, समय अवधि तथा मुख्य लाभ देखें।'
                : 'Select any specialty below to view what is covered during your personal 1-on-1 reading with Astro Aaradhya.'
            }
          />

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {ASTROLOGY_SPECIALTIES_LIST.map((item) => {
              const isSelected = item.id === selectedSpecialty.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-2xl overflow-hidden border transition-colors cursor-pointer bg-[#FFFDF9] ${
                    isSelected
                      ? 'border-[#241937] ring-2 ring-[#C89535]/60 shadow-[0_14px_30px_-14px_rgba(36,25,55,0.4)]'
                      : 'border-[#C89535]/30 hover:border-[#C89535]'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5ECDA]">
                    {!imgErrors[item.id] ? (
                      <img
                        src={item.imagePath}
                        alt={t(item.name)}
                        width={1200}
                        height={896}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs font-medium text-[#231936]">
                        {t(item.name)}
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#231936]/80 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-2.5 left-3 right-3">
                      <p className="text-xs sm:text-sm font-medium text-[#FCF7ED] truncate">
                        {t(item.name)}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Specialty Spotlight Card */}
          <div className="mt-8 editorial-card rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5">
                <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#C89535]/45 bg-[#F5ECDA] p-1.5">
                  <div className="w-full h-full rounded-xl overflow-hidden">
                    <img
                      src={selectedSpecialty.imagePath}
                      alt={t(selectedSpecialty.name)}
                      width={1200}
                      height={896}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
              <div className="md:col-span-7 space-y-4">
                <div>
                  <p className="font-sanskrit text-sm font-medium text-[#B85A14]">
                    {selectedSpecialty.sanskritTitle}
                  </p>
                  <h2
                    className={`mt-1 w-fit max-w-full text-2xl sm:text-3xl font-semibold title-royal-gradient pb-1 ${
                      language === 'hi' ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(selectedSpecialty.name)}
                  </h2>
                </div>

                <p
                  className={`text-sm sm:text-base text-[#433A4B] leading-[1.72] ${
                    language === 'hi' ? 'font-hindi' : ''
                  }`}
                >
                  {t(selectedSpecialty.summary)}
                </p>

                <ul className="space-y-2 rounded-xl border border-[#C89535]/30 bg-[#F7EFE1] p-4">
                  {selectedSpecialty.highlights.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#231936]">
                      <Sparkles
                        className="w-4 h-4 text-[#B85A14] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t(pt)}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#433A4B]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#231936]">
                      <Star className="w-4 h-4 text-[#C89535]" aria-hidden="true" />
                      <span>{t(selectedSpecialty.focusArea)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#9A6E1C]">
                      <Clock className="w-4 h-4" aria-hidden="true" />
                      <span>{t(selectedSpecialty.sessionMeta)}</span>
                    </span>
                  </div>

                  <Button to={ROUTES.booking} variant="primary" size="md">
                    <span>{language === 'hi' ? 'स्लॉट बुक करें' : 'Book This Reading'}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Planetary Mantras & Simple Remedies */}
      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED]">
        <Container>
          <SectionHeading
            sanskritLabel="सौम्य ग्रह मंत्र एवं दैनिक शांति पाठ"
            kicker={language === 'hi' ? 'दैनिक ज्योतिष उपाय' : 'PLANETARY MANTRAS & REMEDIES'}
            title={
              language === 'hi'
                ? 'सूर्य, चंद्र, शुक्र एवं दैनिक शांति मंत्र'
                : 'Gentle Mantras for Clarity, Calm & Love Harmony'
            }
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SACRED_POOJA_PATHS.map((pooja) => (
              <article
                key={pooja.id}
                className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4"
              >
                <div>
                  <p className="font-sanskrit text-xs font-semibold text-[#B85A14]">
                    {pooja.sanskritHeader}
                  </p>
                  <h3
                    className={`mt-1.5 text-xl font-semibold text-[#231936] ${
                      language === 'hi' ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(pooja.title)}
                  </h3>

                  <div className="mt-4 rounded-xl bg-[#F7EFE1] border border-[#C89535]/25 p-4 space-y-1.5">
                    {pooja.verses.map((line, i) => (
                      <p
                        key={i}
                        className="font-sanskrit text-base sm:text-[17px] font-medium text-[#231936] leading-relaxed"
                      >
                        {line}
                      </p>
                    ))}
                  </div>

                  <p
                    className={`mt-4 text-sm text-[#433A4B] leading-[1.7] ${
                      language === 'hi' ? 'font-hindi' : ''
                    }`}
                  >
                    {t(pooja.meaning)}
                  </p>
                </div>

                <p className="pt-3 border-t border-[#C89535]/20 text-xs font-semibold text-[#9A6E1C]">
                  {t(pooja.benefit)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
