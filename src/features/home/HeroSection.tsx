import { Award, Heart, MessageCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { FEMALE_ASTROLOGER_PORTRAIT } from '@/src/lib/brandAssets';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

export function HeroSection() {
  const { language } = useLanguage();

  const whatsappHref = buildWhatsAppUrl(
    language === 'hi'
      ? 'नमस्ते बुलबुल जोशी जी, मुझे अपनी कुंडली / प्रेम विवाह के विषय में परामर्श चाहिए।'
      : 'Namaste Bulbul Joshi Ji, I would like to book a personal astrology reading with you.'
  );

  return (
    <section
      id="meet-astrologer"
      aria-labelledby="meet-astrologer-heading"
      className="relative py-8 sm:py-10 border-b border-[#C89535]/25 bg-[#F7EFE1]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Left Column: Meet Female Astrologer Astro Bulbul Joshi */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#C89535]/75" />
              <p className="font-sanskrit text-sm text-[#B85A14] font-medium">
                {language === 'hi'
                  ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी · संस्थापक'
                  : 'Meet Your Astrologer · Astro Bulbul Joshi'}
              </p>
            </div>

            <h2
              id="meet-astrologer-heading"
              className={`mt-2.5 font-editorial font-semibold text-[#231936] tracking-[-0.015em] max-w-2xl ${
                language === 'hi'
                  ? 'font-hindi text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.24]'
                  : 'text-[clamp(1.8rem,3.1vw,2.75rem)] leading-[1.14]'
              }`}
            >
              {language === 'hi'
                ? 'सरल, गोपनीय और करुणामय वैदिक ज्योतिष मार्गदर्शन'
                : 'Warm, Honest Vedic Astrology Without Fear or Confusion'}
            </h2>

            <p
              className={`mt-3.5 text-sm sm:text-base text-[#433A4B] max-w-xl leading-[1.7] ${
                language === 'hi' ? 'font-hindi' : ''
              }`}
            >
              {language === 'hi'
                ? 'पिछले १२+ वर्षों से मैं पाराशरी ज्योतिष, अंकज्योतिष और वास्तु के माध्यम से केवल महिलाओं व युवतियों को प्रेम विवाह, करियर, मन की शांति और जीवन के सही समय की स्पष्ट राह दिखा रही हूँ।'
                : 'With over 12 years guiding women and girls across India and abroad, I translate complex birth charts, planetary Dashas, and numerology into calm, practical guidance you can actually use.'}
            </p>

            {/* Clean Credential Strip (Zero Pill Clutter) */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full border-t border-[#C89535]/25 pt-5">
              <div className="flex items-start gap-2.5">
                <Award className="w-4 h-4 text-[#9A6E1C] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#231936] tabular-nums">12+ Years</p>
                  <p className="text-xs text-[#6E6178]">
                    {language === 'hi' ? 'वैदिक ज्योतिष अनुभव' : 'Jyotisha & Tarot'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Heart className="w-4 h-4 text-[#B85A14] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#231936] tabular-nums">4,800+ Women</p>
                  <p className="text-xs text-[#6E6178]">
                    {language === 'hi' ? 'निजी परामर्श सत्र' : 'Private readings'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#1B6B46] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#231936]">100% Private</p>
                  <p className="text-xs text-[#6E6178]">
                    {language === 'hi' ? 'पूर्ण गोपनीय संवाद' : 'Judgment-free space'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Button to={ROUTES.about} variant="primary" size="md">
                <span>{language === 'hi' ? 'मेरा परिचय पढ़ें' : 'About Bulbul Joshi'}</span>
              </Button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{language === 'hi' ? 'WhatsApp पर पूछें' : 'Ask on WhatsApp'}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Female Vedic Astrologer Desk Portrait Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#C89535]/40 bg-[#FFFDF9] p-2.5 shadow-[0_20px_48px_-24px_rgba(36,25,55,0.22)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FCF7ED] max-h-[380px]">
                <img
                  src={FEMALE_ASTROLOGER_PORTRAIT}
                  alt={
                    language === 'hi'
                      ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी अपनी डेस्क पर जन्म कुंडली देखती हुई'
                      : 'Vedic astrologer Astro Bulbul Joshi reviewing a hand-drawn Janma Kundli chart at her sunlit desk'
                  }
                  width={1200}
                  height={896}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#231936]/78 via-[#231936]/22 to-transparent"
                />
                <p className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm font-medium text-[#FCF7ED]">
                  {language === 'hi'
                    ? 'ज्योतिषाचार्य एस्ट्रो बुलबुल जोशी · जन्म कुंडली, प्रेम विवाह व अंकज्योतिष विशेषज्ञ'
                    : 'Astro Bulbul Joshi · Vedic Astrology, Numerology & Relationship Guide'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
