import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('prerender-meta: dist/index.html not found, skipping.');
  process.exit(0);
}

const SITE_URL = (process.env.VITE_SITE_URL || 'https://divine-universe01.vercel.app').replace(/\/+$/, '');
const template = fs.readFileSync(templatePath, 'utf8');

function escapeAttr(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

const ROUTES_META = [
  {
    route: '/about',
    title: 'About Astro Bulbul Joshi — Women-Only Vedic Astrologer',
    description: 'Meet Astro Bulbul Joshi from Haridwar—calm, confidential Parashari Jyotish, Tarot, Numerology & Vastu guidance exclusively for women across 28 countries.',
  },
  {
    route: '/services',
    title: 'Women’s Astrology Services: 7 Categories & 46 Readings',
    description: 'Explore 7 categories and 46 private readings for women: love, marriage astrology, married life, career, family & children, personal growth, Tarot & Vedic.',
  },
  {
    route: '/love-compatibility',
    title: 'Love Match & 36-Guna Compatibility Tool | Bulbul Joshi',
    description: 'Check quick relationship harmony preview and book deep 36-Guna Ashtakoota & Navamsha Kundli matching privately with Astro Bulbul Joshi.',
  },
  {
    route: '/stories',
    title: 'Women’s Guidance Topics & Journeys | Bulbul Joshi',
    description: 'Explore how 4,800+ women across India and 28 countries seek calm, private clarity on love marriage, breakup healing, career growth & family harmony.',
  },
  {
    route: '/booking',
    title: 'Book Private Astrology Reading | Astro Bulbul Joshi',
    description: 'Reserve a confidential 1-on-1 Vedic astrology, Kundli matching, Tarot, or Vastu consultation directly with Astro Bulbul Joshi over phone or WhatsApp.',
  },
  {
    route: '/contact',
    title: 'Contact Astro Bulbul Joshi — Haridwar & Worldwide Online',
    description: 'Reach Astro Bulbul Joshi directly on WhatsApp (+91 79868 77465) or submit a private inquiry for love, marriage, Kundli & career guidance.',
  },
  {
    route: '/locations',
    title: 'Global Cities & Countries Served | Astro Bulbul Joshi',
    description: 'Private online Vedic astrology for women across 28 countries and 113 cities including India, UK, Canada, USA, Australia, UAE, Singapore & Europe.',
  },
  {
    route: '/india',
    title: 'Vedic Astrologer for Women in India | Bulbul Joshi',
    description: 'Confidential woman-to-woman Vedic astrology across Delhi NCR, Mumbai, Jaipur, Bengaluru, Pune & Haridwar. Love marriage, Kundli & career guidance.',
  },
  {
    route: '/uk',
    title: 'Indian Lady Astrologer in UK & London | Bulbul Joshi',
    description: 'Private Vedic astrology for Indian & NRI women across London, Southall, Wembley, Birmingham & Manchester. GMT/BST friendly WhatsApp consultations.',
  },
  {
    route: '/canada',
    title: 'Indian Lady Astrologer in Canada | Astro Bulbul Joshi',
    description: 'Confidential Vedic astrology for women in Toronto, Brampton, Mississauga, Surrey, Calgary & Vancouver. Love marriage, career & Kundli matching online.',
  },
  {
    route: '/australia',
    title: 'Indian Lady Astrologer in Australia | Bulbul Joshi',
    description: 'Private Vedic astrology for Indian & NRI women in Sydney, Melbourne, Brisbane, Adelaide & Perth. Calm love, marriage & career guidance in AEST/AEDT.',
  },
  {
    route: '/usa',
    title: 'Indian Lady Astrologer in USA | Astro Bulbul Joshi',
    description: 'Private woman-to-woman Vedic astrology for women in New York, Edison NJ, Bay Area, Dallas, Chicago & Seattle. EST/PST friendly sessions.',
  },
  {
    route: '/uae',
    title: 'Indian Lady Astrologer in UAE & Dubai | Bulbul Joshi',
    description: 'Confidential Vedic astrology for women in Dubai, Sharjah & Abu Dhabi. Love marriage, Kundli matching, career clarity & non-demolition Vastu.',
  },
  {
    route: '/astrologer-in-haridwar',
    title: 'Lady Astrologer in Haridwar — Women-Only | Bulbul Joshi',
    description: 'Private woman-to-woman Vedic astrology from Haridwar by Astro Bulbul Joshi. Love marriage, Kundli matching, career & family clarity—100% confidential.',
  },
  {
    route: '/astrologer-in-delhi',
    title: 'Lady Astrologer in Delhi NCR — Women Only | Bulbul Joshi',
    description: 'Confidential woman-to-woman Vedic astrology for Delhi, Noida & Gurugram women. Love marriage, breakup healing, Kundli match & career timing online.',
  },
  {
    route: '/astrologer-in-mumbai',
    title: 'Lady Astrologer in Mumbai — Women Only | Bulbul Joshi',
    description: 'Private woman-to-woman Vedic astrology for Mumbai, Navi Mumbai & Pune women. Love clarity, Kundli matching, Tarot & career timing online.',
  },
  {
    route: '/astrologer-in-london',
    title: 'Indian Lady Astrologer in London UK | Bulbul Joshi',
    description: 'Private Vedic astrology for Indian & NRI women in London, Southall, Wembley & across the UK. Love marriage, Kundli matching & career clarity on WhatsApp.',
  },
  {
    route: '/astrologer-in-dubai',
    title: 'Indian Lady Astrologer in Dubai UAE | Bulbul Joshi',
    description: 'Confidential woman-to-woman Vedic astrology for Indian & NRI women in Dubai, Sharjah & Abu Dhabi. Love, marriage, career & Vastu harmony online.',
  },
  {
    route: '/astrologer-in-toronto',
    title: 'Indian Lady Astrologer in Toronto & Brampton | Bulbul Joshi',
    description: 'Private woman-to-woman Vedic astrology for women in Toronto, Brampton, Mississauga & Surrey. Love marriage, PR/career timing & Kundli match online.',
  },
  {
    route: '/astrologer-in-sydney',
    title: 'Indian Lady Astrologer in Sydney & Melbourne | Bulbul Joshi',
    description: 'Confidential Vedic astrology for Indian & NRI women in Sydney, Melbourne, Brisbane & Perth. Love clarity, Kundli match & career timing in AEST/AEDT.',
  },
  {
    route: '/astrologer-in-new-york',
    title: 'Indian Lady Astrologer in New York & NJ | Bulbul Joshi',
    description: 'Private woman-to-woman Vedic astrology for women in New York, Edison NJ, Bay Area & USA. Love marriage, Kundli matching, Tarot & career timing online.',
  },
  {
    route: '/guides',
    title: 'Vedic Astrology Guides for Women | Astro Bulbul Joshi',
    description: 'Original, calm Vedic astrology guides for women on Manglik myths, 36-Guna matching, love marriage approval, career timing, abroad yoga & healing.',
  },
  {
    route: '/guides/manglik-myth-vs-reality-for-women',
    title: 'Manglik Dosha Myth vs Reality for Women | Bulbul Joshi',
    description: 'Understand Manglik Dosha calmly without fear. Learn how classical Navamsha checks and cancellation rules protect good relationships for women.',
  },
  {
    route: '/guides/love-marriage-delay-vedic-perspective',
    title: 'Love Marriage Delay — Vedic Perspective | Bulbul Joshi',
    description: 'Calm Vedic astrology insight into love marriage delays, Saturn-Jupiter timing, and practical steps toward family understanding.',
  },
  {
    route: '/guides/abroad-settlement-career-yoga-women',
    title: 'Abroad Settlement & Career Yoga for Women | Bulbul Joshi',
    description: 'Learn how 9th and 12th house placements, Rahu periods, and Dasha timing reflect foreign study, relocation & career opportunities.',
  },
  {
    route: '/guides/healing-after-breakup-dignity-clarity',
    title: 'Healing After Breakup With Dignity | Astro Bulbul Joshi',
    description: 'Gentle emotional perspective and Venus-Moon timing reflections to help women navigate breakup pain, closure, and peace calmly.',
  },
  {
    route: '/guides/36-guna-kundli-matching-guide-women',
    title: '36-Guna Kundli Matching Guide for Women | Bulbul Joshi',
    description: 'Learn what Ashtakoota 36-Guna matching measures—and why Navamsha, Venus, Moon emotional harmony, and real communication matter far more than one number.',
  },
  {
    route: '/guides/career-job-change-timing-vedic-astrology',
    title: 'Career & Job Change Timing Astrology | Bulbul Joshi',
    description: 'Explore how Vimshottari Dasha, Saturn transits, and Jupiter support clarify job switches, promotions, business starts, and financial independence.',
  },
  {
    route: '/guides/married-life-emotional-distance-clarity',
    title: 'Married Life Emotional Distance Guide | Bulbul Joshi',
    description: 'A gentle, non-judgmental guide for women facing silence, misunderstandings, or emotional distance in marriage—blending calm timing with healthy boundaries.',
  },
  {
    route: '/guides/love-marriage-family-approval-astrology',
    title: 'Love Marriage Family Approval Astrology | Bulbul Joshi',
    description: 'Learn how 4th, 5th, and 7th house periods help women choose calmer, more receptive windows to discuss love marriage respectfully with parents.',
  },
  {
    route: '/privacy-faq',
    title: 'Privacy Promise & Frequently Asked Questions | Bulbul Joshi',
    description: 'Read our strict woman-to-woman confidentiality promise, data deletion policy, and answers to common questions before booking a reading.',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy | Astro Bulbul Joshi',
    description: 'Learn how Astro Bulbul Joshi protects personal birth details, phone numbers, and confidential consultation messages.',
  },
  {
    route: '/terms',
    title: 'Terms & Spiritual Disclaimer | Astro Bulbul Joshi',
    description: 'Read consultation terms and spiritual guidance disclaimers for Astro Bulbul Joshi Vedic astrology and Tarot sessions.',
  },
  {
    route: '/navagraha',
    title: 'Navagraha — Nine Planets in Vedic Astrology | Bulbul Joshi',
    description: 'Explore calm, classical explanations of Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu & Ketu and their gentle influence in life.',
  },
  {
    route: '/rashis',
    title: '12 Zodiac Signs (Rashis) in Vedic Astrology | Bulbul Joshi',
    description: 'Discover the 12 sidereal Vedic Rashis from Mesha to Meena—strengths, emotional nature, and relationship harmony insights.',
  },
  {
    route: '/nakshatra',
    title: '27 Nakshatras — Lunar Mansions Guide | Astro Bulbul Joshi',
    description: 'Explore the 27 Vedic Nakshatras shaping emotional intuition, compatibility, and personal strengths in classical Jyotisha.',
  },
  {
    route: '/panchang',
    title: 'Daily Panchang & Shubh Guidance | Astro Bulbul Joshi',
    description: 'Understand Tithi, Nakshatra, Vara, Yoga, Karana, and calm daily Vedic rhythms to align important conversations and routines.',
  },
  {
    route: '/sanatan',
    title: 'Calm Remedies & Vedic Wisdom | Astro Bulbul Joshi',
    description: 'Gentle, practical Vedic habits, mantras, and non-fearful spiritual practices designed calmly for modern women and families.',
  },
  {
    route: '/universe',
    title: 'Explore Vedic Cosmic Pathways | Astro Bulbul Joshi',
    description: 'Browse Navagraha, 12 Rashis, 27 Nakshatras, Panchang, and gentle remedies in one calm, easy-to-read Vedic knowledge hub.',
  },
];

let generated = 0;
for (const entry of ROUTES_META) {
  const url = `${SITE_URL}${entry.route}`;
  const safeTitle = escapeAttr(entry.title);
  const safeDesc = escapeAttr(entry.description);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${url}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  const outDir = path.join(distDir, entry.route.replace(/^\/+/, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  generated += 1;
}

console.log(`prerender-meta: generated ${generated} static route HTML files with SEO/OG metadata.`);
