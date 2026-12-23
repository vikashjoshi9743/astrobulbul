import type { LocalizedText } from '@/src/types/i18n';
import type { HreflangAlternate } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';

export type CountrySlug = 'india' | 'uk' | 'canada' | 'australia' | 'usa' | 'uae';

export interface CountryMarketData {
  slug: CountrySlug;
  path: string;
  isoCode: string;
  hreflang: string;
  countryName: LocalizedText;
  shortLabel: LocalizedText;
  timezone: string;
  callWindow: LocalizedText;
  cities: string[];
  heroImage: string;
  heroAlt: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  kicker: LocalizedText;
  sanskritLine: string;
  h1: LocalizedText;
  intro: LocalizedText;
  localFocusTitle: LocalizedText;
  localFocusPoints: {
    title: LocalizedText;
    body: LocalizedText;
  }[];
  localNote: LocalizedText;
  faqs: {
    q: LocalizedText;
    a: LocalizedText;
  }[];
  whatsappPrompt: LocalizedText;
}

export const INTERNATIONAL_HREFLANGS: HreflangAlternate[] = [
  { hreflang: 'en-IN', path: ROUTES.india },
  { hreflang: 'en-GB', path: ROUTES.uk },
  { hreflang: 'en-CA', path: ROUTES.canada },
  { hreflang: 'en-AU', path: ROUTES.australia },
  { hreflang: 'en-US', path: ROUTES.usa },
  { hreflang: 'en-AE', path: ROUTES.uae },
  { hreflang: 'x-default', path: ROUTES.home },
];

