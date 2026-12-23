import type { LocalizedText } from '@/src/types/i18n';
import { ROUTES } from '@/src/lib/routes';

export interface CitySeoData {
  slug: string;
  path: string;
  cityName: LocalizedText;
  regionLabel: LocalizedText;
  countrySlug: 'india' | 'uk' | 'canada' | 'australia' | 'usa' | 'uae';
  countryName: string;
  countryPath: string;
  timezone: string;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  kicker: LocalizedText;
  h1: LocalizedText;
  intro: LocalizedText;
  localFocusTitle: LocalizedText;
  localFocusBody: LocalizedText;
  highlights: LocalizedText[];
  whatsappPrompt: LocalizedText;
  heroImage: string;
  heroAlt: LocalizedText;
  faqs: Array<{ q: LocalizedText; a: LocalizedText }>;
}

export const CITY_LANDING_PAGES: readonly CitySeoData[] = [
  {
    slug: 'haridwar',
    path: '/astrologer-in-haridwar',
    cityName: { en: 'Haridwar', hi: 'हरिद्वार' },
    regionLabel: { en: 'Uttarakhand, India', hi: 'उत्तराखंड, भारत' },
    countrySlug: 'india',
    countryName: 'India',
    countryPath: ROUTES.india,
    timezone: 'IST (UTC+5:30)',
    seoTitle: {
      en: 'Lady Astrologer in Haridwar — Women-Only | Bulbul Joshi',
      hi: 'हरिद्वार में महिला ज्योतिषी — गोपनीय परामर्श | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Private woman-to-woman Vedic astrology from Haridwar by Astro Bulbul Joshi. Love marriage, Kundli matching, career & family clarity—100% confidential.',
      hi: 'हरिद्वार से एस्ट्रो बुलबुल जोशी द्वारा महिलाओं के लिए गोपनीय वैदिक ज्योतिष, प्रेम विवाह, कुंडली मिलान और करियर मार्गदर्शन।',
    },
    kicker: {
      en: 'HARIDWAR, UTTARAKHAND · WOMEN-ONLY SANCTUARY',
      hi: 'हरिद्वार, उत्तराखंड · केवल महिलाओं हेतु',
    },
    h1: {
      en: 'Private Vedic Astrology in Haridwar for Women & Girls',
      hi: 'हरिद्वार में महिलाओं व युवतियों हेतु गोपनीय वैदिक ज्योतिष',
    },
    intro: {
      en: 'Rooted in sacred Haridwar, Astro Bulbul Joshi offers calm, non-judgmental Parashari Jyotish, love marriage guidance, Kundli matching, Tarot, and practical Vastu—strictly woman-to-woman.',
      hi: 'तीर्थ नगरी हरिद्वार से एस्ट्रो बुलबुल जोशी महिलाओं को प्रेम विवाह, गुण मिलान, करियर व जीवन स्पष्टता के लिए शांत और गोपनीय वैदिक मार्गदर्शन देती हैं।',
    },
    localFocusTitle: {
      en: 'Haridwar’s Trusted Woman-to-Woman Guidance Space',
      hi: 'हरिद्वार व उत्तराखंड में भरोसेमंद महिला ज्योतिष संवाद',
    },
    localFocusBody: {
      en: 'Whether you live in Haridwar, Rishikesh, Dehradun, or Roorkee, book a calm private WhatsApp or voice consultation without fear tactics, family leaks, or rushed software printouts.',
      hi: 'हरिद्वार, ऋषिकेश, देहरादून या रुड़की से आप बिना किसी डर या संकोच के निजी WhatsApp या कॉल पर अपना परामर्श बुक कर सकती हैं।',
    },
    highlights: [
      { en: 'Love marriage & family approval guidance', hi: 'प्रेम विवाह व पारिवारिक सहमति मार्गदर्शन' },
      { en: '36-Guna Ashtakoota & Navamsha matching', hi: '36 गुण अष्टकूट व नवांश कुंडली मिलान' },
      { en: 'Career, education & marriage delay timing', hi: 'करियर, शिक्षा व विवाह विलंब समय विश्लेषण' },
    ],
    whatsappPrompt: {
      en: 'Namaste, I am reaching out from Haridwar / Uttarakhand for a private women-only astrology reading.',
      hi: 'नमस्ते, मैं हरिद्वार / उत्तराखंड से गोपनीय महिला ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
    },
    heroImage: '/src/assets/images/astrology_kundli_reading_1797829809676.webp',
    heroAlt: {
      en: 'Traditional Vedic Kundli chart and Rudraksha representing astrology guidance from Haridwar',
      hi: 'हरिद्वार से वैदिक जन्म कुंडली परामर्श दर्शाता चित्र',
    },
    faqs: [
      {
        q: {
          en: 'Are consultations from Haridwar completely confidential?',
          hi: 'क्या हरिद्वार से होने वाले परामर्श पूरी तरह गोपनीय होते हैं?',
        },
        a: {
          en: 'Yes. Every conversation is strictly private between you and Astro Bulbul Joshi—never shared with family or third parties.',
          hi: 'हाँ। प्रत्येक बातचीत पूरी तरह गोपनीय और केवल महिला-से-महिला संवाद में रहती है।',
        },
      },
      {
        q: {
          en: 'Do you also guide women in Rishikesh, Dehradun, and Roorkee?',
          hi: 'क्या ऋषिकेश, देहरादून और रुड़की की महिलाएँ भी जुड़ सकती हैं?',
        },
        a: {
          en: 'Yes, private online phone and WhatsApp sessions serve all of Uttarakhand, India, and 28 countries worldwide.',
          hi: 'हाँ, पूरे उत्तराखंड, भारत और 28 देशों से महिलाएँ ऑनलाइन परामर्श ले सकती हैं।',
        },
      },
    ],
  },
  {
    slug: 'delhi',
    path: '/astrologer-in-delhi',
    cityName: { en: 'Delhi NCR', hi: 'दिल्ली NCR' },
    regionLabel: { en: 'Delhi, Noida, Gurugram', hi: 'दिल्ली, नोएडा, गुरुग्राम' },
    countrySlug: 'india',
    countryName: 'India',
    countryPath: ROUTES.india,
    timezone: 'IST (UTC+5:30)',
    seoTitle: {
      en: 'Lady Astrologer in Delhi NCR — Women Only | Bulbul Joshi',
      hi: 'दिल्ली NCR में महिला ज्योतिषी — गोपनीय परामर्श | बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Confidential woman-to-woman Vedic astrology for Delhi, Noida & Gurugram women. Love marriage, breakup healing, Kundli match & career timing online.',
      hi: 'दिल्ली, नोएडा व गुरुग्राम की महिलाओं के लिए गोपनीय वैदिक ज्योतिष—प्रेम विवाह, ब्रेकअप स्पष्टता, गुण मिलान व करियर मार्गदर्शन।',
    },
    kicker: { en: 'DELHI NCR · PRIVATE ONLINE GUIDANCE', hi: 'दिल्ली NCR · गोपनीय ऑनलाइन परामर्श' },
    h1: {
      en: 'Private Vedic Astrology for Women in Delhi NCR',
      hi: 'दिल्ली NCR की महिलाओं के लिए गोपनीय वैदिक ज्योतिष',
    },
    intro: {
      en: 'Skip crowded chambers and awkward calls. Women across South Delhi, Noida, Gurugram, Faridabad, and Ghaziabad trust Astro Bulbul Joshi for calm, private relationship and career clarity.',
      hi: 'भीड़भाड़ और संकोच से दूर, दिल्ली, नोएडा, गुरुग्राम, फरीदाबाद और गाज़ियाबाद की महिलाएँ शांत व गोपनीय मार्गदर्शन के लिए ऑनलाइन जुड़ती हैं।',
    },
    localFocusTitle: {
      en: 'Designed Around Busy Delhi NCR Schedules',
      hi: 'दिल्ली NCR की व्यस्त दिनचर्या के अनुकूल निजी समय',
    },
    localFocusBody: {
      en: 'Flexible morning, lunch, and evening IST call slots make it easy to speak freely about love marriage worries, workplace shifts, marriage delay, or personal healing in complete privacy.',
      hi: 'सुबह, दोपहर और शाम के लचीले स्लॉट में आप प्रेम विवाह, करियर बदलाव या निजी उलझनों पर बिना किसी झिझक के बात कर सकती हैं।',
    },
    highlights: [
      { en: 'Love marriage & inter-caste family talks', hi: 'प्रेम विवाह व पारिवारिक संवाद स्पष्टता' },
      { en: 'Breakup healing & ex-partner clarity', hi: 'ब्रेकअप के बाद भावनात्मक स्पष्टता' },
      { en: 'Corporate career switch & abroad study yoga', hi: 'करियर बदलाव व विदेश अध्ययन योग' },
    ],
    whatsappPrompt: {
      en: 'Namaste, I am contacting from Delhi NCR for a private astrology consultation.',
      hi: 'नमस्ते, मैं दिल्ली NCR से गोपनीय ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
    },
    heroImage: '/src/assets/images/love_marriage_emotional_1797834508760.webp',
    heroAlt: {
      en: 'Calm relationship and marriage astrology guidance for women in Delhi NCR',
      hi: 'दिल्ली NCR की महिलाओं के लिए प्रेम व विवाह ज्योतिष मार्गदर्शन',
    },
    faqs: [
      {
        q: {
          en: 'Do I need to travel anywhere in Delhi for the reading?',
          hi: 'क्या परामर्श के लिए दिल्ली में कहीं आना पड़ेगा?',
        },
        a: {
          en: 'No. Every reading happens privately over phone or WhatsApp at your chosen IST time slot.',
          hi: 'नहीं। सभी परामर्श आपके चुने हुए समय पर फोन या WhatsApp द्वारा गोपनीय रूप से होते हैं।',
        },
      },
      {
        q: {
          en: 'Are consultations available in both Hindi and English?',
          hi: 'क्या परामर्श हिंदी और अंग्रेज़ी दोनों में उपलब्ध है?',
        },
        a: {
          en: 'Yes, choose whichever language feels most comfortable—Hindi, English, or natural Hinglish.',
          hi: 'हाँ, आप अपनी सुविधा अनुसार हिंदी या अंग्रेज़ी किसी भी भाषा में बात कर सकती हैं।',
        },
      },
    ],
  },
  {
    slug: 'mumbai',
    path: '/astrologer-in-mumbai',
    cityName: { en: 'Mumbai', hi: 'मुंबई' },
    regionLabel: { en: 'Maharashtra, India', hi: 'महाराष्ट्र, भारत' },
    countrySlug: 'india',
    countryName: 'India',
    countryPath: ROUTES.india,
    timezone: 'IST (UTC+5:30)',
    seoTitle: {
      en: 'Lady Astrologer in Mumbai — Women Only | Bulbul Joshi',
      hi: 'मुंबई में महिला ज्योतिषी — गोपनीय परामर्श | बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Private woman-to-woman Vedic astrology for Mumbai, Navi Mumbai & Pune women. Love clarity, Kundli matching, Tarot & career timing online.',
      hi: 'मुंबई, नवी मुंबई व पुणे की महिलाओं के लिए गोपनीय वैदिक ज्योतिष, प्रेम स्पष्टता, गुण मिलान, टैरो और करियर मार्गदर्शन।',
    },
    kicker: { en: 'MUMBAI & MAHARASHTRA · WOMEN-ONLY', hi: 'मुंबई व महाराष्ट्र · केवल महिलाओं हेतु' },
    h1: {
      en: 'Confidential Vedic Astrology for Women in Mumbai',
      hi: 'मुंबई की महिलाओं के लिए गोपनीय वैदिक ज्योतिष',
    },
    intro: {
      en: 'From Bandra and Andheri to Thane, Navi Mumbai, and Pune—speak privately with Astro Bulbul Joshi for grounded Vedic timing, Tarot clarity, and empathetic relationship guidance.',
      hi: 'बांद्रा व अंधेरी से लेकर ठाणे, नवी मुंबई और पुणे तक—शांत, सटीक और संवेदनशील वैदिक ज्योतिष व टैरो मार्गदर्शन।',
    },
    localFocusTitle: {
      en: 'Modern Clarity Without Fear Tactics',
      hi: 'बिना डराए, आधुनिक और व्यावहारिक मार्गदर्शन',
    },
    localFocusBody: {
      en: 'Whether balancing a demanding career in finance/media, navigating a long-distance relationship, or evaluating a marriage proposal, receive practical, empowering remedies that fit city life.',
      hi: 'करियर, लॉन्ग-डिस्टेंस रिश्तों या विवाह प्रस्तावों पर निर्णय लेते समय शहर की जीवनशैली के अनुकूल सरल व व्यावहारिक उपाय प्राप्त करें।',
    },
    highlights: [
      { en: 'Career growth, business & promotion timing', hi: 'करियर उन्नति, बिजनेस व प्रमोशन समय' },
      { en: 'Kundli matching beyond fear-based labels', hi: 'भय-मुक्त सटीक कुंडली मिलान' },
      { en: 'Combined Tarot & Lo Shu numerology sessions', hi: 'टैरो कार्ड व लो-शू अंकज्योतिष परामर्श' },
    ],
    whatsappPrompt: {
      en: 'Namaste, I am reaching out from Mumbai for a private women-only reading.',
      hi: 'नमस्ते, मैं मुंबई से गोपनीय महिला ज्योतिष परामर्श के लिए लिख रही हूँ।',
    },
    heroImage: '/src/assets/images/career_varshphal_woman_1797834508147.webp',
    heroAlt: {
      en: 'Confident woman planning career and relationship clarity in Mumbai',
      hi: 'मुंबई की आत्मनिर्भर महिलाओं के लिए करियर व संबंध मार्गदर्शन',
    },
    faqs: [
      {
        q: {
          en: 'Can I book an evening session after office hours in Mumbai?',
          hi: 'क्या मुंबई में ऑफिस के बाद शाम का स्लॉट मिल सकता है?',
        },
        a: {
          en: 'Yes. Share your preferred evening window on WhatsApp or via the booking form to confirm availability.',
          hi: 'हाँ। अपनी सुविधा अनुसार शाम का समय बुकिंग फॉर्म या WhatsApp पर साझा करें।',
        },
      },
    ],
  },
  {
    slug: 'london',
    path: '/astrologer-in-london',
    cityName: { en: 'London', hi: 'लंदन' },
    regionLabel: { en: 'United Kingdom', hi: 'यूनाइटेड किंगडम' },
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    countryPath: ROUTES.uk,
    timezone: 'GMT / BST',
    seoTitle: {
      en: 'Indian Lady Astrologer in London UK | Bulbul Joshi',
      hi: 'लंदन UK में भारतीय महिला ज्योतिषी | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Private Vedic astrology for Indian & NRI women in London, Southall, Wembley & across the UK. Love marriage, Kundli matching & career clarity on WhatsApp.',
      hi: 'लंदन, साउथॉल, वेम्बली व पूरे UK की महिलाओं के लिए गोपनीय वैदिक ज्योतिष, प्रेम विवाह व कुंडली मिलान।',
    },
    kicker: { en: 'LONDON & UK · GMT / BST FRIENDLY', hi: 'लंदन व UK · समय-अनुकूल ऑनलाइन परामर्श' },
    h1: {
      en: 'Private Vedic Astrology for Women in London & the UK',
      hi: 'लंदन व UK की महिलाओं के लिए गोपनीय वैदिक ज्योतिष',
    },
    intro: {
      en: 'Serving women across Southall, Wembley, Harrow, East London, Birmingham, and Manchester—with accurate birth-chart conversion for UK time zones and calm woman-to-woman guidance.',
      hi: 'साउथॉल, वेम्बली, हैरो, ईस्ट लंदन, बर्मिंघम और मैनचेस्टर की महिलाओं के लिए UK समय अनुसार गोपनीय वैदिक मार्गदर्शन।',
    },
    localFocusTitle: {
      en: 'Understanding NRI Relationships & Family Expectations',
      hi: 'विदेश में रिश्तों और पारिवारिक अपेक्षाओं की समझ',
    },
    localFocusBody: {
      en: 'From inter-cultural marriage talks to visa/job transitions and long-distance relationship clarity, get grounded Parashari Jyotish tailored to life in the UK.',
      hi: 'लंदन व UK में करियर बदलाव, वीज़ा, लॉन्ग-डिस्टेंस रिश्ते और पारिवारिक संवाद के लिए संवेदनशील और शांत मार्गदर्शन।',
    },
    highlights: [
      { en: 'UK-friendly GMT / BST appointment windows', hi: 'UK समय (GMT/BST) के अनुकूल स्लॉट' },
      { en: 'Love marriage & UK/India Kundli matching', hi: 'लव मैरिज व भारत-UK कुंडली मिलान' },
      { en: 'Visa, study & career growth timing checks', hi: 'वीज़ा, अध्ययन व करियर उन्नति समय' },
    ],
    whatsappPrompt: {
      en: 'Namaste, I am reaching out from London, UK for a private Vedic astrology reading.',
      hi: 'नमस्ते, मैं लंदन (UK) से गोपनीय वैदिक ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
    },
    heroImage: '/src/assets/images/abroad_career_woman_1797834509747.webp',
    heroAlt: {
      en: 'Indian woman abroad in London seeking calm Vedic astrology clarity',
      hi: 'लंदन में रह रही भारतीय महिलाओं के लिए ऑनलाइन वैदिक ज्योतिष',
    },
    faqs: [
      {
        q: {
          en: 'How are UK birth times handled for Kundli calculations?',
          hi: 'UK में जन्मे लोगों की कुंडली के समय की गणना कैसे होती है?',
        },
        a: {
          en: 'Exact local city coordinates, date, and GMT/BST daylight-saving rules are always applied accurately.',
          hi: 'जन्म शहर के सटीक अक्षांश, तिथि और GMT/BST समर टाइम नियम के अनुसार सटीक गणना की जाती है।',
        },
      },
    ],
  },
  {
    slug: 'dubai',
    path: '/astrologer-in-dubai',
    cityName: { en: 'Dubai', hi: 'दुबई' },
    regionLabel: { en: 'United Arab Emirates', hi: 'संयुक्त अरब अमीरात' },
    countrySlug: 'uae',
    countryName: 'United Arab Emirates',
    countryPath: ROUTES.uae,
    timezone: 'GST (UTC+4)',
    seoTitle: {
      en: 'Indian Lady Astrologer in Dubai UAE | Bulbul Joshi',
      hi: 'दुबई UAE में भारतीय महिला ज्योतिषी | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Confidential woman-to-woman Vedic astrology for Indian & NRI women in Dubai, Sharjah & Abu Dhabi. Love, marriage, career & Vastu harmony online.',
      hi: 'दुबई, शारजाह व अबू धाबी की महिलाओं के लिए गोपनीय वैदिक ज्योतिष—प्रेम, विवाह, करियर व गृह वास्तु मार्गदर्शन।',
    },
    kicker: { en: 'DUBAI & UAE · GST FRIENDLY', hi: 'दुबई व UAE · समय-अनुकूल ऑनलाइन' },
    h1: {
      en: 'Private Vedic Astrology for Women in Dubai & the UAE',
      hi: 'दुबई व UAE की महिलाओं के लिए गोपनीय वैदिक ज्योतिष',
    },
    intro: {
      en: 'Trusted by women across Dubai, Sharjah, and Abu Dhabi for private marriage clarity, career transitions, relocation timing, and non-demolition apartment Vastu guidance.',
      hi: 'दुबई, शारजाह और अबू धाबी की महिलाओं के लिए विवाह स्पष्टता, करियर बदलाव और सरल बिना तोड़-फोड़ अपार्टमेंट वास्तु मार्गदर्शन।',
    },
    localFocusTitle: {
      en: 'Effortless Scheduling Just 1.5 Hours Behind IST',
      hi: 'भारत समय से केवल 1.5 घंटे के अंतर पर सहज बुकिंग',
    },
    localFocusBody: {
      en: 'Enjoy smooth same-day or next-day WhatsApp coordination for personal questions you prefer keeping completely separate from family and workplace circles.',
      hi: 'परिवार और कार्यक्षेत्र से पूरी तरह गोपनीय रखते हुए WhatsApp व कॉल पर सहज परामर्श लें।',
    },
    highlights: [
      { en: 'Apartment Vastu & calm home energy tips', hi: 'अपार्टमेंट वास्तु व सरल गृह ऊर्जा संतुलन' },
      { en: 'Love, marriage & compatibility clarity', hi: 'प्रेम, विवाह व गुण मिलान मार्गदर्शन' },
      { en: 'Business, job & relocation timing windows', hi: 'व्यवसाय, नौकरी व स्थान परिवर्तन समय' },
    ],
    whatsappPrompt: {
      en: 'Namaste, I am reaching out from Dubai, UAE for a confidential consultation.',
      hi: 'नमस्ते, मैं दुबई (UAE) से गोपनीय ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
    },
    heroImage: '/src/assets/images/astrology_vastu_harmony_1797829810535.webp',
    heroAlt: {
      en: 'Calm Vastu and Vedic astrology guidance for women in Dubai and UAE',
      hi: 'दुबई व UAE की महिलाओं के लिए वैदिक ज्योतिष व वास्तु मार्गदर्शन',
    },
    faqs: [
      {
        q: {
          en: 'Can I book a private audio or WhatsApp session from Dubai?',
          hi: 'क्या दुबई से WhatsApp या ऑडियो कॉल द्वारा गोपनीय परामर्श संभव है?',
        },
        a: {
          en: 'Yes. All UAE consultations run smoothly over private WhatsApp or voice calls in Hindi or English.',
          hi: 'हाँ। UAE की सभी महिलाएँ हिंदी या अंग्रेज़ी में निजी WhatsApp या वॉइस कॉल पर परामर्श ले सकती हैं।',
        },
      },
    ],
  },
  {
    slug: 'toronto',
    path: '/astrologer-in-toronto',
    cityName: { en: 'Toronto & Brampton', hi: 'टोरंटो व ब्रैम्पटन' },
    regionLabel: { en: 'Ontario, Canada', hi: 'ओंटारियो, कनाडा' },
    countrySlug: 'canada',
    countryName: 'Canada',
    countryPath: ROUTES.canada,
    timezone: 'EST / EDT',
    seoTitle: {
      en: 'Indian Lady Astrologer in Toronto & Brampton | Bulbul Joshi',
      hi: 'टोरंटो व ब्रैम्पटन में महिला ज्योतिषी | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Private woman-to-woman Vedic astrology for women in Toronto, Brampton, Mississauga & Surrey. Love marriage, PR/career timing & Kundli match online.',
      hi: 'टोरंटो, ब्रैम्पटन, मिसिसॉगा व सरी की महिलाओं के लिए गोपनीय वैदिक ज्योतिष, प्रेम विवाह, करियर व कुंडली मिलान।',
    },
    kicker: { en: 'TORONTO, BRAMPTON & CANADA · EST / EDT', hi: 'टोरंटो, ब्रैम्पटन व कनाडा' },
    h1: {
      en: 'Private Vedic Astrology for Women in Toronto & Brampton',
      hi: 'टोरंटो व ब्रैम्पटन की महिलाओं के लिए गोपनीय वैदिक ज्योतिष',
    },
    intro: {
      en: 'Warm, judgment-free Jyotish guidance tailored for students, working professionals, and families across Toronto, Brampton, Mississauga, Calgary, and Vancouver.',
      hi: 'टोरंटो, ब्रैम्पटन, मिसिसॉगा, कैलगरी और वैंकूवर की छात्राओं, प्रोफेशनल्स व परिवारों के लिए शांत व गोपनीय वैदिक मार्गदर्शन।',
    },
    localFocusTitle: {
      en: 'Calm Support Across Long-Distance & Settlement Choices',
      hi: 'विदेश में सेटलमेंट व लॉन्ग-डिस्टेंस रिश्तों में स्पष्टता',
    },
    localFocusBody: {
      en: 'Get realistic timing clarity on marriage proposals, family approval across continents, job growth, and emotional steadiness while building life in Canada.',
      hi: 'कनाडा में करियर, PR समय, भारत-कनाडा रिश्तों और परिवार की सहमति पर शांत व व्यावहारिक मार्गदर्शन प्राप्त करें।',
    },
    highlights: [
      { en: 'Toronto / Brampton morning & evening slots', hi: 'कनाडा समय (EST/EDT) अनुसार सुबह-शाम स्लॉट' },
      { en: 'Canada-India Kundli & Navamsha matching', hi: 'कनाडा-भारत कुंडली व नवांश मिलान' },
      { en: 'Study, career & settlement timing review', hi: 'पढ़ाई, करियर व सेटलमेंट समय अध्ययन' },
    ],
    whatsappPrompt: {
      en: 'Namaste, I am reaching out from Toronto / Brampton, Canada for a private reading.',
      hi: 'नमस्ते, मैं टोरंटो / ब्रैम्पटन (कनाडा) से गोपनीय ज्योतिष परामर्श हेतु लिख रही हूँ।',
    },
    heroImage: '/src/assets/images/abroad_career_woman_1797834509747.webp',
    heroAlt: {
      en: 'Calm Vedic astrology support for women living in Toronto and Brampton Canada',
      hi: 'टोरंटो व ब्रैम्पटन की महिलाओं के लिए ऑनलाइन वैदिक ज्योतिष',
    },
    faqs: [
      {
        q: {
          en: 'Do you serve Mississauga, Surrey, and Vancouver too?',
          hi: 'क्या मिसिसॉगा, सरी और वैंकूवर की महिलाएँ भी परामर्श ले सकती हैं?',
        },
        a: {
          en: 'Yes. Online consultations are scheduled smoothly across all Canadian time zones.',
          hi: 'हाँ। कनाडा के सभी टाइम ज़ोन के अनुसार ऑनलाइन परामर्श उपलब्ध है।',
        },
      },
    ],
  },
  {
    slug: 'sydney',
    path: '/astrologer-in-sydney',
    cityName: { en: 'Sydney & Melbourne', hi: 'सिडनी व मेलबर्न' },
    regionLabel: { en: 'Australia', hi: 'ऑस्ट्रेलिया' },
    countrySlug: 'australia',
    countryName: 'Australia',
    countryPath: ROUTES.australia,
    timezone: 'AEST / AEDT',
    seoTitle: {
      en: 'Indian Lady Astrologer in Sydney & Melbourne | Bulbul Joshi',
      hi: 'सिडनी व मेलबर्न में महिला ज्योतिषी | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Confidential Vedic astrology for Indian & NRI women in Sydney, Melbourne, Brisbane & Perth. Love clarity, Kundli match & career timing in AEST/AEDT.',
      hi: 'सिडनी, मेलबर्न, ब्रिस्बेन व पर्थ की महिलाओं के लिए गोपनीय वैदिक ज्योतिष—प्रेम, कुंडली मिलान व करियर मार्गदर्शन।',
    },
    kicker: { en: 'SYDNEY, MELBOURNE & AUSTRALIA · AEST / AEDT', hi: 'सिडनी, मेलबर्न व ऑस्ट्रेलिया' },
    h1: {
      en: 'Private Vedic Astrology for Women in Sydney & Melbourne',
      hi: 'सिडनी व मेलबर्न की महिलाओं के लिए गोपनीय वैदिक ज्योतिष',
    },
    intro: {
      en: 'Serving women across Sydney, Parramatta, Melbourne, Brisbane, Adelaide, and Perth with calm, fear-free Jyotish, love compatibility, and career timing sessions.',
      hi: 'सिडनी, पैरामैटा, मेलबर्न, ब्रिस्बेन, एडिलेड और पर्थ की महिलाओं के लिए शांत, भय-मुक्त वैदिक ज्योतिष व करियर मार्गदर्शन।',
    },
    localFocusTitle: {
      en: 'Convenient AEST / AEDT Evening Slots',
      hi: 'ऑस्ट्रेलिया समय अनुसार सहज शाम के स्लॉट',
    },
    localFocusBody: {
      en: 'Discuss love marriage, breakup healing, family expectations, or career moves comfortably in Hindi or English from the privacy of your home.',
      hi: 'अपने घर की गोपनीयता में हिंदी या अंग्रेज़ी में प्रेम विवाह, ब्रेकअप स्पष्टता, परिवार या करियर पर आराम से बात करें।',
    },
    highlights: [
      { en: 'AEST / AEDT friendly appointment hours', hi: 'ऑस्ट्रेलिया समय अनुसार अनुकूल बुकिंग' },
      { en: 'Honest 36-Guna & Navamsha matching', hi: 'ईमानदार 36 गुण व नवांश मिलान' },
      { en: 'Career growth & abroad settlement timing', hi: 'करियर उन्नति व विदेश सेटलमेंट समय' },
    ],
    whatsappPrompt: {
      en: 'Namaste, I am contacting from Australia (Sydney / Melbourne) for a private reading.',
      hi: 'नमस्ते, मैं ऑस्ट्रेलिया (सिडनी / मेलबर्न) से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
    },
    heroImage: '/src/assets/images/personal_spiritual_growth_1797848992144.webp',
    heroAlt: {
      en: 'Serene personal growth and Vedic astrology guidance for women in Australia',
      hi: 'ऑस्ट्रेलिया में रह रही महिलाओं के लिए शांत वैदिक ज्योतिष मार्गदर्शन',
    },
    faqs: [
      {
        q: {
          en: 'How does scheduling work between India and Australia?',
          hi: 'भारत और ऑस्ट्रेलिया के समय अंतर में बुकिंग कैसे होती है?',
        },
        a: {
          en: 'Share your city and preferred local evening slot; we confirm the exact IST/AEST match directly on WhatsApp.',
          hi: 'अपना शहर व पसंदीदा समय भेजें; हम WhatsApp पर सटीक IST/AEST समय की पुष्टि कर देते हैं।',
        },
      },
    ],
  },
  {
    slug: 'new-york',
    path: '/astrologer-in-new-york',
    cityName: { en: 'New York & New Jersey', hi: 'न्यूयॉर्क व न्यू जर्सी' },
    regionLabel: { en: 'United States', hi: 'संयुक्त राज्य अमेरिका' },
    countrySlug: 'usa',
    countryName: 'United States',
    countryPath: ROUTES.usa,
    timezone: 'EST / EDT',
    seoTitle: {
      en: 'Indian Lady Astrologer in New York & NJ | Bulbul Joshi',
      hi: 'न्यूयॉर्क व NJ में भारतीय महिला ज्योतिषी | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Private woman-to-woman Vedic astrology for women in New York, Edison NJ, Bay Area & USA. Love marriage, Kundli matching, Tarot & career timing online.',
      hi: 'न्यूयॉर्क, एडिसन (NJ), बे एरिया व पूरे USA की महिलाओं के लिए गोपनीय वैदिक ज्योतिष, प्रेम विवाह, कुंडली मिलान व करियर मार्गदर्शन।',
    },
    kicker: { en: 'NEW YORK, EDISON NJ & USA · EST / EDT', hi: 'न्यूयॉर्क, NJ व USA' },
    h1: {
      en: 'Private Vedic Astrology for Women in New York & New Jersey',
      hi: 'न्यूयॉर्क व न्यू जर्सी की महिलाओं के लिए गोपनीय वैदिक ज्योतिष',
    },
    intro: {
      en: 'Trusted by women across NYC, Edison, Jersey City, San Francisco Bay Area, Dallas, and Chicago for grounded Parashari Jyotish, love compatibility, and career clarity.',
      hi: 'NYC, एडिसन, जर्सी सिटी, बे एरिया, डलास व शिकागो की महिलाओं के लिए सटीक पाराशरी ज्योतिष, प्रेम सामंजस्य व करियर स्पष्टता।',
    },
    localFocusTitle: {
      en: 'Thoughtful Guidance for Modern Indian-American Women',
      hi: 'आधुनिक भारतीय-अमेरिकी महिलाओं हेतु संवेदनशील मार्गदर्शन',
    },
    localFocusBody: {
      en: 'Clear, compassionate conversations around dating intentions, inter-cultural marriage, career switches, and emotional peace—always confidential, zero fear tactics.',
      hi: 'रिश्तों, अंतर्सांस्कृतिक विवाह, करियर बदलाव और मानसिक शांति पर पूरी गोपनीयता और बिना किसी भय के शांत संवाद।',
    },
    highlights: [
      { en: 'US EST/PST friendly morning & evening calls', hi: 'USA समय (EST/PST) के अनुकूल स्लॉट' },
      { en: 'Modern relationship & marriage timing clarity', hi: 'आधुनिक रिश्ते व विवाह समय स्पष्टता' },
      { en: 'Tarot, numerology & annual Varshphal insights', hi: 'टैरो, अंकज्योतिष व वार्षिक वर्षफल मार्गदर्शन' },
    ],
    whatsappPrompt: {
      en: 'Namaste, I am reaching out from New York / New Jersey, USA for a private reading.',
      hi: 'नमस्ते, मैं न्यूयॉर्क / न्यू जर्सी (USA) से गोपनीय ज्योतिष परामर्श हेतु लिख रही हूँ।',
    },
    heroImage: '/src/assets/images/astrology_tarot_numerology_1797829811116.webp',
    heroAlt: {
      en: 'Editorial tarot cards and Vedic guidance representing consultations for women in New York and USA',
      hi: 'न्यूयॉर्क व USA की महिलाओं के लिए वैदिक ज्योतिष व टैरो मार्गदर्शन',
    },
    faqs: [
      {
        q: {
          en: 'Can I share birth details for someone born in the USA?',
          hi: 'क्या USA में जन्मी कुंडली का सटीक विश्लेषण हो सकता है?',
        },
        a: {
          en: 'Yes. US birth city, date, local time, and historical Daylight Saving rules are carefully applied.',
          hi: 'हाँ। USA के जन्म शहर, तिथि, स्थानीय समय और Daylight Saving नियमों का सटीक ध्यान रखा जाता है।',
        },
      },
    ],
  },
] as const;

export function getCityBySlug(slug: string): CitySeoData | undefined {
  return CITY_LANDING_PAGES.find((c) => c.slug === slug);
}
