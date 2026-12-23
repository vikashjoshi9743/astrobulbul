import { useState, type FormEvent } from 'react';
import { ArrowRight, Calendar, Heart, Lock, MessageCircle, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { WomenSafeSpaceSection } from '@/src/components/common/WomenSafeSpaceSection';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { LOVE_SCENARIOS, MOOLANK_TRAITS } from '@/src/data/womenSanctuaryData';
import { CompatibilityPreviewSection } from '@/src/features/home/CompatibilityPreviewSection';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

function reduceToSingleDigit(num: number): number {
  let n = Math.abs(num);
  while (n > 9) {
    n = String(n)
      .split('')
      .reduce((acc, d) => acc + Number(d), 0);
  }
  return n === 0 ? 1 : n;
}

function getMoolankFromDate(dateStr: string): number | null {
  if (!dateStr) return null;
  const parts = dateStr.split('-');
  if (parts.length !== 3) return null;
  const day = Number(parts[2]);
  if (!day || Number.isNaN(day)) return null;
  return reduceToSingleDigit(day);
}

function getPairHarmony(a: number, b: number): { score: number; noteEn: string; noteHi: string } {
  const friendlyPairs = new Set(['1-2', '1-3', '1-5', '1-9', '2-6', '2-7', '3-6', '3-9', '4-5', '4-6', '4-8', '5-6', '5-8', '6-8', '6-9', '7-9']);
  const pair = a < b ? `${a}-${b}` : `${b}-${a}`;
  if (a === b) {
    return {
      score: 86,
      noteEn: 'Mirror souls—deep understanding comes naturally, just keep healthy balance during ego moods.',
      noteHi: 'समान स्वभाव—एक-दूसरे की भावनाओं को गहराई से समझते हैं, बस धैर्य और संवाद बनाए रखें।',
    };
  }
  if (friendlyPairs.has(pair)) {
    return {
      score: 91,
      noteEn: 'Naturally supportive Moolank energy—strong friendship, emotional comfort, and long-term growth.',
      noteHi: 'सहयोगी मूलांक युग्म—अच्छी मित्रता, भावनात्मक सुरक्षा और दीर्घकालिक सामंजस्य का शुभ संकेत।',
    };
  }
  return {
    score: 76,
    noteEn: 'Growth-oriented pairing—different rhythms teach balance; checking full birth-chart D9 gives real clarity.',
    noteHi: 'संतुलन सिखाने वाला संबंध—अलग स्वभाव से समझ बढ़ती है; वास्तविक जन्म कुंडली नवांश मिलान उपयोगी रहेगा।',
  };
}

export function LoveMatchPage() {
  const { language, t } = useLanguage();
  const [dobA, setDobA] = useState('');
  const [dobB, setDobB] = useState('');
  const [numError, setNumError] = useState<string | null>(null);
  const [pairResult, setPairResult] = useState<{ a: number; b: number } | null>(null);

  useDocumentTitle(
    language === 'hi'
      ? 'गुण मिलान, प्रेम सामंजस्य व मूलांक जांच — एस्ट्रो बुलबुल जोशी'
      : 'Love Match, 36-Guna & Moolank Check — Astro Bulbul Joshi',
    language === 'hi'
      ? 'भय-मुक्त वैदिक गुण मिलान और मूलांक प्रेम सामंजस्य जांचें। जानें क्यों सिर्फ मांगलिक लेबल अच्छे रिश्ते को नहीं रोकता।'
      : 'Check love compatibility with Moolank & calm 36-Guna guidance by Astro Bulbul Joshi. Honest Navamsha matching so Manglik labels never stall true love.',
    { lang: language }
  );

  const handleMoolankCheck = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const numA = getMoolankFromDate(dobA);
    const numB = getMoolankFromDate(dobB);
    if (!numA || !numB) {
      setNumError(
        language === 'hi'
          ? 'कृपया अपनी और साथी की जन्म तिथि चुनें।'
          : 'Please select both birth dates to calculate your Moolank harmony.'
      );
      return;
    }
    setNumError(null);
    setPairResult({ a: numA, b: numB });
  };

  const harmony = pairResult ? getPairHarmony(pairResult.a, pairResult.b) : null;

  const waMoolankUrl = buildWhatsAppUrl(
    pairResult
      ? `Namaste Bulbul Joshi Ji, I checked Moolank Love Harmony (My DOB: ${dobA} [Moolank ${pairResult.a}], Partner DOB: ${dobB} [Moolank ${pairResult.b}]). Can I book a private love compatibility reading?`
      : 'Namaste Bulbul Joshi Ji, I would like a private love compatibility & relationship clarity reading.'
  );

  return (
    <div className="bg-[#FCF7ED]">
      {/* 0. Compact Top Brand Banner (matches About, Contact & Booking sizing & seamless blend) */}
      <section
        aria-label={
          language === 'hi'
            ? 'एस्ट्रो बुलबुल जोशी — प्रेम मिलान बैनर'
            : 'Astro Bulbul Joshi — Love Match Banner'
        }
        className="relative w-full overflow-hidden border-b border-[#C89535]/25 bg-gradient-to-r from-[#FBF4E4] via-[#F2E9F7] to-[#EDE0C9]"
      >
        <button
          type="button"
          onClick={() => {
            document.getElementById('compatibility-preview')?.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label={
            language === 'hi'
              ? 'प्रेम सामंजस्य व गुण मिलान जाँचें'
              : 'Get Your Love Compatibility — Jump to Compatibility Tool'
          }
          className="group block relative w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C89535]"
        >
          <div className="relative flex w-full items-center justify-center max-h-[160px] sm:max-h-[220px] md:max-h-[260px] lg:max-h-[300px] overflow-hidden">
            <img
              src="/assets/aistudio/Love_Match__Cosmic_Romance_a1dffc9a.png"
              alt=""
              aria-hidden="true"
              width={2048}
              height={768}
              decoding="async"
              className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-60 select-none"
            />
            <img
              src="/assets/aistudio/Love_Match__Cosmic_Romance_a1dffc9a.png"
              alt={
                language === 'hi'
                  ? 'एस्ट्रो बुलबुल जोशी — लव मैच और वैदिक प्रेम सामंजस्य'
                  : 'Astro Bulbul Joshi — Love Match: Find Your Perfect Partner with Astrology'
              }
              width={2048}
              height={768}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="relative z-10 w-auto max-w-full h-auto max-h-[160px] sm:h-[220px] sm:max-h-[220px] md:h-[260px] md:max-h-[260px] lg:h-[300px] lg:max-h-[300px] object-contain object-center select-none transition-transform duration-500 ease-out group-hover:scale-[1.01] sm:[mask-image:linear-gradient(90deg,transparent_0%,black_9%,black_91%,transparent_100%)] sm:[-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_9%,black_91%,transparent_100%)]"
            />
          </div>
        </button>
      </section>

      <EditorialBanner
        breadcrumbs={[
          { label: language === 'hi' ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: language === 'hi' ? 'गुण मिलान' : 'Love Match' },
        ]}
        kicker={language === 'hi' ? 'केवल महिलाओं हेतु · प्रेम व सामंजस्य केंद्र' : 'WOMEN-ONLY LOVE & COMPATIBILITY HUB'}
        sanskrit="शुक्र · चंद्र · नवांश एवं मूलांक मिलान"
        title={
          language === 'hi'
            ? 'प्रेम सामंजस्य, गुण मिलान और हृदय की सच्ची स्पष्टता'
            : 'Love Compatibility & Honest Heart Clarity'
        }
        description={
          language === 'hi'
            ? 'त्वरित नाम व मूलांक मिलान देखें, और ब्रेकअप, नो-कॉन्टैक्ट, प्रेम विवाह सहमति या मांगलिक चिंता पर बिना किसी झिझक के गोपनीय मार्गदर्शन पाएँ।'
            : 'Check your quick 36-Guna preview and Birth-Date Moolank harmony below—built privately for women seeking honest clarity on love, breakups, and marriage.'
        }
        imageSrc="/src/assets/images/love_marriage_emotional_1797834508760.webp"
        imageAlt={
          language === 'hi'
            ? 'स्नेह और विश्वास के साथ एक-दूसरे का हाथ थामे खुशहाल भारतीय जोड़ा'
            : 'Happy young Indian couple gently holding hands in warm golden-hour sunlight'
        }
        imageAspect="fourThree"
        imageCaption={
          language === 'hi'
            ? 'पूर्ण गोपनीय · झूठी उम्मीद नहीं, सच्चा मार्गदर्शन'
            : '100% Private · Zero False Promises, Honest Timing'
        }
        isHindi={language === 'hi'}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={waMoolankUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'WhatsApp पर मिलान पूछें' : 'Ask Bulbul Joshi on WhatsApp'}</span>
            </a>
            <Button to={`${ROUTES.booking}?service=love-marriage`} variant="secondary" size="lg">
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'निजी कॉल बुक करें' : 'Book Love Reading'}</span>
            </Button>
          </div>
        }
      />

      <EmotionalMessageBanner variant="loveMatch" />

      {/* 1. Reuse Interactive 36-Guna Name Harmony Preview */}
      <CompatibilityPreviewSection hideFullPageLink />

      {/* 2. Birth-Date Moolank (Numerology) Love Harmony Check */}
      <section
        aria-labelledby="moolank-match-heading"
        className="py-8 sm:py-10 bg-[#F7EFE1] border-b border-[#C89535]/25"
      >
        <Container>
          <div className="editorial-card rounded-2xl p-6 sm:p-8 lg:p-10 bg-[#FFFDF9] border-[#C89535]/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E1C]">
                  <Sparkles className="w-3.5 h-3.5 text-[#B85A14]" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'जन्म समय आवश्यक नहीं · अंकज्योतिष'
                      : 'NO BIRTH TIME NEEDED · NUMEROLOGY'}
                  </span>
                </p>
                <h2
                  id="moolank-match-heading"
                  className={`text-2xl sm:text-3xl font-semibold text-[#231936] leading-tight ${
                    language === 'hi' ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {language === 'hi'
                    ? 'जन्म तिथि से मूलांक प्रेम ऊर्जा जानें'
                    : 'Birth-Date Moolank Love Check'}
                </h2>
                <p className="text-sm text-[#433A4B] leading-[1.68]">
                  {language === 'hi'
                    ? 'यदि आपको साथी का सही जन्म समय नहीं पता है, तो केवल जन्म तिथि से दोनों की स्वाभाविक ऊर्जा और संबंध की शक्ति देखें।'
                    : 'Don’t know his exact birth time? Use just both birth dates to see each ruling planet and how your hearts naturally balance.'}
                </p>
                <p className="pt-1 flex items-center gap-1.5 text-xs font-medium text-[#1B6B46]">
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'कोई डेटा सहेजा नहीं जाता · १००% निजी जाँच'
                      : 'Nothing is saved · Instant private browser check'}
                  </span>
                </p>
              </div>

              <div className="lg:col-span-7">
                {pairResult && harmony ? (
                  <div className="rounded-2xl border border-[#C89535]/35 bg-[#F7EFE1] p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#C89535]/20">
                      <div className="flex items-center gap-3">
                        <Heart className="w-6 h-6 text-[#B85A14] fill-[#B85A14]/20 shrink-0" aria-hidden="true" />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                            {language === 'hi' ? 'मूलांक सामंजस्य परिणाम' : 'Moolank Pairing Result'}
                          </p>
                          <h3 className="font-editorial text-2xl font-semibold text-[#231936] tabular-nums">
                            {pairResult.a} &amp; {pairResult.b}
                          </h3>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-editorial text-3xl font-semibold text-[#231936] tabular-nums leading-none">
                          {harmony.score}%
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#1B6B46]">
                          {language === 'hi' ? 'प्राकृतिक संतुलन' : 'Natural Flow'}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-[#352C40] leading-[1.68]">
                      {language === 'hi' ? harmony.noteHi : harmony.noteEn}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { label: language === 'hi' ? 'आपका मूलांक' : 'Your Moolank', num: pairResult.a },
                        { label: language === 'hi' ? 'साथी का मूलांक' : 'Partner’s Moolank', num: pairResult.b },
                      ].map((item) => {
                        const trait = MOOLANK_TRAITS[item.num];
                        return (
                          <div
                            key={item.label}
                            className="rounded-xl border border-[#C89535]/25 bg-[#FFFDF9] p-4 space-y-1.5"
                          >
                            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                              {item.label} · {item.num}
                            </p>
                            <p className="text-sm font-semibold text-[#231936]">
                              {t(trait.planet)}
                            </p>
                            <p className="text-xs text-[#433A4B]">{t(trait.vibe)}</p>
                            <p className="text-xs text-[#1B6B46] font-medium pt-1">
                              {t(trait.strength)}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <a
                        href={waMoolankUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {language === 'hi' ? 'WhatsApp पर गहराई से पूछें' : 'Ask Bulbul Joshi About This Match'}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setPairResult(null)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 text-xs font-semibold text-[#433A4B] hover:text-[#231936] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{language === 'hi' ? 'बदलकर देखें' : 'Check Another Date'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleMoolankCheck}
                    noValidate
                    className="rounded-2xl border border-[#C89535]/30 bg-[#F7EFE1] p-6 space-y-4"
                  >
                    {numError && (
                      <p
                        role="alert"
                        className="rounded-lg border border-[#B85A14]/40 bg-[#FFFDF9] px-3.5 py-2 text-xs font-medium text-[#231936]"
                      >
                        {numError}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="moolank-dob-a"
                          className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A6E1C] mb-1.5"
                        >
                          {language === 'hi' ? 'आपकी जन्म तिथि' : 'Your Date of Birth'}
                        </label>
                        <input
                          id="moolank-dob-a"
                          type="date"
                          value={dobA}
                          onChange={(e) => setDobA(e.target.value)}
                          className="w-full min-h-[46px] rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] px-4 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="moolank-dob-b"
                          className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A6E1C] mb-1.5"
                        >
                          {language === 'hi' ? 'साथी की जन्म तिथि' : 'Partner’s Date of Birth'}
                        </label>
                        <input
                          id="moolank-dob-b"
                          type="date"
                          value={dobB}
                          onChange={(e) => setDobB(e.target.value)}
                          className="w-full min-h-[46px] rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] px-4 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-sm font-medium transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-[#E8C988]" aria-hidden="true" />
                      <span>
                        {language === 'hi' ? 'मूलांक सामंजस्य देखें' : 'Calculate Moolank Harmony'}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. 6 Real Love & Relationship Scenarios Women Ask Most */}
      <section className="py-9 sm:py-12 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="space-y-10">
          <SectionHeading
            sanskritLabel="नारी मन की सबसे आम उलझनें"
            kicker={language === 'hi' ? 'आपकी स्थिति से जुड़ा समाधान' : 'REAL QUESTIONS WOMEN BRING HERE'}
            title={
              language === 'hi'
                ? 'चाहे सवाल कोई भी हो—यहाँ हर भावना का सम्मान होता है'
                : 'Whatever Your Heart Is Carrying, You Are Not Alone'
            }
            subtitle={
              language === 'hi'
                ? 'अपनी वर्तमान परिस्थिति चुनें और सीधे एस्ट्रो बुलबुल जोशी से शांत, गोपनीय मार्गदर्शन पाएँ।'
                : 'Choose the relationship situation that feels closest to yours to book a private session or message on WhatsApp.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOVE_SCENARIOS.map((item, idx) => {
              const scenarioPhotos = [
                '/src/assets/images/love_marriage_emotional_1797834508760.webp',
                '/src/assets/images/breakup_healing_emotional_1797834507977.webp',
                '/src/assets/images/married_life_harmony_1797834507383.webp',
                '/src/assets/images/vivah_milan_emotional_1797834508556.webp',
                '/src/assets/images/sub_long_distance_love_1797851343783.webp',
                '/src/assets/images/sub_marriage_delay_hope_1797851345521.webp',
              ];
              const photoSrc = scenarioPhotos[idx % scenarioPhotos.length];

              return (
              <article
                key={item.id}
                className="editorial-card group rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 hover:border-[#C89535]/75 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F5ECDA]">
                    <img
                      src={photoSrc}
                      alt={t(item.title)}
                      width={1200}
                      height={896}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B85A14]">
                    {t(item.tag)}
                  </p>
                  <h3
                    className={`text-xl font-semibold text-[#231936] leading-snug ${
                      language === 'hi' ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(item.title)}
                  </h3>
                  <p className="text-sm italic text-[#9A6E1C] leading-[1.6]">
                    {t(item.question)}
                  </p>
                  <p className="text-sm text-[#433A4B] leading-[1.68]">{t(item.insight)}</p>
                </div>

                <div className="pt-4 border-t border-[#C89535]/20 flex flex-wrap items-center justify-between gap-2.5">
                  <Button
                    to={`${ROUTES.booking}?service=${item.serviceId}`}
                    variant="primary"
                    size="md"
                  >
                    <span>{t(item.ctaLabel)}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Button>
                  <a
                    href={buildWhatsAppUrl(
                      `Namaste Bulbul Joshi Ji, I need private guidance about: ${item.title.en}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[38px] text-xs font-semibold text-[#1B6B46] hover:text-[#155739]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
              );
            })}
          </div>
        </Container>
      </section>

      <WomenSafeSpaceSection />
    </div>
  );
}