export const INTERNATIONAL_MARKETS: CountryMarketData[] = [
  {
    slug: 'india',
    path: ROUTES.india,
    isoCode: 'IN',
    hreflang: 'en-IN',
    countryName: { en: 'India', hi: 'भारत' },
    shortLabel: { en: 'India (IST)', hi: 'भारत (IST)' },
    timezone: 'IST (UTC+5:30)',
    callWindow: {
      en: '08:30 AM – 09:30 PM IST (Daily)',
      hi: 'प्रातः 08:30 – रात्रि 09:30 IST (प्रतिदिन)',
    },
    cities: [
      'Haridwar',
      'Dehradun',
      'Delhi NCR (Noida, Gurugram)',
      'Mumbai',
      'Bengaluru',
      'Jaipur',
      'Pune',
      'Hyderabad',
      'Chandigarh',
      'Amritsar',
      'Ludhiana',
      'Jalandhar',
      'Ahmedabad',
      'Surat',
      'Vadodara',
      'Rajkot',
      'Indore',
      'Bhopal',
      'Lucknow',
      'Varanasi',
      'Kanpur',
      'Agra',
      'Nagpur',
      'Kolkata',
      'Patna',
      'Chennai',
      'Kochi',
    ],
    heroImage: '/src/assets/images/love_marriage_emotional_1797834508760.webp',
    heroAlt: {
      en: 'Warm Indian couple holding hands representing calm love marriage Vedic astrology guidance in India',
      hi: 'भारत में प्रेम विवाह व परिवार सहमति पर शांत वैदिक मार्गदर्शन दर्शाता भारतीय जोड़ा',
    },
    seoTitle: {
      en: 'Female Vedic Astrologer in India | Astro Bulbul Joshi',
      hi: 'भारत में महिला वैदिक ज्योतिषी — एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Woman-to-woman Vedic astrology online in India by Astro Bulbul Joshi. Confidential love marriage approval, Kundli match, breakup healing & career clarity.',
      hi: 'भारत की महिलाओं हेतु एस्ट्रो बुलबुल जोशी द्वारा गोपनीय ऑनलाइन वैदिक ज्योतिष—प्रेम विवाह, गुण मिलान, ब्रेकअप स्पष्टता व करियर मार्गदर्शन।',
    },
    kicker: {
      en: 'INDIA · WOMEN-ONLY VEDIC SANCTUARY',
      hi: 'भारत · केवल महिलाओं हेतु वैदिक मंच',
    },
    sanskritLine: 'भारतभर की महिलाओं हेतु गोपनीय मार्गदर्शन',
    h1: {
      en: 'Private Female Vedic Astrologer for Women Across India',
      hi: 'भारतभर की महिलाओं व युवतियों हेतु गोपनीय महिला ज्योतिषी',
    },
    intro: {
      en: 'From love marriage family discussions and Manglik misunderstandings to career shifts and married-life peace, speak calmly woman-to-woman in Hindi, Hinglish, or English—from any city in India.',
      hi: 'प्रेम विवाह में परिवार की सहमति से लेकर मांगलिक भ्रम, करियर बदलाव और वैवाहिक शांति तक—भारत के किसी भी शहर से हिंदी, हिंग्लिश या अंग्रेज़ी में निस्संकोच बात करें।',
    },
    localFocusTitle: {
      en: 'Most Common Conversations With Women in India',
      hi: 'भारत की महिलाओं के प्रमुख प्रश्न',
    },
    localFocusPoints: [
      {
        title: { en: 'Inter-Caste & Love Marriage Approval', hi: 'प्रेम विवाह व परिवार की सहमति' },
        body: {
          en: 'Calm reading of 5th, 7th, and 9th house dasha windows to understand when family talks flow with less friction—without fear-driven rituals.',
          hi: 'पंचम, सप्तम व नवम भाव की दशा समझकर जानें कि परिवार में बातचीत के लिए कौन-सा समय सबसे सकारात्मक रहेगा।',
        },
      },
      {
        title: { en: 'Zero-Fear Kundli Milan & Manglik Checks', hi: 'भय-मुक्त गुण मिलान व मांगलिक जांच' },
        body: {
          en: 'Proper Navamsha and strength review so superficial 36-Guna scores or Manglik labels never unfairly break a supportive relationship.',
          hi: 'सटीक नवांश विश्लेषण जिससे अधूरे गुण या मांगलिक डर से कोई अच्छा रिश्ता न टूटे।',
        },
      },
      {
        title: { en: 'Career Independence & Married-Life Balance', hi: 'करियर आत्मनिर्भरता व गृह शांति' },
        body: {
          en: 'Practical guidance for working women, competitive exams, relocating after marriage, and navigating delicate in-law dynamics with dignity.',
          hi: 'नौकरी, प्रतियोगी परीक्षा, विवाह के बाद स्थान परिवर्तन और पारिवारिक सामंजस्य पर व्यावहारिक सलाह।',
        },
      },
    ],
    localNote: {
      en: 'All consultation details are discussed calmly and privately on call—no fixed online fees are displayed on this website.',
      hi: 'सभी परामर्श विवरण कॉल पर निजी रूप से तय होते हैं—वेबसाइट पर कोई शुल्क नहीं दिखाया जाता।',
    },
    faqs: [
      {
        q: { en: 'Can I book a consultation in Hindi or Hinglish?', hi: 'क्या मैं हिंदी या हिंग्लिश में बात कर सकती हूँ?' },
        a: {
          en: 'Yes. Every session in India can be conducted naturally in Hindi, Hinglish, or English via WhatsApp video, audio call, or voice note.',
          hi: 'हाँ। आप अपनी सुविधा अनुसार हिंदी, हिंग्लिश या अंग्रेज़ी में वीडियो, ऑडियो कॉल या वॉइस नोट पर बात कर सकती हैं।',
        },
      },
      {
        q: { en: 'Will my family or friends know that I contacted you?', hi: 'क्या मेरे परिवार को किसी प्रकार की जानकारी मिल सकती है?' },
        a: {
          en: 'Never. We send zero spam calls or promotional messages, and your chat and birth details remain strictly confidential with Astro Bulbul Joshi.',
          hi: 'बिल्कुल नहीं। कोई स्पैम कॉल या प्रचार संदेश नहीं भेजा जाता और आपकी चैट व जन्म विवरण पूर्णतः गोपनीय रहता है।',
        },
      },
    ],
    whatsappPrompt: {
      en: 'Namaste Bulbul Joshi Ji, I am reaching out from India for a private women-only astrology consultation.',
      hi: 'नमस्ते बुलबुल जोशी जी, मैं भारत से गोपनीय महिला ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
    },
  },
  {
    slug: 'uk',
    path: ROUTES.uk,
    isoCode: 'GB',
    hreflang: 'en-GB',
    countryName: { en: 'United Kingdom', hi: 'यूनाइटेड किंगडम (UK)' },
    shortLabel: { en: 'UK (GMT/BST)', hi: 'UK (GMT/BST)' },
    timezone: 'GMT / BST',
    callWindow: {
      en: '08:00 AM – 05:00 PM UK Time (Flexible Evenings)',
      hi: 'प्रातः 08:00 – सायं 05:00 UK समय',
    },
    cities: [
      'London (Southall, Wembley, Harrow, Hounslow)',
      'Leicester',
      'Birmingham',
      'Manchester',
      'Slough',
      'Glasgow',
      'Leeds',
      'Coventry',
      'Reading',
      'Bristol',
    ],
    heroImage: '/src/assets/images/abroad_career_woman_1797834509747.webp',
    heroAlt: {
      en: 'Indian woman abroad looking peacefully out a sunlit window with journal representing Vedic astrology consultations in the UK',
      hi: 'UK में रह रही भारतीय महिला हेतु शांत वैदिक ज्योतिष परामर्श',
    },
    seoTitle: {
      en: 'Indian Female Astrologer UK | Online Kundli & Love',
      hi: 'UK में भारतीय महिला ज्योतिषी | ऑनलाइन परामर्श',
    },
    seoDescription: {
      en: 'Trusted Indian female Vedic astrologer for women in London, Birmingham & across the UK. GMT/BST call slots for love marriage, visas, career & peace.',
      hi: 'लंदन, बर्मिंघम व पूरे UK की भारतीय महिलाओं हेतु एस्ट्रो बुलबुल जोशी से ऑनलाइन वैदिक ज्योतिष—प्रेम विवाह, वीज़ा, करियर व पारिवारिक शांति।',
    },
    kicker: {
      en: 'UNITED KINGDOM · LONDON & UK-WIDE',
      hi: 'यूनाइटेड किंगडम · लंदन व संपूर्ण UK',
    },
    sanskritLine: 'यूके की महिलाओं हेतु ऑनलाइन वैदिक मार्गदर्शन',
    h1: {
      en: 'Indian Female Vedic Astrologer for Women in the UK',
      hi: 'UK में रह रही महिलाओं के लिए भारतीय महिला वैदिक ज्योतिषी',
    },
    intro: {
      en: 'Living away from home in London, Birmingham, or Manchester while balancing family expectations in India can feel quietly exhausting. Speak privately with Astro Bulbul Joshi during comfortable GMT/BST hours.',
      hi: 'लंदन, बर्मिंघम या मैनचेस्टर में रहते हुए करियर, वीज़ा और भारत में परिवार की उम्मीदों को एक साथ संभालना कठिन हो सकता है। आरामदायक UK समय में एस्ट्रो बुलबुल जोशी से गोपनीय बात करें।',
    },
    localFocusTitle: {
      en: 'Guidance Tailored for British-Indian & Student Women',
      hi: 'UK की भारतीय व छात्रा महिलाओं हेतु विशेष मार्गदर्शन',
    },
    localFocusPoints: [
      {
        title: { en: 'Long-Distance Relationships & UK–India Marriage Timing', hi: 'लॉन्ग-डिस्टेंस व UK–भारत विवाह योग' },
        body: {
          en: 'Understand timing around partner commitment, cross-country relocation, and introducing your chosen partner warmly to parents back home.',
          hi: 'लॉन्ग-डिस्टेंस रिश्ते, विवाह की सही अवधि और परिवार से सकारात्मक संवाद के समय को समझें।',
        },
      },
      {
        title: { en: 'Graduate Visa, Sponsorship & Career Switches', hi: 'ग्रेजुएट वीज़ा, स्पॉन्सरशिप व करियर ग्रोथ' },
        body: {
          en: 'Classical 10th, 11th, and 12th house dasha windows help clarify study completion, job stability, and workplace relocation decisions.',
          hi: 'दशम, एकादश व द्वादश भाव के आधार पर पढ़ाई, नौकरी स्थिरता और विदेश करियर अवसरों का स्पष्ट समय जानें।',
        },
      },
      {
        title: { en: 'Emotional Grounding & Home Vastu in Flats', hi: 'भावनात्मक शांति व फ्लैट वास्तु संतुलन' },
        body: {
          en: 'Gentle, zero-demolition direction tips suited for modern UK flats, rented rooms, and shared student homes.',
          hi: 'UK के आधुनिक फ्लैट या किराए के घर के अनुरूप बिना तोड़-फोड़ के शांत वास्तु उपाय।',
        },
      },
    ],
    localNote: {
      en: 'Available in British English, Hindi & Hinglish via WhatsApp video/audio. Consultation details are shared privately on call.',
      hi: 'ब्रिटिश अंग्रेज़ी, हिंदी व हिंग्लिश में WhatsApp कॉल उपलब्ध। सभी विवरण कॉल पर निजी रूप से तय होते हैं।',
    },
    faqs: [
      {
        q: { en: 'Are call times aligned with GMT and British Summer Time (BST)?', hi: 'क्या कॉल स्लॉट GMT व BST समय अनुसार मिलते हैं?' },
        a: {
          en: 'Yes. Morning, midday, and early evening UK slots are coordinated directly with daylight-saving shifts so you never need late-night calls.',
          hi: 'हाँ। UK के मौसम व डेलाइट समय (GMT/BST) के अनुसार सुबह से शाम तक आरामदायक स्लॉट मिलते हैं।',
        },
      },
      {
        q: { en: 'Can you match a British-born partner’s birth chart with mine?', hi: 'क्या आप UK में जन्मे साथी की कुंडली का मिलान कर सकती हैं?' },
        a: {
          en: 'Yes. Exact city and time-zone offsets for any UK birthplace are accurately factored into sidereal Lagna and Navamsha charts.',
          hi: 'हाँ। किसी भी शहर के सटीक समय अंतर के साथ निरयण लग्न और नवांश मिलान किया जाता है।',
        },
      },
    ],
    whatsappPrompt: {
      en: 'Namaste Bulbul Joshi Ji, I am messaging from the UK for a private Vedic astrology reading (GMT/BST slot).',
      hi: 'नमस्ते बुलबुल जोशी जी, मैं UK से गोपनीय ज्योतिष परामर्श (GMT/BST समय) के लिए संपर्क कर रही हूँ।',
    },
  },
  {
    slug: 'canada',
    path: ROUTES.canada,
    isoCode: 'CA',
    hreflang: 'en-CA',
    countryName: { en: 'Canada', hi: 'कनाडा' },
    shortLabel: { en: 'Canada (EST/PST)', hi: 'कनाडा (EST/PST)' },
    timezone: 'EST / MST / PST',
    callWindow: {
      en: '08:00 AM – 11:30 AM EST (Voice Notes 24/7)',
      hi: 'प्रातः 08:00 – 11:30 EST (वॉइस नोट सुविधा)',
    },
    cities: [
      'Brampton, ON',
      'Toronto, ON',
      'Mississauga, ON',
      'Ottawa, ON',
      'Hamilton, ON',
      'Montreal, QC',
      'Winnipeg, MB',
      'Surrey, BC',
      'Vancouver, BC',
      'Calgary, AB',
      'Edmonton, AB',
    ],
    heroImage: '/src/assets/images/career_varshphal_woman_1797834508147.webp',
    heroAlt: {
      en: 'Woman planning her year ahead in a linen journal representing Canada NRI astrology and career clarity',
      hi: 'कनाडा की महिलाओं हेतु करियर, PR व वार्षिक योजना ज्योतिष मार्गदर्शन',
    },
    seoTitle: {
      en: 'Indian Female Astrologer Canada | Online Readings',
      hi: 'कनाडा में भारतीय महिला ज्योतिषी | ऑनलाइन परामर्श',
    },
    seoDescription: {
      en: 'Private Vedic astrology for women in Toronto, Vancouver, Brampton & Calgary. Calm guidance on PR timing, career, love marriage & family harmony.',
      hi: 'टोरंटो, वैंकूवर, ब्रैम्पटन व पूरे कनाडा की महिलाओं हेतु गोपनीय ऑनलाइन ज्योतिष—PR समय, करियर, प्रेम विवाह व परिवार संतुलन।',
    },
    kicker: {
      en: 'CANADA · TORONTO, VANCOUVER & ACROSS CANADA',
      hi: 'कनाडा · टोरंटो, वैंकूवर व संपूर्ण कनाडा',
    },
    sanskritLine: 'कनाडा की महिलाओं हेतु शांत ज्योतिष मार्गदर्शन',
    h1: {
      en: 'Indian Female Vedic Astrologer for Women in Canada',
      hi: 'कनाडा में महिलाओं के लिए भारतीय महिला वैदिक ज्योतिषी',
    },
    intro: {
      en: 'Whether you are an international student navigating uncertainty, a working professional waiting on long-term stability, or sorting through a marriage question far from family, Bulbul Joshi offers calm, private guidance tailored to Canadian hours.',
      hi: 'चाहे आप कनाडा में छात्रा हों, करियर स्थिरता की प्रतीक्षा कर रही हों या परिवार से दूर किसी रिश्ते को लेकर परेशान हों—कनाडाई समय के अनुसार एस्ट्रो बुलबुल जोशी से शांत परामर्श लें।',
    },
    localFocusTitle: {
      en: 'Topics Women in Canada Ask About Most',
      hi: 'कनाडा की महिलाओं के मुख्य विषय',
    },
    localFocusPoints: [
      {
        title: { en: 'Settlement, Study & Career Transition Timing', hi: 'स्थायी निवास, पढ़ाई व करियर बदलाव' },
        body: {
          en: 'Interpret Saturn, Rahu, and Jupiter transits thoughtfully around work shifts, job offers, and long-term settlement decisions (for reflection—not immigration legal advice).',
          hi: 'शनि, राहु व गुरु के गोचर से कार्य व स्थिरता के समय को समझें (यह केवल आध्यात्मिक मार्गदर्शन है, कानूनी सलाह नहीं)।',
        },
      },
      {
        title: { en: 'Cross-Border Love & Arranged Marriage Compatibility', hi: 'कनाडा–भारत विवाह व गुण मिलान' },
        body: {
          en: 'Calmly evaluate partner alignment, emotional honesty, and timing when families live across Canada and India.',
          hi: 'कनाडा और भारत के बीच बसने वाले परिवारों व रिश्तों के लिए शांत व सटीक गुण मिलान।',
        },
      },
      {
        title: { en: 'Loneliness, Stress & New-Chapter Clarity', hi: 'मानसिक शांति व नए अध्याय की स्पष्टता' },
        body: {
          en: 'Compassionate woman-to-woman space to untangle heartbreak, homesickness, and self-doubt without being judged.',
          hi: 'ब्रेकअप, अकेलेपन व आत्म-संशय को बिना किसी जजमेंट के समझने का शांत महिला मंच।',
        },
      },
    ],
    localNote: {
      en: 'Flexible morning EST/PST calls plus async voice-note readings when time zones are busy. Details are discussed privately on call.',
      hi: 'व्यस्त समय होने पर वॉइस नोट विकल्प भी उपलब्ध है। सभी विवरण कॉल पर निजी रूप से तय किए जाते हैं।',
    },
    faqs: [
      {
        q: { en: 'How do you handle the time difference for Vancouver (PST)?', hi: 'वैंकूवर (PST) के समय अंतर में कॉल कैसे होती है?' },
        a: {
          en: 'Morning PST slots or detailed WhatsApp voice-note summaries work smoothly—you can listen privately whenever convenient and ask follow-up questions.',
          hi: 'सुबह के PST स्लॉट या विस्तृत WhatsApp वॉइस नोट के माध्यम से आप अपनी सुविधानुसार सुनकर सवाल पूछ सकती हैं।',
        },
      },
      {
        q: { en: 'Are remedies realistic for apartments in Canada?', hi: 'क्या बताए गए उपाय कनाडा के अपार्टमेंट में आसानी से हो सकते हैं?' },
        a: {
          en: 'Always. Remedies focus on simple mindset habits, quiet meditation, gratitude rituals, and easy everyday balance—nothing heavy or hard to source.',
          hi: 'बिल्कुल। सभी उपाय सरल दैनिक आदतों, शांत ध्यान व सकारात्मक जीवनशैली पर आधारित होते हैं।',
        },
      },
    ],
    whatsappPrompt: {
      en: 'Namaste Bulbul Joshi Ji, I am reaching out from Canada for a private consultation.',
      hi: 'नमस्ते बुलबुल जोशी जी, मैं कनाडा से गोपनीय ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
    },
  },
  {
    slug: 'australia',
    path: ROUTES.australia,
    isoCode: 'AU',
    hreflang: 'en-AU',
    countryName: { en: 'Australia', hi: 'ऑस्ट्रेलिया' },
    shortLabel: { en: 'Australia (AEST)', hi: 'ऑस्ट्रेलिया (AEST)' },
    timezone: 'AEST / AEDT / AWST',
    callWindow: {
      en: '01:00 PM – 11:00 PM AEST (Very Comfortable Overlap)',
      hi: 'दोपहर 01:00 – रात्रि 11:00 AEST (सहज समय)',
    },
    cities: [
      'Melbourne, VIC',
      'Sydney, NSW',
      'Brisbane, QLD',
      'Perth, WA',
      'Adelaide, SA',
    ],
    heroImage: '/src/assets/images/married_life_harmony_1797834507383.webp',
    heroAlt: {
      en: 'Peaceful married couple moment reflecting harmony and women-first astrology guidance in Australia',
      hi: 'ऑस्ट्रेलिया में रह रही महिलाओं हेतु वैवाहिक शांति व ज्योतिष मार्गदर्शन',
    },
    seoTitle: {
      en: 'Indian Female Astrologer Australia | Online Kundli',
      hi: 'ऑस्ट्रेलिया में भारतीय महिला ज्योतिषी | ऑनलाइन',
    },
    seoDescription: {
      en: 'Confidential woman-to-woman Vedic astrology for Indian women in Melbourne, Sydney, Brisbane & Perth. Comfortable AEST/AWST afternoon & evening calls.',
      hi: 'मेलबर्न, सिडनी, ब्रिस्बेन व पर्थ की महिलाओं हेतु एस्ट्रो बुलबुल जोशी द्वारा ऑनलाइन वैदिक ज्योतिष—प्रेम विवाह, दांपत्य शांति व करियर स्पष्टता।',
    },
    kicker: {
      en: 'AUSTRALIA · MELBOURNE, SYDNEY & PERTH',
      hi: 'ऑस्ट्रेलिया · मेलबर्न, सिडनी व पर्थ',
    },
    sanskritLine: 'ऑस्ट्रेलिया की महिलाओं हेतु आत्मीय मार्गदर्शन',
    h1: {
      en: 'Indian Female Vedic Astrologer for Women in Australia',
      hi: 'ऑस्ट्रेलिया में महिलाओं के लिए भारतीय महिला ज्योतिषी',
    },
    intro: {
      en: 'With an easy afternoon and evening overlap across Melbourne, Sydney, Brisbane, and Perth, connecting privately with Astro Bulbul Joshi feels calm, supportive, and completely judgment-free.',
      hi: 'मेलबर्न, सिडनी, ब्रिस्बेन और पर्थ के लिए दोपहर व शाम का सहज समय उपलब्ध है—जहाँ आप बिना किसी संकोच के एस्ट्रो बुलबुल जोशी से शांत और गोपनीय परामर्श ले सकती हैं।',
    },
    localFocusTitle: {
      en: 'Common Readings Requested Across Australia',
      hi: 'ऑस्ट्रेलिया की महिलाओं द्वारा सर्वाधिक पूछे जाने वाले विषय',
    },
    localFocusPoints: [
      {
        title: { en: 'Love Marriage & Family Conversations', hi: 'प्रेम विवाह व पारिवारिक संवाद' },
        body: {
          en: 'Gentle clarity on commitment timelines, bridging cultural expectations, and approaching parents back in India with composure.',
          hi: 'रिश्ते की स्थिरता और भारत में परिवार से शांत संवाद का सही समय समझें।',
        },
      },
      {
        title: { en: 'Husband Trust & Married-Life Adjustment', hi: 'दांपत्य विश्वास व गृह सामंजस्य' },
        body: {
          en: 'Supportive space for newly married women settling into Australian life, rebuilding emotional warmth, and easing communication gaps.',
          hi: 'विवाह के बाद ऑस्ट्रेलिया में बसने, आपसी समझ बढ़ाने और भावनात्मक दूरी कम करने में शांत मार्गदर्शन।',
        },
      },
      {
        title: { en: 'Study, Career Growth & Financial Calm', hi: 'पढ़ाई, करियर व स्थिरता' },
        body: {
          en: 'Annual Varshphal and planetary dasha guidance to plan switches, higher study, or entrepreneurial steps thoughtfully.',
          hi: 'वार्षिक वर्षफल और दशा विश्लेषण द्वारा करियर बदलाव और नए कदमों की स्पष्ट योजना बनाएँ।',
        },
      },
    ],
    localNote: {
      en: 'Speak in English, Hindi, or Hinglish during relaxed AEST/AWST evening hours. Consultation details are discussed privately on call.',
      hi: 'सुविधाजनक AEST/AWST शाम के समय अंग्रेज़ी, हिंदी या हिंग्लिश में बात करें। विवरण कॉल पर निजी रूप से तय होते हैं।',
    },
    faqs: [
      {
        q: { en: 'Is evening availability open after work in Sydney and Melbourne?', hi: 'क्या सिडनी व मेलबर्न में ऑफिस के बाद शाम के स्लॉट उपलब्ध हैं?' },
        a: {
          en: 'Yes. Because IST sits only 4.5 to 5.5 hours behind AEST/AEDT, early evening and after-dinner slots in Australia work seamlessly.',
          hi: 'हाँ। भारत और ऑस्ट्रेलिया के समय में सहज अंतर होने से शाम 6 से 10 बजे तक आसानी से स्लॉट मिल जाते हैं।',
        },
      },
      {
        q: { en: 'Can I share both birth charts over WhatsApp before our call?', hi: 'क्या मैं कॉल से पहले WhatsApp पर दोनों कुंडलियाँ भेज सकती हूँ?' },
        a: {
          en: 'Yes. Send your birth details privately before the call so your Lagna and Navamsha charts are prepared thoughtfully in advance.',
          hi: 'हाँ। आप कॉल से पहले विवरण भेज सकती हैं ताकि लग्न व नवांश विश्लेषण पहले से तैयार रहे।',
        },
      },
    ],
    whatsappPrompt: {
      en: 'Namaste Bulbul Joshi Ji, I am reaching out from Australia for a private women-only astrology consultation.',
      hi: 'नमस्ते बुलबुल जोशी जी, मैं ऑस्ट्रेलिया से गोपनीय महिला ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
    },
  },
  {
    slug: 'usa',
    path: ROUTES.usa,
    isoCode: 'US',
    hreflang: 'en-US',
    countryName: { en: 'United States', hi: 'अमेरिका (USA)' },
    shortLabel: { en: 'USA (EST/PST)', hi: 'USA (EST/PST)' },
    timezone: 'EST / CST / PST',
    callWindow: {
      en: '08:00 AM – 11:30 AM EST & Voice Notes Anytime',
      hi: 'प्रातः 08:00 – 11:30 EST व वॉइस नोट सुविधा',
    },
    cities: [
      'Edison, NJ',
      'Jersey City, NJ',
      'Fremont, CA',
      'San Jose, CA',
      'Los Angeles, CA',
      'Seattle, WA',
      'Irving, TX',
      'Dallas, TX',
      'Austin, TX',
      'Sugar Land, TX',
      'Houston, TX',
      'Atlanta, GA',
      'Charlotte, NC',
      'Boston, MA',
      'Queens, NY',
      'Naperville, IL',
      'Chicago, IL',
    ],
    heroImage: '/src/assets/images/vivah_milan_emotional_1797834508556.webp',
    heroAlt: {
      en: 'Bride henna hands holding fresh jasmine and rose petals representing auspicious Vedic guidance for Indian women in the USA',
      hi: 'USA की भारतीय महिलाओं हेतु शुभ विवाह मिलान व वैदिक ज्योतिष परामर्श',
    },
    seoTitle: {
      en: 'Indian Female Astrologer USA | Vedic & Love Guide',
      hi: 'USA में भारतीय महिला ज्योतिषी | ऑनलाइन परामर्श',
    },
    seoDescription: {
      en: 'Woman-to-woman Indian Vedic astrology in the USA—New York, Bay Area, Dallas & Chicago. Private guidance on love marriage, Kundli, career & peace.',
      hi: 'न्यूयॉर्क, बे एरिया, डलास व पूरे USA की महिलाओं हेतु एस्ट्रो बुलबुल जोशी द्वारा गोपनीय वैदिक ज्योतिष—प्रेम विवाह, कुंडली, करियर व शांति।',
    },
    kicker: {
      en: 'UNITED STATES · COAST TO COAST',
      hi: 'अमेरिका · संपूर्ण USA हेतु ऑनलाइन सेवा',
    },
    sanskritLine: 'अमेरिका की महिलाओं हेतु शांत वैदिक परामर्श',
    h1: {
      en: 'Indian Female Vedic Astrologer for Women in the USA',
      hi: 'USA में रह रही महिलाओं के लिए भारतीय महिला ज्योतिषी',
    },
    intro: {
      en: 'Thoughtful, private Vedic astrology for women in New York, the Bay Area, Dallas, Chicago, and across America—blending classical Jyotisha depth with calm modern empathy.',
      hi: 'न्यूयॉर्क, बे एरिया, डलास, शिकागो और पूरे अमेरिका की महिलाओं के लिए—शास्त्रीय ज्योतिष की गहराई और संवेदनशील आधुनिक दृष्टिकोण के साथ गोपनीय मार्गदर्शन।',
    },
    localFocusTitle: {
      en: 'Most Requested Sessions Across the United States',
      hi: 'USA की महिलाओं के प्रमुख परामर्श विषय',
    },
    localFocusPoints: [
      {
        title: { en: 'Love, Dating & Marriage Readiness', hi: 'प्रेम, रिश्ता व विवाह स्पष्टता' },
        body: {
          en: 'Honest insight into partner compatibility, commitment delays, and reconciling personal happiness with family traditions.',
          hi: 'साथी के साथ तालमेल, विवाह में देरी और पारिवारिक परंपराओं के बीच संतुलन पर सच्चा मार्गदर्शन।',
        },
      },
      {
        title: { en: 'Tech, Healthcare & Leadership Career Timing', hi: 'करियर ग्रोथ व नई नौकरी का समय' },
        body: {
          en: 'Explore upcoming dasha shifts before changing roles, launching a venture, or relocating between US states.',
          hi: 'नौकरी बदलाव, नए व्यवसाय या एक राज्य से दूसरे राज्य में जाने से पहले अपनी दशा का सही संकेत समझें।',
        },
      },
      {
        title: { en: 'Breakup Recovery & Emotional Boundaries', hi: 'ब्रेकअप से उबरना व मानसिक शांति' },
        body: {
          en: 'Kind, realistic reading that replaces endless anxious waiting with dignity, timing clarity, and inner peace.',
          hi: 'बेचैनी और झूठी उम्मीदों के बजाय आत्म-सम्मान और सच्चे समय के साथ आगे बढ़ने में सहायक संवाद।',
        },
      },
    ],
    localNote: {
      en: 'Morning EST/CST calls or detailed WhatsApp voice-note readings ideal for Pacific Time schedules. Consultation details are shared privately on call.',
      hi: 'सुबह के EST/CST स्लॉट और PST हेतु विस्तृत वॉइस नोट उपलब्ध। सभी विवरण कॉल पर निजी रूप से तय होते हैं।',
    },
    faqs: [
      {
        q: { en: 'Can you accurately calculate charts for US-born clients and DST?', hi: 'क्या अमेरिका में जन्मे व्यक्तियों की कुंडली में डेलाइट समय सटीक गिना जाता है?' },
        a: {
          en: 'Yes. Birth city, state, and exact daylight-saving time offsets are carefully verified before reading your chart.',
          hi: 'हाँ। जन्म शहर, राज्य और डेलाइट सेविंग समय को सही रूप से जाँचकर ही कुंडली का अध्ययन किया जाता है।',
        },
      },
      {
        q: { en: 'Do I have to share my last name or social media?', hi: 'क्या मुझे अपना पूरा नाम या सोशल मीडिया बताना ज़रूरी है?' },
        a: {
          en: 'Not at all. Just your first name, birth details (if known), and your question are enough to begin calmly.',
          hi: 'बिल्कुल नहीं। केवल आपका पहला नाम, जन्म विवरण (यदि उपलब्ध हो) और प्रश्न पर्याप्त हैं।',
        },
      },
    ],
    whatsappPrompt: {
      en: 'Namaste Bulbul Joshi Ji, I am reaching out from the USA for a private Vedic astrology consultation.',
      hi: 'नमस्ते बुलबुल जोशी जी, मैं अमेरिका (USA) से गोपनीय ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
    },
  },
  {
    slug: 'uae',
    path: ROUTES.uae,
    isoCode: 'AE',
    hreflang: 'en-AE',
    countryName: { en: 'UAE (Dubai)', hi: 'संयुक्त अरब अमीरात (UAE)' },
    shortLabel: { en: 'UAE (GST)', hi: 'UAE (GST)' },
    timezone: 'GST (UTC+4)',
    callWindow: {
      en: '07:00 AM – 08:00 PM GST (Only 1.5 hrs from IST)',
      hi: 'प्रातः 07:00 – रात्रि 08:00 GST (केवल 1.5 घंटे अंतर)',
    },
    cities: ['Dubai', 'Sharjah', 'Abu Dhabi'],
    heroImage: '/src/assets/images/breakup_healing_emotional_1797834507977.webp',
    heroAlt: {
      en: 'Thoughtful Indian woman resting peacefully by a sunlit window representing confidential astrology support in Dubai and UAE',
      hi: 'दुबई व UAE की महिलाओं हेतु शांत, गोपनीय महिला ज्योतिष परामर्श',
    },
    seoTitle: {
      en: 'Indian Female Astrologer Dubai & UAE | Confidential',
      hi: 'दुबई व UAE में भारतीय महिला ज्योतिषी | गोपनीय',
    },
    seoDescription: {
      en: '100% private woman-to-woman Vedic astrology in Dubai, Abu Dhabi & Sharjah. Easy GST call slots for love marriage, married life, career & peace.',
      hi: 'दुबई, अबू धाबी व शारजाह की महिलाओं हेतु एस्ट्रो बुलबुल जोशी द्वारा गोपनीय वैदिक ज्योतिष—प्रेम विवाह, दांपत्य शांति, करियर व मानसिक सुकून।',
    },
    kicker: {
      en: 'UAE · DUBAI, ABU DHABI & SHARJAH',
      hi: 'UAE · दुबई, अबू धाबी एवं शारजाह',
    },
    sanskritLine: 'दुबई व UAE की महिलाओं हेतु गोपनीय मार्गदर्शन',
    h1: {
      en: 'Indian Female Vedic Astrologer in Dubai & Across UAE',
      hi: 'दुबई व UAE की महिलाओं के लिए भारतीय महिला ज्योतिषी',
    },
    intro: {
      en: 'With only a 90-minute difference from India, speaking privately with Astro Bulbul Joshi from Dubai, Abu Dhabi, or Sharjah is effortless—in calm English, Hindi, or Hinglish with complete confidentiality.',
      hi: 'भारत से केवल डेढ़ घंटे के समय अंतर के कारण दुबई, अबू धाबी या शारजाह से एस्ट्रो बुलबुल जोशी के साथ गोपनीय परामर्श लेना बेहद सहज है—अंग्रेज़ी, हिंदी या हिंग्लिश में।',
    },
    localFocusTitle: {
      en: 'Common Support Areas for Women in the UAE',
      hi: 'UAE की महिलाओं के प्रमुख परामर्श विषय',
    },
    localFocusPoints: [
      {
        title: { en: 'Love Marriage & Family Acceptance', hi: 'प्रेम विवाह व पारिवारिक स्वीकृति' },
        body: {
          en: 'Quiet, private perspective on relationship longevity, timing of commitment, and navigating parents’ opinions calmly.',
          hi: 'रिश्ते के भविष्य, विवाह समय और परिवार को सहजता से मनाने की दिशा में गोपनीय मार्गदर्शन।',
        },
      },
      {
        title: { en: 'Married-Life Peace & Work–Home Balance', hi: 'दांपत्य शांति व परिवार संतुलन' },
        body: {
          en: 'Warm guidance for expat wives and working mothers handling long workdays, emotional distance, or household stress.',
          hi: 'व्यस्त दिनचर्या, आपसी दूरी या घर-परिवार के तनाव के बीच शांति और विश्वास लौटाने में सहायक सलाह।',
        },
      },
      {
        title: { en: 'Career Growth, Business Moves & Apartment Vastu', hi: 'करियर, व्यवसाय व अपार्टमेंट वास्तु' },
        body: {
          en: 'Practical Varshphal timing for Dubai job switches plus subtle, rental-friendly direction harmony tips.',
          hi: 'दुबई में करियर बदलाव, नए कार्य के शुभ समय और किराए के फ्लैट के अनुरूप सरल वास्तु सुझाव।',
        },
      },
    ],
    localNote: {
      en: 'Same-day afternoon or evening GST slots are often available. All consultation details are shared privately on call.',
      hi: 'कई बार उसी दिन दोपहर या शाम का GST स्लॉट भी मिल जाता है। सभी विवरण कॉल पर निजी रूप से तय होते हैं।',
    },
    faqs: [
      {
        q: { en: 'Can I speak in privacy without video turned on?', hi: 'क्या मैं बिना वीडियो के केवल ऑडियो कॉल पर बात कर सकती हूँ?' },
        a: {
          en: 'Yes. Choose audio call, voice notes, or written WhatsApp chat—whatever makes you feel safest and most comfortable.',
          hi: 'हाँ। आप ऑडियो कॉल, वॉइस नोट या WhatsApp चैट—जिसमें सबसे अधिक सहज हों, चुन सकती हैं।',
        },
      },
      {
        q: { en: 'Do you support weekend slots for UAE working women?', hi: 'क्या UAE की कामकाजी महिलाओं हेतु वीकेंड स्लॉट उपलब्ध हैं?' },
        a: {
          en: 'Yes. We offer sessions every day of the week including Saturday and Sunday GST hours.',
          hi: 'हाँ। शनिवार और रविवार सहित सप्ताह के सभी दिनों में GST समय अनुसार स्लॉट उपलब्ध हैं।',
        },
      },
    ],
    whatsappPrompt: {
      en: 'Namaste Bulbul Joshi Ji, I am reaching out from Dubai/UAE for a private astrology consultation.',
      hi: 'नमस्ते बुलबुल जोशी जी, मैं दुबई/UAE से गोपनीय ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
    },
  },
];

export function getCountryBySlug(slug: string): CountryMarketData | undefined {
  return INTERNATIONAL_MARKETS.find((m) => m.slug === slug);
}
