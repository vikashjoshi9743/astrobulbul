import type { LocalizedText } from '@/src/types/i18n';

export type FestivalPlacement =
  | 'strip'
  | 'home'
  | 'about'
  | 'contact'
  | 'services'
  | 'loveMatch'
  | 'panchang'
  | 'stories'
  | 'guides'
  | 'locations'
  | 'introModal';

export interface FestivalOffer {
  /** Unique campaign identifier (useful for tracking & updates). */
  id: string;
  /** Flip to false anytime to hide the festival campaign immediately across the whole site. */
  enabled: boolean;
  /** Inclusive start date in IST (Asia/Kolkata), format: YYYY-MM-DD */
  startDate: string;
  /** Inclusive end date in IST (Asia/Kolkata), format: YYYY-MM-DD */
  endDate: string;
  /** Small label shown above the headline. */
  badge: LocalizedText;
  /** One-line text shown inside the top AnnouncementStrip when 'strip' placement is active. */
  stripText: LocalizedText;
  /** Short CTA label inside the top AnnouncementStrip. */
  stripCtaText: LocalizedText;
  /** Main banner headline. */
  title: LocalizedText;
  /** Supporting honest description (avoid fake discounts or unverified pricing). */
  subtitle: LocalizedText;
  /** Optional short date/privacy note shown beneath the subtitle. */
  dateNote?: LocalizedText;
  /** Button label on banner cards. */
  ctaText: LocalizedText;
  /**
   * Optional banner artwork path (e.g. '/src/assets/images/festival-nye-2026-banner.webp').
   * Leave undefined to automatically render a clean text-only editorial offer card.
   */
  imageSrc?: string;
  /** Alt text for imageSrc (used when imageSrc is provided). */
  imageAlt?: LocalizedText;
  /**
   * Dedicated WhatsApp message sent ONLY from this festival offer banner
   * (and from FirstIntroModal when 'introModal' is enabled).
   * Normal service, booking, contact, navbar & footer WhatsApp messages stay untouched.
   */
  whatsappMessage: LocalizedText;
  /** Which page slots should display this campaign. */
  placements: FestivalPlacement[];
}

/**
 * Central Festival & Seasonal Offer Config (no backend / no admin panel).
 *
 * How to manage:
 * - Turn off instantly: set `enabled: false`.
 * - Test or run a new festival (Diwali, Navratri, Karwa Chauth, Raksha Bandhan, etc.):
 *   add or edit an entry below with YYYY-MM-DD startDate/endDate (evaluated in IST).
 * - Photo vs Text-only: provide `imageSrc` for a visual banner card, or omit `imageSrc`
 *   for a clean editorial text-only banner.
 * - Normal Service/Booking/Contact WhatsApp messages are completely independent of this file.
 */
export const FESTIVAL_OFFERS: FestivalOffer[] = [
  {
    id: 'nye-2026-year-ahead',
    enabled: true,
    startDate: '2026-12-25',
    endDate: '2027-01-01',
    badge: {
      en: '31 Dec 2026 · New Year Special',
      hi: '31 दिसंबर 2026 · नव वर्ष विशेष',
    },
    stripText: {
      en: '31 Dec 2026 · Private 2027 Year-Ahead Clarity Slots Open',
      hi: '31 दिसंबर 2026 · 2027 वर्षफल व निजी स्पष्टता स्लॉट खुले',
    },
    stripCtaText: {
      en: 'Ask Slot',
      hi: 'स्लॉट पूछें',
    },
    title: {
      en: 'Welcome 2027 With Personal Clarity',
      hi: 'नव वर्ष 2027 की शुरुआत स्पष्टता और विश्वास के साथ',
    },
    subtitle: {
      en: 'Close 2026 peacefully with a private 1-on-1 Varshphal, marriage timing, love & career guidance reading. Year-end WhatsApp slots are open.',
      hi: '2026 को शांत मन से विदा करें। 2027 वर्षफल, विवाह समय, प्रेम व करियर पर निजी 1-ऑन-1 मार्गदर्शन—ईयर-एंड WhatsApp स्लॉट उपलब्ध।',
    },
    dateNote: {
      en: '25 Dec 2026 – 1 Jan 2027 (IST) · 100% Private for Women',
      hi: '25 दिसं 2026 – 1 जन 2027 (IST) तक खुला · महिलाओं हेतु 100% गोपनीय',
    },
    ctaText: {
      en: 'Ask About 2027 Slot',
      hi: '2027 स्लॉट पूछें',
    },
    imageSrc: '/src/assets/images/festival-nye-2026-banner.webp',
    imageAlt: {
      en: 'New Year Eve 2026 golden zodiac mandala, crescent moon and glowing brass diyas',
      hi: '31 दिसंबर 2026 नव वर्ष स्वर्ण राशि चक्र, चंद्रमा और प्रज्वलित दीपक',
    },
    whatsappMessage: {
      en: 'Namaste Aaradhya Ji, I saw the 31 Dec 2026 New Year (2027 Year-Ahead Clarity) banner and would like to know about available private consultation slots.',
      hi: 'नमस्ते आराध्या जी, मैंने 31 दिसंबर 2026 नव वर्ष (2027 वर्षफल स्पष्टता) बैनर देखा। कृपया निजी परामर्श स्लॉट की जानकारी दें।',
    },
    placements: [
      'strip',
      'home',
      'about',
      'contact',
      'services',
      'loveMatch',
      'panchang',
      'stories',
      'guides',
      'locations',
      'introModal',
    ],
  },
];

/**
 * Returns YYYY-MM-DD formatted in India Standard Time (Asia/Kolkata)
 * so festival dates stay consistent for both India and NRI visitors.
 */
export function getIstDateString(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(date);
}

/**
 * Returns the first enabled FestivalOffer active on `now` (IST) from any provided list.
 */
export function getActiveFestivalOfferFromList(
  offers: readonly FestivalOffer[],
  placement?: FestivalPlacement,
  now: Date = new Date()
): FestivalOffer | null {
  const todayIst = getIstDateString(now);

  for (const offer of offers) {
    if (!offer.enabled) continue;
    if (todayIst < offer.startDate || todayIst > offer.endDate) continue;
    if (placement && !offer.placements.includes(placement)) continue;
    return offer;
  }

  return null;
}

/**
 * Returns the first enabled static fallback FestivalOffer active on `now` (IST).
 * If `placement` is provided, only returns an offer configured for that placement.
 */
export function getActiveFestivalOffer(
  placement?: FestivalPlacement,
  now: Date = new Date()
): FestivalOffer | null {
  return getActiveFestivalOfferFromList(FESTIVAL_OFFERS, placement, now);
}
