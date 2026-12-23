import { ROUTES } from '@/src/lib/routes';
import type { NavItem } from '@/src/types/i18n';

/**
 * Primary top navigation bar items (compact, single-line, women-focused):
 * Home, About, Services, Love Match, Stories, Booking, Contact
 */
export const NAVIGATION_ITEMS: readonly NavItem[] = [
  {
    key: 'home',
    path: ROUTES.home,
    label: { en: 'Home', hi: 'मुख्य पृष्ठ' },
  },
  {
    key: 'about',
    path: ROUTES.about,
    label: { en: 'About', hi: 'परिचय' },
  },
  {
    key: 'services',
    path: ROUTES.services,
    label: { en: 'Services', hi: 'सेवाएँ' },
  },
  {
    key: 'loveMatch',
    path: ROUTES.loveMatch,
    label: { en: 'Love Match', hi: 'गुण मिलान' },
  },
  {
    key: 'stories',
    path: ROUTES.stories,
    label: { en: 'Stories', hi: 'अनुभव' },
  },
  {
    key: 'booking',
    path: ROUTES.booking,
    label: { en: 'Booking', hi: 'बुकिंग' },
  },
  {
    key: 'contact',
    path: ROUTES.contact,
    label: { en: 'Contact', hi: 'संपर्क' },
  },
] as const;

/**
 * Trust & Safety quick links for footer and mobile drawer
 */
export const TRUST_LINKS: readonly NavItem[] = [
  {
    key: 'guides',
    path: ROUTES.guides,
    label: { en: 'Guides & Articles', hi: 'गाइड व लेख' },
  },
  {
    key: 'privacyFaq',
    path: ROUTES.privacyFaq,
    label: { en: 'Privacy & FAQ', hi: 'गोपनीयता व प्रश्न' },
  },
  {
    key: 'privacyPolicy',
    path: ROUTES.privacyPolicy,
    label: { en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
  },
  {
    key: 'terms',
    path: ROUTES.terms,
    label: { en: 'Terms & Disclaimer', hi: 'नियम व अस्वीकरण' },
  },
] as const;

/**
 * Vedic Knowledge & Pooja Pathways kept accessible in Footer & Home cards
 */
export const VEDIC_PATHWAYS: readonly NavItem[] = [
  {
    key: 'universe',
    path: ROUTES.universe,
    label: { en: 'Universe', hi: 'ब्रह्मांड' },
  },
  {
    key: 'navagraha',
    path: ROUTES.navagraha,
    label: { en: 'Navagraha', hi: 'नवग्रह' },
  },
  {
    key: 'rashis',
    path: ROUTES.rashis,
    label: { en: 'Rashis', hi: 'राशियाँ' },
  },
  {
    key: 'nakshatra',
    path: ROUTES.nakshatra,
    label: { en: 'Nakshatra', hi: 'नक्षत्र' },
  },
  {
    key: 'sanatan',
    path: ROUTES.sanatan,
    label: { en: 'Sanatan Pooja', hi: 'सनातन पूजा' },
  },
  {
    key: 'panchang',
    path: ROUTES.panchang,
    label: { en: 'Panchang', hi: 'पंचांग' },
  },
] as const;
