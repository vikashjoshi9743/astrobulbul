import { useMemo, useState } from 'react';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { RASHIS_LIST, type RashiElement } from '@/src/data/rashisData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

type FilterType = 'all' | RashiElement;

const ELEMENT_FILTERS: Array<{ id: FilterType; en: string; hi: string }> = [
  { id: 'all', en: 'All 12 Rashis', hi: 'सभी १२ राशियाँ' },
  { id: 'fire', en: 'Agni (Fire)', hi: 'अग्नि तत्व' },
  { id: 'earth', en: 'Prithvi (Earth)', hi: 'पृथ्वी तत्व' },
  { id: 'air', en: 'Vayu (Air)', hi: 'वायु तत्व' },
  { id: 'water', en: 'Jala (Water)', hi: 'जल तत्व' },
];

export function RashisPage() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<FilterType>('all');

  useDocumentTitle(
    language === 'hi' ? 'द्वादश राशियाँ व स्वभाव — DIVINE UNIVERSE' : '12 Vedic Rashis & Zodiac Guide — DIVINE UNIVERSE',
    language === 'hi'
      ? 'मेष से मीन तक 12 वैदिक राशियों के गुण, तत्व, स्वामी ग्रह और संबंध स्वभाव को सरल हिंदी व अंग्रेज़ी में समझें।'
      : 'Explore the 12 Vedic Rashis (Mesha to Meena), ruling planets, elements, and emotional relationship traits in English & Hindi.',
    { lang: language }
  );

  const visibleRashis = useMemo(() => {
    if (filter === 'all') return RASHIS_LIST;
    return RASHIS_LIST.filter((r) => r.element === filter);
  }, [filter]);

  return (
    <div className="bg-[#FCF7ED]">
      <EditorialBanner
        kicker={language === 'hi' ? 'वैदिक राशि मंडल' : 'SIDEREAL VEDIC ZODIAC'}
        sanskrit="द्वादश राशियाँ · निरयण चक्र"
        title={language === 'hi' ? 'द्वादश राशियाँ एवं पंचतत्व गुण' : 'The Twelve Rashis & Elemental Wisdom'}
        description={
          language === 'hi'
            ? 'मेष से मीन तक सभी १२ राशियों के स्वामी ग्रह, तत्व, शुभ दिन, रंग और आध्यात्मिक स्वभाव को जानें।'
            : 'Filter by Pancha Mahabhuta element to inspect each Rashi’s planetary ruler, modality, auspicious day, and spiritual essence.'
        }
        imageSrc="/src/assets/images/banner_zodiac_rashis_1797595529510.webp"
        imageAlt={
          language === 'hi'
            ? 'बारह वैदिक राशियों का सुनहरा चक्र एवं पत्तियाँ'
            : 'Embossed golden twelve Rashi zodiac mandala on warm ivory background'
        }
        imageCaption={
          language === 'hi'
            ? 'मेष से मीन · पंच महाभूत एवं राशि स्वभाव'
            : 'Mesha to Meena · Sidereal Houses & Pancha Mahabhuta'
        }
        isHindi={language === 'hi'}
      />

      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED]">
        <Container>
          {/* Element Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2.5">
            {ELEMENT_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                aria-pressed={filter === tab.id}
                className={`min-h-[42px] px-5 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#241937] text-[#FCF7ED] border border-[#241937]'
                    : 'bg-[#FFFDF9] text-[#231936] border border-[#C89535]/45 hover:bg-[#F5EAD5]'
                }`}
              >
                {language === 'hi' ? tab.hi : tab.en}
              </button>
            ))}
          </div>

          {/* 12 Rashis Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {visibleRashis.map((rashi) => (
              <article
                key={rashi.id}
                className="editorial-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#C89535]/70 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sanskrit text-xs font-semibold text-[#B85A14] tabular-nums">
                      {String(rashi.number).padStart(2, '0')} · {rashi.sanskrit}
                    </span>
                    <span
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F7EFE1] border border-[#C89535]/35 text-lg text-[#9A6E1C]"
                      aria-hidden="true"
                    >
                      {rashi.symbol}
                    </span>
                  </div>

                  <h2
                    className={`mt-3 text-xl font-semibold text-[#231936] ${
                      language === 'hi' ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(rashi.name)}
                  </h2>

                  <p
                    className={`mt-2.5 text-sm text-[#433A4B] leading-[1.68] ${
                      language === 'hi' ? 'font-hindi' : ''
                    }`}
                  >
                    {t(rashi.essence)}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#C89535]/20 grid grid-cols-2 gap-y-2 gap-x-3 text-xs">
                  <div>
                    <span className="text-[#6E6178]">
                      {language === 'hi' ? 'स्वामी: ' : 'Ruler: '}
                    </span>
                    <span className="font-medium text-[#9A6E1C]">{t(rashi.ruler)}</span>
                  </div>
                  <div>
                    <span className="text-[#6E6178]">
                      {language === 'hi' ? 'तत्व: ' : 'Element: '}
                    </span>
                    <span className="font-medium text-[#231936]">{t(rashi.elementLabel)}</span>
                  </div>
                  <div>
                    <span className="text-[#6E6178]">
                      {language === 'hi' ? 'शुभ वार: ' : 'Day: '}
                    </span>
                    <span className="font-medium text-[#231936]">{t(rashi.luckyDay)}</span>
                  </div>
                  <div>
                    <span className="text-[#6E6178]">
                      {language === 'hi' ? 'रंग: ' : 'Color: '}
                    </span>
                    <span className="font-medium text-[#231936]">{t(rashi.luckyColor)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
