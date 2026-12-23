import type { LocalizedText } from '@/src/types/i18n';
import { ROUTES } from '@/src/lib/routes';

export type GlobalRegionId =
  | 'india'
  | 'north-america'
  | 'europe-uk'
  | 'middle-east'
  | 'oceania'
  | 'asia-islands'
  | 'africa';

export interface CountryLocationGroup {
  countryCode: string;
  countryName: LocalizedText;
  timezone: string;
  callWindow: LocalizedText;
  cities: string[];
  note: LocalizedText;
  /** Internal link to a dedicated deep country page when available */
  dedicatedPath?: string;
  whatsappPrompt: LocalizedText;
}

export interface GlobalRegionSection {
  id: GlobalRegionId;
  tabLabel: LocalizedText;
  sanskritLabel: string;
  heading: LocalizedText;
  description: LocalizedText;
  countries: CountryLocationGroup[];
}

export const GLOBAL_LOCATIONS_DATA: readonly GlobalRegionSection[] = [
  {
    id: 'india',
    tabLabel: { en: 'India', hi: 'भारत' },
    sanskritLabel: 'भारतवर्ष · मुख्य मंच',
    heading: {
      en: 'India (Hindi, Hinglish & English)',
      hi: 'भारत (हिन्दी, हिंग्लिश व अंग्रेज़ी)',
    },
    description: {
      en: 'Direct woman-to-woman WhatsApp video, audio call, and voice-note guidance across metro cities and regional towns in India.',
      hi: 'भारत के सभी प्रमुख महानगरों व शहरों की महिलाओं के लिए WhatsApp वीडियो, ऑडियो कॉल और वॉइस नोट द्वारा गोपनीय परामर्श।',
    },
    countries: [
      {
        countryCode: 'IN',
        countryName: { en: 'India', hi: 'भारत' },
        timezone: 'IST (UTC+5:30)',
        callWindow: {
          en: '08:30 AM – 09:30 PM IST (Daily)',
          hi: 'प्रातः 08:30 – रात्रि 09:30 IST',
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
        note: {
          en: 'Love marriage family talks, Manglik clarity, breakup healing, career shifts & married-life peace.',
          hi: 'प्रेम विवाह व परिवार सहमति, मांगलिक स्पष्टता, ब्रेकअप शांति, करियर व वैवाहिक संतुलन।',
        },
        dedicatedPath: ROUTES.india,
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from India for a private women-only astrology reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं भारत से गोपनीय महिला ज्योतिष परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
    ],
  },
  {
    id: 'north-america',
    tabLabel: { en: 'North America', hi: 'उत्तरी अमेरिका' },
    sanskritLabel: 'कनाडा एवं अमेरिका',
    heading: {
      en: 'Canada & United States (USA)',
      hi: 'कनाडा और अमेरिका (USA)',
    },
    description: {
      en: 'Comfortable morning EST/CST/PST video slots plus asynchronous WhatsApp voice-note readings for students, working women, and NRI families.',
      hi: 'छात्राओं, कामकाजी महिलाओं और परिवारों के लिए सुबह के EST/CST/PST स्लॉट व वॉइस नोट विकल्प।',
    },
    countries: [
      {
        countryCode: 'CA',
        countryName: { en: 'Canada', hi: 'कनाडा' },
        timezone: 'EST / MST / PST',
        callWindow: {
          en: '08:00 AM – 11:30 AM EST & Voice Notes',
          hi: 'प्रातः 08:00 – 11:30 EST व वॉइस नोट',
        },
        cities: [
          'Brampton, Ontario',
          'Toronto, Ontario',
          'Mississauga, Ontario',
          'Ottawa, Ontario',
          'Hamilton, Ontario',
          'Montreal, Quebec',
          'Winnipeg, Manitoba',
          'Surrey, British Columbia',
          'Vancouver, British Columbia',
          'Calgary, Alberta',
          'Edmonton, Alberta',
        ],
        note: {
          en: 'Popular for cross-border marriage compatibility, study & career stability timing, and quiet emotional support.',
          hi: 'कनाडा–भारत विवाह मिलान, करियर स्थिरता समय और मानसिक शांति हेतु लोकप्रिय।',
        },
        dedicatedPath: ROUTES.canada,
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am messaging from Canada for a private women-only reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं कनाडा से गोपनीय परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'US',
        countryName: { en: 'United States (USA)', hi: 'अमेरिका (USA)' },
        timezone: 'EST / CST / PST',
        callWindow: {
          en: '08:00 AM – 11:30 AM EST & Voice Notes',
          hi: 'प्रातः 08:00 – 11:30 EST व वॉइस नोट',
        },
        cities: [
          'Edison, New Jersey',
          'Jersey City, New Jersey',
          'Fremont, California',
          'San Jose, California',
          'Los Angeles, California',
          'Seattle, Washington',
          'Irving, Texas',
          'Dallas, Texas',
          'Austin, Texas',
          'Sugar Land, Texas',
          'Houston, Texas',
          'Atlanta, Georgia',
          'Charlotte, North Carolina',
          'Boston, Massachusetts',
          'Queens, New York',
          'Naperville, Illinois',
          'Chicago, Illinois',
        ],
        note: {
          en: 'Accurate DST-adjusted sidereal charts for love, dating clarity, leadership transitions & breakup recovery.',
          hi: 'सटीक डेलाइट समय गणना सहित प्रेम, विवाह, करियर व भावनात्मक शांति पर मार्गदर्शन।',
        },
        dedicatedPath: ROUTES.usa,
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from the USA for a private Vedic consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं अमेरिका (USA) से गोपनीय परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
    ],
  },
  {
    id: 'europe-uk',
    tabLabel: { en: 'Europe & UK', hi: 'यूरोप व UK' },
    sanskritLabel: 'ब्रिटेन एवं यूरोप',
    heading: {
      en: 'United Kingdom, Germany, Ireland, Netherlands, Switzerland, France & Sweden',
      hi: 'यूके, जर्मनी, आयरलैंड, नीदरलैंड, स्विट्ज़रलैंड, फ़्रांस व स्वीडन',
    },
    description: {
      en: 'Effortless daytime and early-evening GMT/BST and CET slots for Indian women, students, and expat professionals across the UK & Europe.',
      hi: 'यूके और यूरोप में रह रही भारतीय महिलाओं और छात्राओं के लिए दिन व शाम के सहज GMT/BST और CET स्लॉट।',
    },
    countries: [
      {
        countryCode: 'GB',
        countryName: { en: 'United Kingdom (UK)', hi: 'यूनाइटेड किंगडम (UK)' },
        timezone: 'GMT / BST',
        callWindow: {
          en: '08:00 AM – 05:00 PM UK Time',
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
        note: {
          en: 'UK–India long-distance marriage clarity, career & relocation timing, and flat-friendly Vastu guidance.',
          hi: 'लॉन्ग-डिस्टेंस विवाह योग, करियर बदलाव और अपार्टमेंट के अनुकूल सरल वास्तु उपाय।',
        },
        dedicatedPath: ROUTES.uk,
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from the UK for a private consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं UK से गोपनीय परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'DE',
        countryName: { en: 'Germany', hi: 'जर्मनी' },
        timezone: 'CET / CEST',
        callWindow: {
          en: '08:00 AM – 06:00 PM CET',
          hi: 'प्रातः 08:00 – सायं 06:00 CET',
        },
        cities: ['Frankfurt', 'Berlin', 'Munich'],
        note: {
          en: 'English or Hindi consultations tailored for Indian women studying or building careers across Germany.',
          hi: 'जर्मनी में पढ़ाई या करियर बना रहीं भारतीय महिलाओं के लिए अंग्रेज़ी व हिन्दी में परामर्श।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am messaging from Germany for a private women-only astrology consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं जर्मनी से गोपनीय महिला ज्योतिष परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'IE',
        countryName: { en: 'Ireland', hi: 'आयरलैंड' },
        timezone: 'GMT / IST (Irish)',
        callWindow: {
          en: '08:00 AM – 05:00 PM Dublin Time',
          hi: 'प्रातः 08:00 – सायं 05:00 डबलिन समय',
        },
        cities: ['Dublin'],
        note: {
          en: 'Private English & Hindi readings for Indian women students and tech professionals in Ireland.',
          hi: 'आयरलैंड में पढ़ाई व करियर बना रहीं भारतीय महिलाओं के लिए गोपनीय अंग्रेज़ी व हिन्दी परामर्श।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Dublin, Ireland for a private women-only consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं डबलिन, आयरलैंड से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'NL',
        countryName: { en: 'Netherlands', hi: 'नीदरलैंड' },
        timezone: 'CET / CEST',
        callWindow: {
          en: '08:00 AM – 06:00 PM CET',
          hi: 'प्रातः 08:00 – सायं 06:00 CET',
        },
        cities: ['Amsterdam', 'Eindhoven'],
        note: {
          en: 'Calm relationship clarity, marriage timing & career guidance for Indian families and expats in the Netherlands.',
          hi: 'नीदरलैंड में रह रहीं भारतीय महिलाओं व परिवारों के लिए रिश्ते, विवाह व करियर मार्गदर्शन।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from the Netherlands for a private astrology reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं नीदरलैंड से गोपनीय ज्योतिष परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'CH',
        countryName: { en: 'Switzerland', hi: 'स्विट्ज़रलैंड' },
        timezone: 'CET / CEST',
        callWindow: {
          en: '08:00 AM – 06:00 PM Zurich Time',
          hi: 'प्रातः 08:00 – सायं 06:00 ज़्यूरिख समय',
        },
        cities: ['Zurich'],
        note: {
          en: 'Discreet online consultations on love, family harmony & life transitions in comfortable European hours.',
          hi: 'स्विट्ज़रलैंड के सहज समय में प्रेम, परिवार और जीवन निर्णयों हेतु गोपनीय मार्गदर्शन।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Zurich, Switzerland for a private reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं ज़्यूरिख, स्विट्ज़रलैंड से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'FR',
        countryName: { en: 'France', hi: 'फ़्रांस' },
        timezone: 'CET / CEST',
        callWindow: {
          en: '08:00 AM – 06:00 PM Paris Time',
          hi: 'प्रातः 08:00 – सायं 06:00 पेरिस समय',
        },
        cities: ['Paris'],
        note: {
          en: 'Thoughtful bilingual Kundli, compatibility & personal clarity readings for women living in France.',
          hi: 'फ़्रांस में रह रहीं महिलाओं हेतु कुंडली, मिलान और व्यक्तिगत स्पष्टता परामर्श।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Paris, France for a private consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं पेरिस, फ़्रांस से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'SE',
        countryName: { en: 'Sweden', hi: 'स्वीडन' },
        timezone: 'CET / CEST',
        callWindow: {
          en: '08:00 AM – 06:00 PM Stockholm Time',
          hi: 'प्रातः 08:00 – सायं 06:00 स्टॉकहोम समय',
        },
        cities: ['Stockholm'],
        note: {
          en: 'Warm woman-to-woman guidance on love, relocation, career growth & family balance.',
          hi: 'स्वीडन में रह रहीं भारतीय महिलाओं हेतु प्रेम, करियर और पारिवारिक संतुलन पर शांत सलाह।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Stockholm, Sweden for a private reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं स्टॉकहोम, स्वीडन से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
    ],
  },
  {
    id: 'middle-east',
    tabLabel: { en: 'Middle East', hi: 'खाड़ी देश' },
    sanskritLabel: 'मध्य पूर्व · सहज समय',
    heading: {
      en: 'UAE, Saudi Arabia, Qatar, Oman, Kuwait & Bahrain',
      hi: 'UAE, सऊदी अरब, क़तर, ओमान, कुवैत व बहरीन',
    },
    description: {
      en: 'Only 1.5 to 2.5 hours from IST—enjoy fast same-day or weekend audio/video privacy with zero late-night scheduling.',
      hi: 'भारत के समय से केवल १.५ से २.५ घंटे का अंतर—वीकेंड व शाम के समय बेहद सहज व गोपनीय संवाद।',
    },
    countries: [
      {
        countryCode: 'AE',
        countryName: { en: 'United Arab Emirates (UAE)', hi: 'संयुक्त अरब अमीरात (UAE)' },
        timezone: 'GST (UTC+4)',
        callWindow: {
          en: '07:00 AM – 08:00 PM GST',
          hi: 'प्रातः 07:00 – रात्रि 08:00 GST',
        },
        cities: ['Dubai', 'Sharjah', 'Abu Dhabi'],
        note: {
          en: 'Confidential audio/video support for love marriage, married-life harmony, boutique Vastu & career moves.',
          hi: 'प्रेम विवाह, दांपत्य शांति, बुटीक वास्तु और करियर बदलाव हेतु गोपनीय मार्गदर्शन।',
        },
        dedicatedPath: ROUTES.uae,
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Dubai/UAE for a private consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं दुबई/UAE से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'QA',
        countryName: { en: 'Qatar', hi: 'क़तर' },
        timezone: 'AST (UTC+3)',
        callWindow: {
          en: '07:00 AM – 07:00 PM Doha Time',
          hi: 'प्रातः 07:00 – सायं 07:00 दोहा समय',
        },
        cities: ['Doha'],
        note: {
          en: 'Warm woman-to-woman guidance for expat wives, working professionals, and family decisions.',
          hi: 'दोहा में रह रहीं भारतीय महिलाओं व परिवारों के लिए आत्मीय और शांत मार्गदर्शन।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Doha, Qatar for a private astrology reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं दोहा, क़तर से गोपनीय परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'OM',
        countryName: { en: 'Oman', hi: 'ओमान' },
        timezone: 'GST (UTC+4)',
        callWindow: {
          en: '07:00 AM – 08:00 PM Muscat Time',
          hi: 'प्रातः 07:00 – रात्रि 08:00 मस्कट समय',
        },
        cities: ['Muscat'],
        note: {
          en: 'Simple Hindi or English WhatsApp calls for marriage compatibility, children’s well-being & home peace.',
          hi: 'विवाह मिलान, गृह शांति और पारिवारिक निर्णयों हेतु सरल हिन्दी व अंग्रेज़ी कॉल।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Muscat, Oman for a private consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं मस्कट, ओमान से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'KW',
        countryName: { en: 'Kuwait', hi: 'कुवैत' },
        timezone: 'AST (UTC+3)',
        callWindow: {
          en: '07:00 AM – 07:00 PM Kuwait Time',
          hi: 'प्रातः 07:00 – सायं 07:00 कुवैत समय',
        },
        cities: ['Kuwait City'],
        note: {
          en: 'Discreet audio, chat, or voice-note sessions aligned comfortably with Kuwait working hours.',
          hi: 'कुवैत के समय अनुसार गोपनीय ऑडियो कॉल, चैट अथवा वॉइस नोट परामर्श।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Kuwait City for a private women-only consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं कुवैत सिटी से गोपनीय परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'SA',
        countryName: { en: 'Saudi Arabia', hi: 'सऊदी अरब' },
        timezone: 'AST (UTC+3)',
        callWindow: {
          en: '07:00 AM – 07:00 PM Riyadh Time',
          hi: 'प्रातः 07:00 – सायं 07:00 रियाद समय',
        },
        cities: ['Riyadh', 'Jeddah', 'Dammam'],
        note: {
          en: 'Completely private audio, chat, or voice-note consultations aligned comfortably with Saudi Arabia hours.',
          hi: 'सऊदी अरब के समय अनुसार पूर्ण गोपनीय ऑडियो कॉल, चैट अथवा वॉइस नोट परामर्श।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Saudi Arabia for a private women-only consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं सऊदी अरब से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'BH',
        countryName: { en: 'Bahrain', hi: 'बहरीन' },
        timezone: 'AST (UTC+3)',
        callWindow: {
          en: '07:00 AM – 07:00 PM Bahrain Time',
          hi: 'प्रातः 07:00 – सायं 07:00 बहरीन समय',
        },
        cities: ['Manama'],
        note: {
          en: 'Warm English & Hindi WhatsApp guidance for marriage compatibility, home peace & career moves.',
          hi: 'बहरीन में रह रहे भारतीय परिवारों हेतु विवाह मिलान, गृह शांति और करियर मार्गदर्शन।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Manama, Bahrain for a private consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं मनामा, बहरीन से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
    ],
  },
  {
    id: 'oceania',
    tabLabel: { en: 'Australia & NZ', hi: 'ऑस्ट्रेलिया व न्यूज़ीलैंड' },
    sanskritLabel: 'ऑस्ट्रेलिया एवं न्यूज़ीलैंड',
    heading: {
      en: 'Australia & New Zealand',
      hi: 'ऑस्ट्रेलिया और न्यूज़ीलैंड',
    },
    description: {
      en: 'Relaxed afternoon and after-work evening calls across AEST, AEDT, AWST, and NZST—easy to fit around family or study.',
      hi: 'ऑस्ट्रेलिया व न्यूज़ीलैंड के लिए दोपहर व शाम का सहज समय—पढ़ाई, नौकरी और परिवार के साथ आसानी से जुड़ें।',
    },
    countries: [
      {
        countryCode: 'AU',
        countryName: { en: 'Australia', hi: 'ऑस्ट्रेलिया' },
        timezone: 'AEST / AEDT / AWST',
        callWindow: {
          en: '01:00 PM – 11:00 PM AEST',
          hi: 'दोपहर 01:00 – रात्रि 11:00 AEST',
        },
        cities: [
          'Melbourne, Victoria',
          'Sydney, New South Wales',
          'Brisbane, Queensland',
          'Perth, Western Australia',
          'Adelaide, South Australia',
        ],
        note: {
          en: 'Love marriage clarity, married-life harmony, career timing & calm student transition support.',
          hi: 'प्रेम विवाह, दांपत्य शांति, करियर ग्रोथ और नए शहर में भावनात्मक संतुलन।',
        },
        dedicatedPath: ROUTES.australia,
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Australia for a private consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं ऑस्ट्रेलिया से गोपनीय परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'NZ',
        countryName: { en: 'New Zealand', hi: 'न्यूज़ीलैंड' },
        timezone: 'NZST / NZDT',
        callWindow: {
          en: '03:00 PM – 11:00 PM NZST',
          hi: 'दोपहर 03:00 – रात्रि 11:00 NZST',
        },
        cities: ['Auckland', 'Wellington'],
        note: {
          en: 'Thoughtful English & Hindi readings for women and Indian families settling across New Zealand.',
          hi: 'ऑकलैंड व वेलिंगटन में रह रहीं भारतीय महिलाओं और परिवारों हेतु शांत मार्गदर्शन।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from New Zealand for a private women-only reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं न्यूज़ीलैंड से गोपनीय परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
    ],
  },
  {
    id: 'asia-islands',
    tabLabel: { en: 'Asia & Islands', hi: 'एशिया व द्वीप राष्ट्र' },
    sanskritLabel: 'सांस्कृतिक आत्मीयता · एशिया',
    heading: {
      en: 'Nepal, Mauritius, Singapore, Malaysia, Hong Kong, Japan, Thailand & Fiji',
      hi: 'नेपाल, मॉरीशस, सिंगापुर, मलेशिया, हांगकांग, जापान, थाईलैंड व फ़िजी',
    },
    description: {
      en: 'Deeply shared Sanatan & Vedic heritage with almost identical calling hours—comfortable Hindi, Hinglish, and English guidance.',
      hi: 'समान वैदिक व भारतीय सांस्कृतिक परंपराओं से जुड़े इन देशों के लिए सहज दिन-शाम के समय पर गोपनीय परामर्श।',
    },
    countries: [
      {
        countryCode: 'NP',
        countryName: { en: 'Nepal', hi: 'नेपाल' },
        timezone: 'NPT (UTC+5:45)',
        callWindow: {
          en: '08:45 AM – 09:45 PM NPT',
          hi: 'प्रातः 08:45 – रात्रि 09:45 NPT',
        },
        cities: ['Kathmandu', 'Pokhara', 'Biratnagar', 'Janakpur'],
        note: {
          en: 'Just 15 minutes ahead of IST—effortless Hindi/English readings on love marriage, Kundli match & career.',
          hi: 'भारत से केवल १५ मिनट का अंतर—प्रेम विवाह, कुंडली मिलान व करियर हेतु सहज संवाद।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Nepal for a private Vedic astrology reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं नेपाल से गोपनीय वैदिक ज्योतिष परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'MU',
        countryName: { en: 'Mauritius', hi: 'मॉरीशस' },
        timezone: 'MUT (UTC+4)',
        callWindow: {
          en: '07:00 AM – 08:00 PM MUT',
          hi: 'प्रातः 07:00 – रात्रि 08:00 MUT',
        },
        cities: [
          'Port Louis',
          'Beau Bassin-Rose Hill',
          'Quatre Bornes',
          'Curepipe',
          'Triolet',
        ],
        note: {
          en: 'Respectful traditional Vedic guidance in English & Hindi for marriage, family peace & career clarity.',
          hi: 'विवाह, पारिवारिक शांति व करियर स्पष्टता हेतु सम्मानजनक वैदिक मार्गदर्शन।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Mauritius for a private women-only consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं मॉरीशस से गोपनीय महिला परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'SG',
        countryName: { en: 'Singapore', hi: 'सिंगापुर' },
        timezone: 'SGT (UTC+8)',
        callWindow: {
          en: '11:00 AM – 10:30 PM SGT',
          hi: 'प्रातः 11:00 – रात्रि 10:30 SGT',
        },
        cities: ['Singapore (Whole Country)'],
        note: {
          en: 'Confidential career, Varshphal, Tarot & relationship guidance ideal for busy Singapore schedules.',
          hi: 'सिंगापुर की व्यस्त कामकाजी महिलाओं हेतु करियर, टैरो व रिश्ते से जुड़ा शांत परामर्श।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Singapore for a private astrology reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं सिंगापुर से गोपनीय ज्योतिष परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'MY',
        countryName: { en: 'Malaysia', hi: 'मलेशिया' },
        timezone: 'MYT (UTC+8)',
        callWindow: {
          en: '11:00 AM – 10:30 PM MYT',
          hi: 'प्रातः 11:00 – रात्रि 10:30 MYT',
        },
        cities: ['Kuala Lumpur', 'Petaling Jaya', 'Penang'],
        note: {
          en: 'Calm Navamsha matching, love clarity, and home/business energy harmony in English or Hindi.',
          hi: 'नवांश मिलान, प्रेम स्पष्टता और घर-व्यवसाय की ऊर्जा शुद्धि पर शांत सलाह।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Malaysia for a private women-only consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं मलेशिया से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'FJ',
        countryName: { en: 'Fiji', hi: 'फ़िजी' },
        timezone: 'FJT (UTC+12)',
        callWindow: {
          en: '03:00 PM – 11:00 PM FJT & Voice Notes',
          hi: 'दोपहर 03:00 – रात्रि 11:00 FJT व वॉइस नोट',
        },
        cities: ['Suva', 'Nadi', 'Lautoka'],
        note: {
          en: 'Traditional Sanatan Jyotisha warmth combined with modern privacy for women and families in Fiji.',
          hi: 'फ़िजी की महिलाओं व परिवारों के लिए पारंपरिक वैदिक सम्मान और आधुनिक गोपनीयता।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Fiji for a private Vedic astrology consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं फ़िजी से गोपनीय वैदिक परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'HK',
        countryName: { en: 'Hong Kong', hi: 'हांगकांग' },
        timezone: 'HKT (UTC+8)',
        callWindow: {
          en: '11:00 AM – 10:30 PM HKT',
          hi: 'प्रातः 11:00 – रात्रि 10:30 HKT',
        },
        cities: ['Hong Kong'],
        note: {
          en: 'Confidential career, marriage compatibility & Tarot readings suited to busy Hong Kong schedules.',
          hi: 'हांगकांग की महिलाओं हेतु करियर, विवाह मिलान व टैरो परामर्श।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Hong Kong for a private consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं हांगकांग से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'JP',
        countryName: { en: 'Japan', hi: 'जापान' },
        timezone: 'JST (UTC+9)',
        callWindow: {
          en: '12:00 PM – 11:30 PM JST',
          hi: 'दोपहर 12:00 – रात्रि 11:30 JST',
        },
        cities: ['Tokyo'],
        note: {
          en: 'Easy evening Japan-time video & voice-note consultations for Indian women living in Tokyo and nearby cities.',
          hi: 'जापान में रह रहीं भारतीय महिलाओं के लिए शाम के सहज समय में वीडियो व वॉइस नोट परामर्श।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Tokyo, Japan for a private astrology reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं टोक्यो, जापान से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'TH',
        countryName: { en: 'Thailand', hi: 'थाईलैंड' },
        timezone: 'ICT (UTC+7)',
        callWindow: {
          en: '10:00 AM – 10:00 PM ICT',
          hi: 'प्रातः 10:00 – रात्रि 10:00 ICT',
        },
        cities: ['Bangkok'],
        note: {
          en: 'Calm Hindi & English guidance on relationships, business timing & home energy for Indian families in Bangkok.',
          hi: 'बैंकॉक में रह रहे भारतीय परिवारों हेतु रिश्ते, व्यापार समय व गृह शांति परामर्श।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Bangkok, Thailand for a private reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं बैंकॉक, थाईलैंड से गोपनीय परामर्श हेतु संपर्क कर रही हूँ।',
        },
      },
    ],
  },
  {
    id: 'africa',
    tabLabel: { en: 'Africa', hi: 'अफ़्रीका' },
    sanskritLabel: 'दक्षिण अफ़्रीका एवं केन्या',
    heading: {
      en: 'South Africa & Kenya',
      hi: 'दक्षिण अफ़्रीका और केन्या',
    },
    description: {
      en: 'Serving vibrant Indian families and women entrepreneurs across Durban, Johannesburg, and Nairobi during comfortable daytime hours.',
      hi: 'डरबन, जोहान्सबर्ग व नैरोबी के भारतीय परिवारों और उद्यमी महिलाओं के लिए दिन के आरामदायक समय में गोपनीय परामर्श।',
    },
    countries: [
      {
        countryCode: 'ZA',
        countryName: { en: 'South Africa', hi: 'दक्षिण अफ़्रीका' },
        timezone: 'SAST (UTC+2)',
        callWindow: {
          en: '06:30 AM – 06:00 PM SAST',
          hi: 'प्रातः 06:30 – सायं 06:00 SAST',
        },
        cities: ['Durban', 'Johannesburg'],
        note: {
          en: 'Marriage harmony, family protection, boutique/business Vastu & personal annual roadmap guidance.',
          hi: 'विवाह सामंजस्य, गृह शांति, व्यापार वास्तु और वार्षिक मार्गदर्शन।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from South Africa for a private women-only consultation.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं दक्षिण अफ़्रीका से गोपनीय परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
      {
        countryCode: 'KE',
        countryName: { en: 'Kenya', hi: 'केन्या' },
        timezone: 'EAT (UTC+3)',
        callWindow: {
          en: '07:00 AM – 07:00 PM EAT',
          hi: 'प्रातः 07:00 – सायं 07:00 EAT',
        },
        cities: ['Nairobi'],
        note: {
          en: 'Trusted bilingual Kundli, compatibility, and business-timing sessions for women in Nairobi.',
          hi: 'नैरोबी की महिलाओं हेतु कुंडली, मिलान व व्यापार समय पर विश्वसनीय मार्गदर्शन।',
        },
        whatsappPrompt: {
          en: 'Namaste Bulbul Joshi Ji, I am reaching out from Nairobi, Kenya for a private astrology reading.',
          hi: 'नमस्ते बुलबुल जोशी जी, मैं नैरोबी, केन्या से गोपनीय परामर्श के लिए संपर्क कर रही हूँ।',
        },
      },
    ],
  },
] as const;

export const TOTAL_GLOBAL_COUNTRIES = GLOBAL_LOCATIONS_DATA.reduce(
  (sum, region) => sum + region.countries.length,
  0
);

export const TOTAL_GLOBAL_CITIES = GLOBAL_LOCATIONS_DATA.reduce(
  (sum, region) =>
    sum + region.countries.reduce((cSum, country) => cSum + country.cities.length, 0),
  0
);

export const ALL_SERVED_COUNTRY_NAMES = GLOBAL_LOCATIONS_DATA.flatMap((region) =>
  region.countries.map((c) => c.countryName.en)
);
