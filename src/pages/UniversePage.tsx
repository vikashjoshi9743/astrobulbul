import { useState } from 'react';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { COSMIC_PILLARS } from '@/src/data/cosmicPillars';
import { FEMALE_ASTROLOGER_PORTRAIT } from '@/src/data/sanatanPoojaData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';

const HERITAGE_CHAPTERS = [
  {
    id: 'navagraha',
    image: '/src/assets/images/banner_navagraha_wheel_1797595529738.webp',
    route: ROUTES.navagraha,
    sanskrit: 'नवग्रह मण्डलम्',
    title: {
      en: 'The Nine Planetary Luminaries',
      hi: 'नवग्रह मंडल एवं दिव्य प्रभाव',
    },
    description: {
      en: 'From Surya at the heart of vitality to Shani the keeper of dharma, explore Beeja Mantras, gemstones, and Vedic remedies.',
      hi: 'सूर्य से केतु तक सभी नौ ग्रहों के अधिष्ठाता देव, वैदिक बीज मंत्र, रत्न और प्रामाणिक शांति उपाय जानें।',
    },
    cta: { en: 'Explore Navagraha', hi: 'नवग्रह देखें' },
  },
  {
    id: 'rashis',
    image: '/src/assets/images/banner_zodiac_rashis_1797595529510.webp',
    route: ROUTES.rashis,
    sanskrit: 'द्वादश राशियाँ',
    title: {
      en: 'Twelve Sidereal Rashis & Elements',
      hi: 'द्वादश राशियाँ एवं पंचतत्व',
    },
    description: {
      en: 'Discover how Fire, Earth, Air, and Water shape the twelve Nirayana zodiac divisions from Mesha to Meena.',
      hi: 'अग्नि, पृथ्वी, वायु और जल तत्वों के आधार पर मेष से मीन तक बारह राशियों का स्वभाव और शुभ फल समझें।',
    },
    cta: { en: 'Explore 12 Rashis', hi: '१२ राशियाँ देखें' },
  },
  {
    id: 'sanatan',
    image: '/src/assets/images/astrology_tarot_numerology_1797829811116.webp',
    route: ROUTES.sanatan,
    sanskrit: 'ग्रह मंत्र एवं उपाय',
    title: {
      en: 'Astrology Specialties & Mantras',
      hi: 'ज्योतिष विशेषताएँ एवं ग्रह मंत्र',
    },
    description: {
      en: 'Explore Kundli analysis, Love Marriage harmony, Tarot & Numerology, Vastu Shastra, and gentle planetary mantras.',
      hi: 'जन्म कुंडली, प्रेम विवाह मिलान, टैरो-अंकज्योतिष, वास्तु और सौम्य ग्रह शांति मंत्रों को विस्तार से जानें।',
    },
    cta: { en: 'Explore Specialties', hi: 'विशेषताएँ देखें' },
  },
  {
    id: 'panchang',
    image: '/src/assets/images/banner_panchang_muhurta_1797595531095.webp',
    route: ROUTES.panchang,
    sanskrit: 'वैदिक पञ्चाङ्ग',
    title: {
      en: 'Daily Panchang & Muhurta',
      hi: 'दैनिक पंचांग एवं शुभ मुहूर्त',
    },
    description: {
      en: 'Check today’s Tithi, Paksha, ruling Graha, Abhijit Muhurta, and Rahukaal timing for auspicious beginnings.',
      hi: 'आज की तिथि, पक्ष, वार स्वामी, अभिजित मुहूर्त और राहुकाल देखकर शुभ कार्यों का आरंभ करें।',
    },
    cta: { en: 'View Panchang', hi: 'पंचांग देखें' },
  },
  {
    id: 'nakshatra',
    image: '/src/assets/images/banner_cosmic_mandala_1797595530624.webp',
    route: ROUTES.nakshatra,
    sanskrit: 'सप्तविंशति नक्षत्र',
    title: {
      en: 'The 27 Lunar Mansions',
      hi: '२७ वैदिक नक्षत्र चक्र',
    },
    description: {
      en: 'Trace the Moon’s 27 sacred asterisms from Ashwini to Revati with Vimshottari Dasha rulers and presiding deities.',
      hi: 'अश्विनी से रेवती तक चंद्रमा के २७ नक्षत्र, उनके स्वामी ग्रह, देवता और आध्यात्मिक गुणधर्म जानें।',
    },
    cta: { en: 'Explore Nakshatras', hi: 'नक्षत्र देखें' },
  },
  {
    id: 'services',
    image: FEMALE_ASTROLOGER_PORTRAIT,
    route: ROUTES.services,
    sanskrit: 'व्यक्तिगत परामर्श',
    title: {
      en: 'Love Marriage & Kundli Guidance',
      hi: 'प्रेम विवाह एवं कुंडली परामर्श',
    },
    description: {
      en: 'Connect with Astro Bulbul Joshi for Kundli matching, relationship clarity, Tarot, Vastu, and shop Nazar protection.',
      hi: 'प्रेम विवाह समाधान, अष्टकूट मिलान, टैरो, वास्तु और दुकान रक्षा उपाय हेतु एस्ट्रो बुलबुल जोशी से जुड़ें।',
    },
    cta: { en: 'Talk to Bulbul Joshi', hi: 'बुलबुल जोशी से बात करें' },
  },
] as const;

