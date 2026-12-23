/**
 * WhatsApp Consultation & Astrology Booking Helper
 * Uses standard safe wa.me universal links via <a target="_blank" rel="noopener noreferrer">
 * (avoids window.open inside iframe containers).
 */
export const ASTROLOGER_NAME = {
  en: 'Astro Bulbul Joshi',
  hi: 'एस्ट्रो बुलबुल जोशी',
};

export const WHATSAPP_DISPLAY_PHONE = '+91 79868 77465';
export const WHATSAPP_RAW_NUMBER = '917986877465';
// Business email not available yet — add verified business email here when ready
export const CONTACT_EMAIL = '';
export const SERVICE_REGION = {
  en: 'Haridwar, Uttarakhand, India · Online Worldwide (UK, USA, Canada, UAE, Australia)',
  hi: 'हरिद्वार, उत्तराखंड, भारत · विश्वव्यापी ऑनलाइन सेवा (UK, USA, Canada, UAE, Australia)',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Namaste Bulbul Joshi Ji, I would like a personal Vedic Astrology consultation from Divine Universe.';
  const text = encodeURIComponent(customMessage?.trim() || defaultMsg);
  return `https://wa.me/${WHATSAPP_RAW_NUMBER}?text=${text}`;
}
