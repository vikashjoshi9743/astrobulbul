import { ArrowUp, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/src/components/common/Container';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { NAVIGATION_ITEMS, TRUST_LINKS } from '@/src/data/navigation';
import { SITE_COPY } from '@/src/data/translations';
import { ROUTES } from '@/src/lib/routes';
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY_PHONE,
} from '@/src/lib/whatsapp';

export function Footer() {
  const { language, t } = useLanguage();
  const whatsappHref = buildWhatsAppUrl();

  const handleBackToTop = () => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer
      id="site-footer"
      className="relative z-10 overflow-hidden border-t border-[#8F7448] bg-[#1E1430]"
    >
      <Container className="relative z-10 py-8 sm:py-10 text-[#FCF7ED]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand, Contact & Haridwar Address Column */}
          <div className="md:col-span-6 space-y-3">
            <Link
              to={ROUTES.home}
              className="group inline-flex items-center gap-3 max-w-full rounded-lg focus-visible:outline-2 focus-visible:outline-[#E6C272]"
            >
              <img
                src="/images/astro-aaradhya-logo.webp"
                alt=""
                role="presentation"
                width={256}
                height={256}
                decoding="async"
                className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-[#FCF7ED] p-1 object-contain ring-1 ring-[#E6C272]/50"
              />
              <span className="flex flex-col min-w-0 leading-[1.2]">
                <span className="font-editorial font-bold text-[#FCF7ED] group-hover:text-[#E6C272] transition-colors text-sm sm:text-lg tracking-[0.06em] sm:tracking-[0.08em]">
                  ASTRO AARADHYA
                </span>
                <span className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-[#E6C272]/90 leading-[1.2]">
                  Vedic Astrology &amp; Relationship Guidance
                </span>
              </span>
            </Link>
            <p className="text-xs font-semibold text-[#E6C272]">
              {language === 'hi'
                ? 'महिलाओं के लिए निजी परामर्श · १००% गोपनीय'
                : 'Private Consultations for Women · 100% Confidential'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors elevation-e1"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp · {WHATSAPP_DISPLAY_PHONE}</span>
              </a>
            </div>
            <div className="flex flex-col items-start gap-1">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 min-h-[44px] text-xs text-[#FCF7ED]/90 hover:text-[#E6C272] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#E6C272] shrink-0" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a
                href="https://maps.google.com/?q=Haridwar,Uttarakhand,India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] text-xs text-[#FCF7ED]/90 hover:text-[#E6C272] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#E6C272] shrink-0" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'हरिद्वार, उत्तराखंड, भारत · Google Maps पर देखें →'
                    : 'Haridwar, Uttarakhand, India · View on Google Maps →'}
                </span>
              </a>
            </div>
          </div>

          {/* Primary Pages Column */}
          <div className="md:col-span-6 space-y-5">
            <div>
              <h3 className="font-editorial text-sm font-semibold tracking-[0.06em] text-[#E6C272] mb-3">
                {language === 'hi' ? 'मुख्य पृष्ठ' : 'Explore Site'}
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-sm">
                {[...NAVIGATION_ITEMS, ...TRUST_LINKS].map((item) => (
                  <li key={item.key}>
                    <Link
                      to={item.path}
                      className="inline-flex items-center min-h-[44px] text-[#FCF7ED]/90 hover:text-[#E6C272] transition-colors whitespace-nowrap"
                    >
                      {t(item.label)}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to={ROUTES.guides}
                    className="inline-flex items-center min-h-[44px] text-[#FCF7ED]/90 hover:text-[#E6C272] transition-colors whitespace-nowrap"
                  >
                    {language === 'hi' ? 'ज्योतिष गाइड्स' : 'Guides'}
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.locations}
                    className="inline-flex items-center min-h-[44px] text-[#FCF7ED]/90 hover:text-[#E6C272] transition-colors whitespace-nowrap"
                  >
                    {language === 'hi' ? 'सभी 28 देश' : 'Global Locations'}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-[#E6C272]/20 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="font-semibold text-[#E6C272] tracking-[0.04em]">
                  {language === 'hi' ? 'देश:' : 'Countries:'}
                </span>
                {[
                  { path: ROUTES.india, en: 'India', hi: 'भारत' },
                  { path: ROUTES.uk, en: 'UK', hi: 'UK' },
                  { path: ROUTES.canada, en: 'Canada', hi: 'कनाडा' },
                  { path: ROUTES.usa, en: 'USA', hi: 'USA' },
                  { path: ROUTES.australia, en: 'Australia', hi: 'ऑस्ट्रेलिया' },
                  { path: ROUTES.uae, en: 'UAE', hi: 'UAE' },
                ].map((c) => (
                  <Link
                    key={c.path}
                    to={c.path}
                    className="text-[#FCF7ED]/80 hover:text-[#E6C272] transition-colors whitespace-nowrap"
                  >
                    {language === 'hi' ? c.hi : c.en}
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="font-semibold text-[#E6C272] tracking-[0.04em]">
                  {language === 'hi' ? 'प्रमुख शहर:' : 'Cities:'}
                </span>
                {[
                  { path: '/astrologer-in-haridwar', en: 'Haridwar', hi: 'हरिद्वार' },
                  { path: '/astrologer-in-delhi', en: 'Delhi NCR', hi: 'दिल्ली NCR' },
                  { path: '/astrologer-in-mumbai', en: 'Mumbai', hi: 'मुंबई' },
                  { path: '/astrologer-in-london', en: 'London', hi: 'लंदन' },
                  { path: '/astrologer-in-dubai', en: 'Dubai', hi: 'दुबई' },
                  { path: '/astrologer-in-toronto', en: 'Toronto', hi: 'टोरंटो' },
                  { path: '/astrologer-in-sydney', en: 'Sydney', hi: 'सिडनी' },
                  { path: '/astrologer-in-new-york', en: 'New York', hi: 'न्यूयॉर्क' },
                ].map((city) => (
                  <Link
                    key={city.path}
                    to={city.path}
                    className="text-[#FCF7ED]/80 hover:text-[#E6C272] transition-colors whitespace-nowrap"
                  >
                    {language === 'hi' ? city.hi : city.en}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-8 pt-4 border-t border-[#E6C272]/25 space-y-2 text-xs text-[#FCF7ED]/85">
          <p className="leading-[1.5]">
            {language === 'hi'
              ? 'अस्वीकरण: ज्योतिष व टैरो परामर्श केवल व्यक्तिगत मार्गदर्शन व आत्म-चिंतन हेतु हैं; ये किसी मेडिकल, कानूनी या वित्तीय सलाह का विकल्प नहीं हैं।'
              : 'Disclaimer: Vedic astrology and Tarot consultations are provided for spiritual reflection and personal guidance only—not medical, legal, or financial advice.'}
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p>{t(SITE_COPY.footer.copyright)}</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={ROUTES.privacyPolicy}
                className="inline-flex items-center min-h-[44px] hover:text-[#E6C272] underline underline-offset-4 transition-colors"
              >
                {language === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy'}
              </Link>
              <Link
                to={ROUTES.terms}
                className="inline-flex items-center min-h-[44px] hover:text-[#E6C272] underline underline-offset-4 transition-colors"
              >
                {language === 'hi' ? 'नियम व शर्तें' : 'Terms & Disclaimer'}
              </Link>
              <Link
                to={ROUTES.privacyFaq}
                className="inline-flex items-center min-h-[44px] hover:text-[#E6C272] underline underline-offset-4 transition-colors"
              >
                {language === 'hi' ? 'गोपनीयता प्रश्न' : 'Privacy & FAQ'}
              </Link>
              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex items-center gap-2 min-h-[44px] rounded-full border border-[#8F7448] bg-[#2E2048] px-4 py-2 text-xs font-medium text-[#E6C272] hover:bg-[#3B295B] hover:border-[#E6C272] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{language === 'hi' ? 'ऊपर जाएँ' : 'Back to Top'}</span>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