export function UniversePage() {
  const { language, t } = useLanguage();
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useDocumentTitle(
    language === 'hi'
      ? 'वैदिक ब्रह्मांड एवं आध्यात्मिक दर्शन | DIVINE UNIVERSE'
      : 'Vedic Brahmand & Cosmic Heritage — DIVINE UNIVERSE',
    language === 'hi'
      ? 'प्राचीन वैदिक ब्रह्मांड विज्ञान, नवग्रह संतुलन और आत्म-शांति के मार्ग को शांत व सरल रूप में जानें।'
      : 'Explore the heritage of Vedic cosmology, planetary harmony, and timeless spiritual wisdom curated by Astro Bulbul Joshi.',
    { lang: language }
  );

  return (
    <div className="bg-[#FCF7ED]">
      <EditorialBanner
        kicker={language === 'hi' ? 'सूर्य सिद्धान्त · वैदिक ब्रह्मांड' : 'SURYA SIDDHANTA · VEDIC COSMOLOGY'}
        sanskrit="ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः"
        title={language === 'hi' ? 'वैदिक ब्रह्मांड एवं आध्यात्मिक दर्शन' : 'Vedic Brahmand & Cosmic Heritage'}
        description={
          language === 'hi'
            ? 'भारतीय ऋषियों द्वारा प्रतिपादित खगोल शास्त्र, नवग्रह मंडल, १२ राशियाँ, २७ नक्षत्र और नित्य पूजा-पाठ की दिव्य परंपरा को एक शांत व स्पष्ट स्वरूप में जानें।'
            : 'Experience the timeless harmony of Surya Siddhanta cosmology, Navagraha luminaries, twelve sidereal Rashis, and living Sanatan devotion in a calm, luminous editorial sanctuary.'
        }
        imageSrc="/src/assets/images/banner_cosmic_mandala_1797595530624.webp"
        imageAlt={
          language === 'hi'
            ? 'सुनहरा वैदिक सूर्य मंडल, नक्षत्र चक्र और अर्धचंद्र चित्रण'
            : 'Golden Vedic cosmic Surya mandala with planetary rings and botanical olive leaves'
        }
        imageCaption={
          language === 'hi'
            ? 'सूर्य सिद्धान्त · सृष्टि और काल चक्र का वैदिक दर्शन'
            : 'Surya Siddhanta · Sacred Order of Time & Consciousness'
        }
        isHindi={language === 'hi'}
        actions={
          <>
            <Button to={ROUTES.navagraha} variant="primary" size="lg">
              <span>{language === 'hi' ? 'नवग्रह मंडल देखें' : 'Explore Navagraha'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
            <Button to={ROUTES.sanatan} variant="secondary" size="lg">
              <Sparkles className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'ज्योतिष उपाय व मंत्र' : 'Readings & Mantras'}</span>
            </Button>
          </>
        }
      />

      {/* Editorial Photo Cards Directory */}
      <section className="py-9 sm:py-11 lg:py-20 bg-[#FCF7ED]">
        <Container className="space-y-12">
          <SectionHeading
            sanskritLabel="अखण्ड मण्डलाकारं व्याप्तं येन चराचरम्"
            kicker={language === 'hi' ? 'ब्रह्मांड के प्रमुख स्तंभ' : 'SACRED KNOWLEDGE CHAPTERS'}
            title={
              language === 'hi'
                ? 'वैदिक ज्योतिष और सनातन ज्ञान के मुख्य अंग'
                : 'Explore Every Pillar of Vedic Wisdom'
            }
            subtitle={
              language === 'hi'
                ? 'किसी भी विषय के कार्ड पर क्लिक कर ग्रह, राशि, नक्षत्र, पंचांग या व्यक्तिगत परामर्श पर जाएँ।'
                : 'Select any illuminated chapter below to explore planetary luminaries, zodiac wisdom, daily Panchang, or personal astrology guidance.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HERITAGE_CHAPTERS.map((chapter) => (
              <article
                key={chapter.id}
                className="group editorial-card rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#C89535]/70 transition-colors"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5ECDA]">
                    {!imgErrors[chapter.id] ? (
                      <img
                        src={chapter.image}
                        alt={t(chapter.title)}
                        width={1200}
                        height={670}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [chapter.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#F5ECDA] text-sm font-medium text-[#231936]">
                        {t(chapter.title)}
                      </div>
                    )}
                  </div>

                  <div className="p-6 pb-4">
                    <p className="font-sanskrit text-sm font-medium text-[#B85A14]">
                      {chapter.sanskrit}
                    </p>
                    <h3
                      className={`mt-2 text-xl font-semibold text-[#231936] group-hover:text-[#9A6E1C] transition-colors ${
                        language === 'hi' ? 'font-hindi leading-[1.35]' : 'font-editorial'
                      }`}
                    >
                      {t(chapter.title)}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm text-[#433A4B] leading-[1.68] ${
                        language === 'hi' ? 'font-hindi' : ''
                      }`}
                    >
                      {t(chapter.description)}
                    </p>
                  </div>
                </div>

                <div className="mx-6 mb-5 pt-4 border-t border-[#C89535]/20 flex items-center justify-end">
                  <Link
                    to={chapter.route}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#241937] hover:text-[#9A6E1C] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>{t(chapter.cta)}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Sacred Cosmology Summary Panel */}
          <div className="editorial-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E1C]">
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'काल गणना एवं ज्योतिष शास्त्र'
                    : 'VEDANGA JYOTISHA · SACRED TIMING'}
                </span>
              </div>
              <h3
                className={`text-xl sm:text-2xl font-semibold text-[#231936] ${
                  language === 'hi' ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {t(COSMIC_PILLARS[0].title)}
              </h3>
              <p
                className={`text-sm text-[#433A4B] leading-[1.7] ${
                  language === 'hi' ? 'font-hindi' : ''
                }`}
              >
                {t(COSMIC_PILLARS[0].summary)}
              </p>
            </div>

            <Button to={ROUTES.services} variant="primary" size="lg">
              <span>{language === 'hi' ? 'बुलबुल जोशी से परामर्श लें' : 'Consult Bulbul Joshi'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
