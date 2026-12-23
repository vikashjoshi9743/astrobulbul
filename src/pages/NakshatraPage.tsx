import { useMemo, useState } from 'react';
import { Search, Star } from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { NAKSHATRAS_LIST } from '@/src/data/nakshatraData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function NakshatraPage() {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [rulerFilter, setRulerFilter] = useState('all');

  useDocumentTitle(
    language === 'hi' ? '२७ नक्षत्र मंडल व विवाह महत्व — DIVINE UNIVERSE' : '27 Nakshatras & Vedic Birth Stars — DIVINE UNIVERSE',
    language === 'hi'
      ? 'वैदिक ज्योतिष के 27 जन्म नक्षत्रों, उनके स्वामी ग्रहों और प्रेम व विवाह अनुकूलता में उनकी भूमिका जानें।'
      : 'Discover the 27 Vedic lunar mansions (Nakshatras), ruling planets, and how birth stars shape emotional compatibility and timing.',
    { lang: language }
  );

  const rulers = useMemo(
    () => ['all', 'Ketu', 'Shukra', 'Surya', 'Chandra', 'Mangala', 'Rahu', 'Guru', 'Shani', 'Budha'],
    []
  );

  const filteredNakshatras = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NAKSHATRAS_LIST.filter((n) => {
      const matchesRuler = rulerFilter === 'all' || n.ruler.en === rulerFilter;
      if (!matchesRuler) return false;
      if (!q) return true;
      return (
        n.name.en.toLowerCase().includes(q) ||
        n.name.hi.includes(q) ||
        n.deity.en.toLowerCase().includes(q) ||
        n.deity.hi.includes(q) ||
        n.sanskrit.includes(q)
      );
    });
  }, [query, rulerFilter]);

  return (
    <div className="bg-[#FCF7ED]">
      <EditorialBanner
        kicker={language === 'hi' ? 'चंद्रमा के २७ पवित्र नक्षत्र' : '27 LUNAR MANSIONS & ASTERISMS'}
        sanskrit="सप्तविंशति नक्षत्र चक्रम्"
        title={language === 'hi' ? '२७ वैदिक नक्षत्र एवं देवता' : 'The 27 Nakshatras of Vedic Astrology'}
        description={
          language === 'hi'
            ? 'अश्विनी से रेवती तक प्रत्येक १३°२०′ नक्षत्र खंड के स्वामी ग्रह, अधिष्ठाता देव, प्रतीक और शुभ गुणधर्म खोजें।'
            : 'Search by Nakshatra or filter by Vimshottari Dasha ruler to explore all 27 lunar mansions from Ashwini to Revati.'
        }
        imageSrc="/src/assets/images/banner_zodiac_rashis_1797595529510.webp"
        imageAlt={
          language === 'hi'
            ? '२७ नक्षत्रों एवं राशियों का स्वर्णिम वैदिक मंडल'
            : 'Golden Nakshatra and zodiac mandala wheel on ivory parchment'
        }
        imageCaption={
          language === 'hi'
            ? 'अश्विनी से रेवती · विंशोत्तरी दशा स्वामी व देवता'
            : 'Ashwini to Revati · 27 Lunar Mansions & 108 Padas'
        }
        isHindi={language === 'hi'}
      />

      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED]">
        <Container>
          {/* Search & Ruler Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-sm">
              <Search
                className="w-4 h-4 text-[#9A6E1C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  language === 'hi' ? 'नक्षत्र या देवता खोजें...' : 'Search Nakshatra or deity...'
                }
                aria-label={language === 'hi' ? 'नक्षत्र खोजें' : 'Search Nakshatra'}
                className="w-full min-h-[44px] rounded-full border border-[#C89535]/45 bg-[#FFFDF9] pl-11 pr-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {rulers.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRulerFilter(r)}
                  aria-pressed={rulerFilter === r}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    rulerFilter === r
                      ? 'bg-[#241937] text-[#FCF7ED] border border-[#241937]'
                      : 'bg-[#FFFDF9] text-[#231936] border border-[#C89535]/35 hover:bg-[#F5EAD5]'
                  }`}
                >
                  {r === 'all' ? (language === 'hi' ? 'सभी' : 'All') : r}
                </button>
              ))}
            </div>
          </div>

          {/* 27 Nakshatra Grid */}
          {filteredNakshatras.length === 0 ? (
            <div className="mt-10 editorial-card rounded-2xl p-8 text-center text-sm text-[#433A4B]">
              {language === 'hi'
                ? 'इस खोज से मेल खाने वाला कोई नक्षत्र नहीं मिला।'
                : 'No Nakshatras match your search filter.'}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredNakshatras.map((nak) => (
                <article
                  key={nak.number}
                  className="editorial-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#C89535]/70 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-sanskrit font-semibold text-[#B85A14] tabular-nums">
                        #{String(nak.number).padStart(2, '0')} · {nak.sanskrit}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#9A6E1C]">
                        <Star className="w-3.5 h-3.5 fill-[#C89535] text-[#C89535]" aria-hidden="true" />
                        {t(nak.ruler)}
                      </span>
                    </div>

                    <h2
                      className={`mt-2.5 text-lg sm:text-xl font-semibold text-[#231936] ${
                        language === 'hi' ? 'font-hindi' : 'font-editorial'
                      }`}
                    >
                      {t(nak.name)}
                    </h2>

                    <p className="mt-1 text-xs font-medium text-[#6E6178] tabular-nums">{nak.span}</p>

                    <p
                      className={`mt-3 text-sm text-[#433A4B] leading-[1.68] ${
                        language === 'hi' ? 'font-hindi' : ''
                      }`}
                    >
                      {t(nak.quality)}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#C89535]/20 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#6E6178]">
                      {language === 'hi' ? 'देवता: ' : 'Deity: '}
                      <span className="font-medium text-[#231936]">{t(nak.deity)}</span>
                    </span>
                    <span className="font-medium text-[#9A6E1C]">{t(nak.symbol)}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
