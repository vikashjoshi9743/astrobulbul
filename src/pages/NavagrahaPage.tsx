import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { NAVAGRAHA_LIST } from '@/src/data/navagrahaData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';

export function NavagrahaPage() {
  const { language, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(NAVAGRAHA_LIST[0].id);

  const activeGraha =
    NAVAGRAHA_LIST.find((g) => g.id === selectedId) ?? NAVAGRAHA_LIST[0];

  useDocumentTitle(
    language === 'hi' ? 'नवग्रह मंडल व ग्रह महत्व — ASTRO AARADHYA' : 'Navagraha Mandala & Planet Guide — ASTRO AARADHYA',
    language === 'hi'
      ? 'वैदिक ज्योतिष के नौ ग्रहों (सूर्य से केतु) का जीवन, प्रेम, विवाह व करियर पर प्रभाव जानें—सरल भाषा में एस्ट्रो आराध्या के साथ।'
      : 'Understand the nine Vedic planets (Navagraha) and how Surya, Chandra, Guru & Shukra guide love, marriage, peace, and career.',
    { lang: language }
  );

  return (
    <div className="bg-[#FCF7ED]">
      <EditorialBanner
        kicker={language === 'hi' ? 'ज्योतिष के नौ दिव्य ग्रह' : 'THE NINE VEDIC PLANETARY FORCES'}
        sanskrit="नवग्रह स्तोत्रम् · आदित्य सोमाय मङ्गलाय च"
        title={language === 'hi' ? 'नवग्रह मंडल एवं वैदिक उपाय' : 'Navagraha Mandala & Sacred Remedies'}
        description={
          language === 'hi'
            ? 'सूर्य से केतु तक सभी नौ ग्रहों का स्वरूप, बीज मंत्र, रत्न, वार और भारतीय परंपरा के प्रामाणिक शांति उपाय जानें।'
            : 'Select any of the nine Grahas to explore its presiding deity, Vedic Beeja Mantra, gemstone, and traditional Indian remedies.'
        }
        imageSrc="/src/assets/images/banner_navagraha_wheel_1797595529738.webp"
        imageAlt={
          language === 'hi'
            ? 'नौ ग्रहों का स्वर्णिम वैदिक नवग्रह चक्र चित्रण'
            : 'Golden Navagraha Mandala wheel with nine planetary emblems on warm cream parchment'
        }
        imageCaption={
          language === 'hi'
            ? 'नवग्रह मंडल · सूर्य, चन्द्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु व केतु'
            : 'Navagraha Mandala · Nine Luminaries of Vedic Astrology'
        }
        isHindi={language === 'hi'}
        actions={
          <Button to={ROUTES.services} variant="primary" size="lg">
            <span>{language === 'hi' ? 'ग्रह शांति परामर्श' : 'Book Graha Shanti'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Button>
        }
      />

      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED]">
        <Container>
          {/* Interactive 9-Graha Selector Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5 sm:gap-3">
            {NAVAGRAHA_LIST.map((graha) => {
              const isSelected = graha.id === activeGraha.id;
              return (
                <button
                  key={graha.id}
                  type="button"
                  onClick={() => setSelectedId(graha.id)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col items-center justify-center min-h-[92px] rounded-2xl p-3 border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#241937] border-[#241937] text-[#FCF7ED] shadow-[0_12px_28px_-12px_rgba(36,25,55,0.45)]'
                      : 'bg-[#FFFDF9] border-[#C89535]/30 hover:border-[#C89535] text-[#231936]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 rounded-full border border-[#C89535]/40 shrink-0"
                    style={{
                      background: `radial-gradient(circle at 35% 35%, #FFFFFF, ${graha.colorHex})`,
                    }}
                  />
                  <span
                    className={`mt-2 font-sanskrit text-xs font-medium ${
                      isSelected ? 'text-[#E8C988]' : 'text-[#B85A14]'
                    }`}
                  >
                    {graha.sanskrit}
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] sm:text-xs font-medium text-center leading-tight ${
                      isSelected ? 'text-[#FCF7ED]' : 'text-[#231936]'
                    }`}
                  >
                    {t(graha.name).split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Graha Spotlight Card */}
          <div className="mt-8 editorial-card rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Editorial Graha Medallion Card */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-[#C89535]/30 bg-[#F7EFE1] py-8 px-6 text-center">
                <div className="relative flex items-center justify-center h-40 w-40 sm:h-44 sm:w-44 rounded-full border border-dashed border-[#C89535]/55 bg-[#FCF7ED]">
                  <div
                    aria-hidden="true"
                    className="h-24 w-24 sm:h-28 sm:w-28 rounded-full shadow-lg border border-[#C89535]/40"
                    style={{
                      background: `radial-gradient(circle at 32% 30%, #FFF9EE 0%, ${activeGraha.colorHex} 68%, #241937 100%)`,
                    }}
                  />
                </div>
                <p className="mt-4 font-sanskrit text-xl font-medium text-[#B85A14]">
                  {activeGraha.sanskrit}
                </p>
                <p className="mt-1 text-xs font-medium text-[#433A4B]">
                  {t(activeGraha.astronomicalRole)}
                </p>
              </div>

              {/* Detailed Graha Wisdom */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h2
                    className={`w-fit max-w-full text-2xl sm:text-3xl font-semibold title-royal-gradient pb-1 ${
                      language === 'hi' ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(activeGraha.name)}
                  </h2>
                  <p
                    className={`mt-3 text-sm sm:text-base text-[#433A4B] leading-[1.75] ${
                      language === 'hi' ? 'font-hindi' : ''
                    }`}
                  >
                    {t(activeGraha.description)}
                  </p>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#C89535]/20 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                      {language === 'hi' ? 'अधिष्ठाता देवता' : 'Presiding Deity'}
                    </p>
                    <p className="mt-1 font-medium text-[#231936]">{t(activeGraha.deity)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                      {language === 'hi' ? 'शुभ वार' : 'Sacred Weekday'}
                    </p>
                    <p className="mt-1 font-medium text-[#231936]">{t(activeGraha.day)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                      {language === 'hi' ? 'ग्रह रत्न' : 'Vedic Gemstone'}
                    </p>
                    <p className="mt-1 font-medium text-[#231936]">{t(activeGraha.gemstone)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                      {language === 'hi' ? 'तत्व (महाभूत)' : 'Elemental Nature'}
                    </p>
                    <p className="mt-1 font-medium text-[#231936]">{t(activeGraha.element)}</p>
                  </div>
                </div>

                {/* Beeja Mantra & Upaya */}
                <div className="rounded-xl border border-[#C89535]/30 bg-[#F7EFE1] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                    <Sparkles className="w-3.5 h-3.5 text-[#B85A14]" aria-hidden="true" />
                    <span>{language === 'hi' ? 'वैदिक बीज मंत्र' : 'Vedic Beeja Mantra'}</span>
                  </div>
                  <p className="font-sanskrit text-base sm:text-lg font-medium text-[#231936] leading-relaxed">
                    {activeGraha.beejaMantra}
                  </p>
                  <p className="pt-2 border-t border-[#C89535]/20 text-xs sm:text-sm text-[#433A4B]">
                    <strong className="text-[#9A6E1C] font-semibold">
                      {language === 'hi' ? 'शांति उपाय: ' : 'Traditional Remedy: '}
                    </strong>
                    {t(activeGraha.remedy)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
