import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Heart, MessageCircle, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

interface MatchResult {
  nameA: string;
  nameB: string;
  gunaScore: number;
  percent: number;
  emotional: number;
  communication: number;
  trust: number;
}

function computePreviewMatch(a: string, b: string): MatchResult {
  const combined = `${a.trim().toLowerCase()}|${b.trim().toLowerCase()}`;
  const reverse = `${b.trim().toLowerCase()}|${a.trim().toLowerCase()}`;
  const canonical = combined < reverse ? combined : reverse;
  let hash = 2166136261;
  for (let i = 0; i < canonical.length; i += 1) {
    hash ^= canonical.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const positive = Math.abs(hash);
  // Realistic warm range between 19 and 34 out of 36
  const gunaScore = 19 + (positive % 16);
  const percent = Math.round((gunaScore / 36) * 100);
  const emotional = 64 + (positive % 31);
  const communication = 60 + ((positive >> 4) % 34);
  const trust = 66 + ((positive >> 8) % 29);

  return {
    nameA: a.trim(),
    nameB: b.trim(),
    gunaScore,
    percent,
    emotional,
    communication,
    trust,
  };
}

interface CompatibilityPreviewSectionProps {
  hideFullPageLink?: boolean;
}

export function CompatibilityPreviewSection({
  hideFullPageLink = false,
}: CompatibilityPreviewSectionProps = {}) {
  const { language } = useLanguage();
  const [nameA, setNameA] = useState('');
  const [nameB, setNameB] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MatchResult | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!nameA.trim() || !nameB.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया दोनों नाम लिखें ताकि त्वरित मिलान दिखाया जा सके।'
          : 'Please enter both names to preview your harmony score.'
      );
      return;
    }
    setError(null);
    setResult(computePreviewMatch(nameA, nameB));
  };

  const getVerdict = (score: number) => {
    if (score >= 29) {
      return language === 'hi'
        ? 'उत्कृष्ट आत्मीयता और दीर्घकालिक सामंजस्य का सुंदर संकेत।'
        : 'Strong emotional warmth and promising long-term harmony potential.';
    }
    if (score >= 24) {
      return language === 'hi'
        ? 'अच्छा संतुलन—स्पष्ट संवाद और समझ से संबंध और गहरा होता है।'
        : 'Balanced connection—open communication and timing deepen mutual trust.';
    }
    return language === 'hi'
      ? 'मिश्रित संकेत—वास्तविक नवांश और दशा मिलान से सही दिशा जानना उपयोगी रहेगा।'
      : 'Mixed energy—a full birth-chart & Navamsha reading will reveal the best path forward.';
  };

  const whatsappMatchUrl = buildWhatsAppUrl(
    result
      ? `Namaste Aaradhya Ji, I tried the fun name harmony preview for ${result.nameA} & ${result.nameB} (Fun preview: ${result.gunaScore}/36 — not a real Kundli match). I would like a real birth-chart 36-Guna Kundli matching.`
      : 'Namaste Aaradhya Ji, I would like a real 36-Guna Kundli matching session using birth details.'
  );

  return (
    <section
      id="compatibility-preview"
      aria-labelledby="compat-heading"
      className="py-8 sm:py-10 bg-[#FCF7ED] border-b border-[#C89535]/25"
    >
      <Container>
        <div className="editorial-card rounded-2xl p-6 sm:p-8 lg:p-10 bg-[#FFFDF9] border-[#C89535]/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Heading */}
            <div className="lg:col-span-5 space-y-3">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E1C]">
                <Heart className="w-3.5 h-3.5 text-[#B85A14] fill-[#B85A14]/20" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'मनोरंजक नाम झलक · वास्तविक कुंडली मिलान नहीं'
                    : 'Fun Name Preview · Not a Real Kundli Match'}
                </span>
              </p>
              <h2
                id="compat-heading"
                className={`w-fit max-w-full text-2xl sm:text-3xl font-semibold title-royal-gradient leading-tight pb-1 ${
                  language === 'hi' ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {language === 'hi'
                  ? 'केवल नाम से एक मनोरंजक प्रेम झलक देखें'
                  : 'Try a Fun Name Harmony Preview'}
              </h2>
              <p className="text-sm text-[#433A4B] leading-[1.68]">
                {language === 'hi'
                  ? 'यह केवल मनोरंजन के लिए नाम-आधारित मज़ेदार झलक है—यह वास्तविक वैदिक ३६ गुण अष्टकूट मिलान नहीं है। सच्चे कुंडली मिलान के लिए दोनों की सही जन्म तिथि, समय व स्थान आवश्यक होता है।'
                  : 'This is a lighthearted, fun name-based preview for entertainment only—not a genuine Vedic 36-Guna Ashtakoota Kundli calculation. Real birth-chart matching requires exact date, time, and place of birth.'}
              </p>
              {!hideFullPageLink && (
                <Link
                  to={ROUTES.loveMatch}
                  className="inline-flex items-center gap-1.5 min-h-[36px] py-1.5 text-xs sm:text-sm font-semibold text-[#9A6E1C] hover:text-[#231936] underline-offset-4 hover:underline"
                >
                  <span>
                    {language === 'hi'
                      ? 'जन्म तिथि मूलांक मिलान व प्रेम मार्गदर्शिका देखें'
                      : 'Open Full Love Match & Moolank Tool'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>

            {/* Right Interactive Card */}
            <div className="lg:col-span-7">
              {result ? (
                <div className="rounded-2xl border border-[#C89535]/40 bg-[#F7EFE1] p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#C89535]/25">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B85A14]">
                        {language === 'hi'
                          ? 'मनोरंजक नाम झलक (असली कुंडली मिलान नहीं)'
                          : 'Fun Preview Only · Not Real Ashtakoota'}
                      </p>
                      <h3 className="mt-1 font-editorial text-xl sm:text-2xl font-semibold text-[#231936]">
                        {result.nameA}{' '}
                        <span className="text-[#B85A14]">&amp;</span>{' '}
                        {result.nameB}
                      </h3>
                    </div>

                    <div className="text-right">
                      <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#231936] leading-none tabular-nums">
                        {result.gunaScore}
                        <span className="text-lg text-[#9A6E1C]"> / 36</span>
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#1B6B46] tabular-nums">
                        {result.percent}% {language === 'hi' ? 'नाम झलक' : 'Fun Preview'}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#352C40] leading-[1.65]">
                    {getVerdict(result.gunaScore)}
                  </p>

                  {/* Mini Progress Bars */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        label: language === 'hi' ? 'भावनात्मक जुड़ाव' : 'Emotional Bond',
                        val: result.emotional,
                      },
                      {
                        label: language === 'hi' ? 'आपसी संवाद' : 'Communication',
                        val: result.communication,
                      },
                      {
                        label: language === 'hi' ? 'विश्वास व स्थिरता' : 'Trust & Stability',
                        val: result.trust,
                      },
                    ].map((metric) => (
                      <div key={metric.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-medium text-[#231936]">
                          <span>{metric.label}</span>
                          <span className="tabular-nums text-[#9A6E1C]">{metric.val}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#E8DCC5] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#C89535]"
                            style={{ width: `${metric.val}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <a
                      href={whatsappMatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {language === 'hi' ? 'सटीक मिलान WhatsApp पर पाएँ' : 'Get Real Match on WhatsApp'}
                      </span>
                    </a>

                    <Button to={`${ROUTES.booking}?service=vivah-milan`} variant="primary" size="md">
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{language === 'hi' ? 'मिलान बुक करें' : 'Book Matching'}</span>
                    </Button>

                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setNameA('');
                        setNameB('');
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 text-xs font-semibold text-[#433A4B] hover:text-[#231936] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{language === 'hi' ? 'फिर से जाँचें' : 'Check Again'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#C89535]/30 bg-[#F7EFE1] p-6 space-y-4"
                >
                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#B85A14]/40 bg-[#FFFDF9] px-3.5 py-2 text-xs font-medium text-[#231936]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="compat-name-a"
                        className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A6E1C] mb-1.5"
                      >
                        {language === 'hi' ? 'आपका नाम' : 'Your Name'}
                      </label>
                      <input
                        id="compat-name-a"
                        type="text"
                        value={nameA}
                        onChange={(e) => setNameA(e.target.value)}
                        placeholder={language === 'hi' ? 'उदा. प्रिया' : 'e.g., Priya'}
                        className="w-full min-h-[46px] rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178]/70 focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="compat-name-b"
                        className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A6E1C] mb-1.5"
                      >
                        {language === 'hi' ? 'साथी का नाम' : 'Partner’s Name'}
                      </label>
                      <input
                        id="compat-name-b"
                        type="text"
                        value={nameB}
                        onChange={(e) => setNameB(e.target.value)}
                        placeholder={language === 'hi' ? 'उदा. आरव' : 'e.g., Aarav'}
                        className="w-full min-h-[46px] rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178]/70 focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] max-w-full px-4 sm:px-6 py-2.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-sm font-medium text-center shadow-[0_10px_24px_-12px_rgba(36,25,55,0.45)] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap"
                    >
                      <Sparkles className="w-4 h-4 text-[#E8C988] shrink-0" aria-hidden="true" />
                      <span>
                        {language === 'hi' ? 'मनोरंजक झलक देखें' : 'See Fun Preview'}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>

                    <p className="text-[11px] text-[#6E6178]">
                      {language === 'hi'
                        ? '* केवल मनोरंजक नाम झलक। यह वास्तविक वैदिक ३६ गुण मिलान नहीं है—सच्चे मिलान के लिए जन्म तिथि व समय आवश्यक है।'
                        : '* Entertainment preview only—not a genuine 36-Guna Kundli calculation. Real matching requires birth date, time & place.'}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
