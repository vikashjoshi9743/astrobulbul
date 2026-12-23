import {
  TOTAL_GLOBAL_CITIES,
  TOTAL_GLOBAL_COUNTRIES,
} from '@/src/data/globalLocationsData';
import type { LocalizedText } from '@/src/types/i18n';

export interface ImpactStatItem {
  id: string;
  value: string;
  label: LocalizedText;
  sublabel: LocalizedText;
}

export interface GlobalRegionItem {
  id: string;
  country: LocalizedText;
  timezone: string;
  cities: LocalizedText;
  clientsCount: string;
}

export interface ConsultationStepItem {
  step: string;
  sanskrit: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ClientReviewItem {
  id: string;
  name: string;
  city: LocalizedText;
  countryCode: string;
  rating: number;
  serviceId: string;
  serviceLabel: LocalizedText;
  dateLabel: LocalizedText;
  avatar?: string;
  quote: LocalizedText;
}

export interface TimelineMilestone {
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
}

export interface CredentialItem {
  id: string;
  year: string;
  title: LocalizedText;
  institution: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export type ServiceCategory =
  | 'all'
  | 'love'
  | 'career'
  | 'peace';

export interface ServiceShowcaseMeta {
  category: Exclude<ServiceCategory, 'all'>;
  rating: string;
  reviewsCount: string;
  badge?: LocalizedText;
  format: LocalizedText;
  whoFor: LocalizedText;
  deliverable: LocalizedText;
}

export const SERVICE_CATEGORIES: readonly { id: ServiceCategory; label: LocalizedText }[] = [
  { id: 'all', label: { en: 'All Readings (9)', hi: 'सभी सेवाएँ (९)' } },
  { id: 'love', label: { en: 'Love & Heart (3)', hi: 'प्रेम व हृदय (३)' } },
  { id: 'career', label: { en: 'Career & Abroad (3)', hi: 'करियर व विदेश (३)' } },
  { id: 'peace', label: { en: 'Tarot, Home & Peace (3)', hi: 'टैरो, घर व शांति (३)' } },
] as const;

export const DEMO_SERVICE_META: Record<string, ServiceShowcaseMeta> = {
  'love-marriage': {
    category: 'love',
    rating: '4.9',
    reviewsCount: '420+',
    badge: { en: 'Most Requested', hi: 'सबसे लोकप्रिय' },
    format: { en: 'Video / Phone · EN & HI', hi: 'वीडियो / फ़ोन · अंग्रेज़ी व हिन्दी' },
    whoFor: {
      en: 'Ideal if you are navigating love marriage approval, delays, or wanting clarity on a partner.',
      hi: 'प्रेम विवाह सहमति, विवाह में देरी या साथी की समझ को लेकर स्पष्टता चाहने वालों के लिए।',
    },
    deliverable: {
      en: 'Live session + WhatsApp summary of dates & gentle remedies',
      hi: 'लाइव सत्र + शुभ तिथियाँ व सरल उपायों का WhatsApp सारांश',
    },
  },
  'kundli-vishleshan': {
    category: 'career',
    rating: '4.9',
    reviewsCount: '610+',
    badge: { en: 'Complete Life Chart', hi: 'संपूर्ण जीवन विश्लेषण' },
    format: { en: 'Zoom / WhatsApp Video · EN & HI', hi: 'वीडियो कॉल · अंग्रेज़ी व हिन्दी' },
    whoFor: {
      en: 'Best for women planning career switches, financial growth, and major 5-year life decisions.',
      hi: 'करियर बदलाव, आर्थिक आत्मनिर्भरता और आगामी ५ वर्षों की योजना हेतु सर्वोत्तम।',
    },
    deliverable: {
      en: '45–60 min deep reading + Lagna/D9 chart notes & remedies PDF',
      hi: '४५–६० मिनट विश्लेषण + लग्न/नवांश चार्ट व उपाय PDF',
    },
  },
  'tarot-numerology': {
    category: 'peace',
    rating: '4.8',
    reviewsCount: '380+',
    format: { en: 'Live Spread · Call / WhatsApp', hi: 'लाइव टैरो · कॉल / WhatsApp' },
    whoFor: {
      en: 'Perfect when birth time is unknown or you need quick, honest answers on 3 urgent questions.',
      hi: 'जब जन्म समय ज्ञात न हो या ३ तात्कालिक प्रश्नों का स्पष्ट उत्तर चाहिए।',
    },
    deliverable: {
      en: 'Card spread photo + Lo Shu Grid numbers & lucky date guide',
      hi: 'कार्ड फोटो + लो शू ग्रिड व शुभ अंक मार्गदर्शन',
    },
  },
  'vivah-milan': {
    category: 'love',
    rating: '4.9',
    reviewsCount: '530+',
    badge: { en: 'Zero-Fear Milan', hi: 'भय-मुक्त गुण मिलान' },
    format: { en: 'Ashtakoota PDF + Live Call', hi: 'अष्टकूट PDF + लाइव कॉल' },
    whoFor: {
      en: 'Designed for women & families seeking honest 36-Guna compatibility beyond scary Manglik labels.',
      hi: 'बिना किसी भय के वास्तविक गुण, नवांश व वैवाहिक सुख की जांच हेतु।',
    },
    deliverable: {
      en: 'Detailed compatibility PDF + auspicious Muhurta window options',
      hi: 'विस्तृत मिलान रिपोर्ट PDF + शुभ विवाह मुहूर्त विकल्प',
    },
  },
  'nazar-shop-raksha': {
    category: 'peace',
    rating: '4.9',
    reviewsCount: '290+',
    format: { en: 'Floor Plan / Photos + Guidance', hi: 'नक्शा / फ़ोटो समीक्षा व उपाय' },
    whoFor: {
      en: 'For homes, bedrooms, studios, and workplaces feeling heavy energy or restlessness.',
      hi: 'घर, शयनकक्ष, स्टूडियो व कार्यस्थल में भारीपन या अशांति अनुभव करने वाली महिलाओं हेतु।',
    },
    deliverable: {
      en: 'No-demolition Vastu layout tips & calming home energy guide',
      hi: 'बिना तोड़-फोड़ वास्तु सुझाव एवं शांत गृह ऊर्जा मार्गदर्शन',
    },
  },
  'career-varshphal': {
    category: 'career',
    rating: '4.9',
    reviewsCount: '310+',
    badge: { en: '12-Month Roadmap', hi: 'वार्षिक मार्गदर्शिका' },
    format: { en: 'Written PDF + 35 min Call', hi: 'लिखित PDF + ३५ मिनट कॉल' },
    whoFor: {
      en: 'Ideal for students, working women, and founders mapping the next 12 months with confidence.',
      hi: 'आगामी १२ महीनों के करियर, पढ़ाई, निवेश व अवसरों की योजना हेतु।',
    },
    deliverable: {
      en: 'Month-by-month energy calendar + career & finance timing PDF',
      hi: 'मासिक शुभ समय कैलेंडर + करियर व धन योग रिपोर्ट PDF',
    },
  },
  'breakup-healing': {
    category: 'love',
    rating: '4.9',
    reviewsCount: '470+',
    badge: { en: 'Popular With Girls', hi: 'युवतियों की पहली पसंद' },
    format: { en: 'Private Call / Voice Note · EN & HI', hi: 'गोपनीय कॉल / वॉइस नोट' },
    whoFor: {
      en: 'For girls feeling stuck after a breakup, silence, or being blocked—honest clarity without false hopes.',
      hi: 'ब्रेकअप, ब्लॉक होने या अचानक दूरी के बाद सच्ची स्पष्टता व मानसिक शांति चाहने वाली युवतियों हेतु।',
    },
    deliverable: {
      en: 'Venus–Moon timing notes + 3-card closure & healing summary',
      hi: 'शुक्र-चंद्र समय विश्लेषण + ३-कार्ड मानसिक शांति सारांश',
    },
  },
  'abroad-visa-career': {
    category: 'career',
    rating: '4.9',
    reviewsCount: '340+',
    badge: { en: 'India & NRI Favorite', hi: 'भारत व विदेश विशेष' },
    format: { en: 'Zoom / WhatsApp Video · All Timezones', hi: 'वीडियो कॉल · सभी समय क्षेत्र' },
    whoFor: {
      en: 'Built for young women eyeing UK, Canada, USA, Dubai, or Australia for study, career, or PR moves.',
      hi: 'यूके, कनाडा, अमेरिका, दुबई या ऑस्ट्रेलिया पढ़ाई, नौकरी व पीआर की तैयारी कर रहीं लड़कियों हेतु।',
    },
    deliverable: {
      en: 'Foreign yoga report + green application windows & confidence plan',
      hi: 'विदेश योग रिपोर्ट + शुभ आवेदन माह व आत्मविश्वास रोडमैप',
    },
  },
  'married-life-inlaws': {
    category: 'peace',
    rating: '4.9',
    reviewsCount: '395+',
    badge: { en: '100% Confidential', hi: '१००% गोपनीय' },
    format: { en: 'Private Audio / Video · EN & HI', hi: 'गोपनीय ऑडियो / वीडियो कॉल' },
    whoFor: {
      en: 'Safe guidance for married women dealing with emotional distance, trust doubts, or in-laws friction.',
      hi: 'पति से भावनात्मक दूरी, अविश्वास या ससुराल तनाव का सामना कर रहीं विवाहित महिलाओं हेतु।',
    },
    deliverable: {
      en: 'Calm communication timing + gentle home & relationship remedies',
      hi: 'सही संवाद समय + सरल पारिवारिक व गृह सुख उपाय',
    },
  },
};

export const IMPACT_STATS: readonly ImpactStatItem[] = [
  {
    id: 'privacy',
    value: '100%',
    label: { en: 'Private & Women-Only', hi: 'पूर्णतः गोपनीय मंच' },
    sublabel: { en: 'Direct with Bulbul Joshi', hi: 'सीधे बुलबुल जोशी से संवाद' },
  },
  {
    id: 'charts',
    value: '4,800+',
    label: { en: 'Women Guided', hi: 'महिलाओं का मार्गदर्शन' },
    sublabel: { en: 'Love, Marriage & Career', hi: 'प्रेम, विवाह व करियर' },
  },
  {
    id: 'countries',
    value: String(TOTAL_GLOBAL_COUNTRIES),
    label: { en: 'Countries Served', hi: 'देशों में सेवा' },
    sublabel: { en: 'India, UK, USA, UAE & more', hi: 'भारत व विश्व भर में' },
  },
  {
    id: 'cities',
    value: String(TOTAL_GLOBAL_CITIES),
    label: { en: 'Cities Connected', hi: 'प्रमुख शहर' },
    sublabel: { en: 'Online in your time zone', hi: 'आपके समय अनुसार ऑनलाइन' },
  },
] as const;

export const GLOBAL_REGIONS: readonly GlobalRegionItem[] = [
  {
    id: 'india',
    country: { en: 'India', hi: 'भारत' },
    timezone: 'IST (UTC +5:30)',
    cities: { en: 'Haridwar, Delhi NCR, Mumbai, Jaipur, Bengaluru, Pune', hi: 'हरिद्वार, दिल्ली, मुंबई, जयपुर, बेंगलुरु, पुणे' },
    clientsCount: '27 Cities',
  },
  {
    id: 'uk',
    country: { en: 'United Kingdom & Europe', hi: 'यूके व यूरोप' },
    timezone: 'GMT / CET',
    cities: { en: 'London, Birmingham, Manchester, Dublin, Frankfurt, Paris', hi: 'लंदन, बर्मिंघम, डबलिन, फ्रैंकफर्ट, पेरिस' },
    clientsCount: 'UK & EU',
  },
  {
    id: 'uae',
    country: { en: 'UAE & Middle East', hi: 'यूएई व खाड़ी देश' },
    timezone: 'GST / AST',
    cities: { en: 'Dubai, Abu Dhabi, Doha, Muscat, Riyadh, Manama', hi: 'दुबई, अबू धाबी, दोहा, मस्कट, रियाद' },
    clientsCount: 'Gulf Region',
  },
  {
    id: 'na',
    country: { en: 'USA & Canada', hi: 'अमेरिका व कनाडा' },
    timezone: 'EST / PST',
    cities: { en: 'New York, Bay Area, Seattle, Austin, Toronto, Vancouver', hi: 'न्यूयॉर्क, सिएटल, ऑस्टिन, टोरंटो, वैंकूवर' },
    clientsCount: '28 Cities',
  },
  {
    id: 'apac',
    country: { en: 'Australia, NZ & Asia', hi: 'ऑस्ट्रेलिया व एशिया' },
    timezone: 'AEST / SGT',
    cities: { en: 'Sydney, Melbourne, Auckland, Singapore, Tokyo, Bangkok', hi: 'सिडनी, मेलबर्न, ऑकलैंड, सिंगापुर, टोक्यो' },
    clientsCount: 'Asia-Pacific',
  },
] as const;

export const CONSULTATION_STEPS: readonly ConsultationStepItem[] = [
  {
    step: '01',
    sanskrit: 'विवरण साझा',
    title: { en: 'Share Birth Details', hi: 'जन्म विवरण साझा करें' },
    description: {
      en: 'Send your date, time, and place of birth (or photos/questions for Tarot & Vastu) via Booking or WhatsApp.',
      hi: 'बुकिंग फ़ॉर्म या WhatsApp द्वारा अपनी जन्म तिथि, समय, स्थान या टैरो/वास्तु प्रश्न भेजें।',
    },
  },
  {
    step: '02',
    sanskrit: 'सूक्ष्म गणना',
    title: { en: 'Manual Chart Study', hi: 'व्यक्तिगत कुंडली अध्ययन' },
    description: {
      en: 'Bulbul Joshi studies your Lagna, Moon, D9 Navamsha, Dasha timeline, and planetary transits carefully before the call.',
      hi: 'कॉल से पहले बुलबुल जोशी जी आपके लग्न, चंद्र, नवांश, दशा और वर्तमान गोचर का गहन अध्ययन करती हैं।',
    },
  },
  {
    step: '03',
    sanskrit: 'सीधा संवाद',
    title: { en: 'Private Live Session', hi: 'गोपनीय लाइव परामर्श' },
    description: {
      en: 'Connect over Video Call, Phone, or WhatsApp in English or Hindi—calm, honest answers with zero fear tactics.',
      hi: 'अंग्रेज़ी या हिन्दी में वीडियो कॉल, फ़ोन या WhatsApp द्वारा शांत व स्पष्ट मार्गदर्शन प्राप्त करें।',
    },
  },
  {
    step: '04',
    sanskrit: 'सरल समाधान',
    title: { en: 'Roadmap & Remedies', hi: 'मार्गदर्शन व सरल उपाय' },
    description: {
      en: 'Leave with clear dates, practical next steps, gentle mantras, and a written WhatsApp/PDF summary to revisit.',
      hi: 'शुभ तिथियाँ, व्यावहारिक निर्णय दिशा, सौम्य मंत्र और लिखित WhatsApp/PDF सारांश साथ पाएँ।',
    },
  },
] as const;

export const CLIENT_REVIEWS: readonly ClientReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Priya Malhotra',
    city: { en: 'Southall, London (UK)', hi: 'साउथॉल, लंदन (UK)' },
    countryCode: 'GB',
    rating: 5,
    serviceId: 'love-marriage',
    serviceLabel: { en: 'Love Marriage Reading', hi: 'प्रेम विवाह परामर्श' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    avatar: '/src/assets/images/client_avatar_ananya_1797591110627.webp',
    quote: {
      en: 'I booked from Southall during a confusing phase of my relationship. Bulbul Joshi explained our Venus-Jupiter timing so calmly—zero fear, just honest clarity. Both our families finally spoke peacefully.',
      hi: 'मैंने लंदन के साउथॉल से अपने रिश्ते के उलझे समय में परामर्श लिया। बुलबुल जोशी जी ने बिना किसी डर के शुभ समय समझाया और दोनों परिवार शांत भाव से मान गए।',
    },
  },
  {
    id: 'rev-2',
    name: 'Neha Deshmukh',
    city: { en: 'Mumbai, India', hi: 'मुंबई, भारत' },
    countryCode: 'IN',
    rating: 5,
    serviceId: 'kundli-vishleshan',
    serviceLabel: { en: 'Janma Kundli & Career', hi: 'जन्म कुंडली व करियर' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    avatar: '/src/assets/images/client_avatar_meera_1797591114331.webp',
    quote: {
      en: 'Every timeline she shared for my job switch felt calm and grounded. Instead of pushing costly stones, she suggested simple morning habits and a short mantra. Truly refreshing guidance.',
      hi: 'नौकरी बदलाव को लेकर उनकी सलाह बेहद संतुलित व सटीक रही। महंगे रत्नों के बजाय उन्होंने सरल दिनचर्या और छोटा सा मंत्र सुझाया।',
    },
  },
  {
    id: 'rev-3',
    name: 'Aisha Kapoor',
    city: { en: 'Dubai, UAE', hi: 'दुबई, यूएई' },
    countryCode: 'AE',
    rating: 5,
    serviceId: 'nazar-shop-raksha',
    serviceLabel: { en: 'Vastu & Boutique Harmony', hi: 'वास्तु व बुटीक ऊर्जा' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    avatar: '/src/assets/images/client_avatar_priya_1797591114774.webp',
    quote: {
      en: 'My fashion boutique in Dubai felt strangely stagnant for months. After her floor-plan review, lighting shifts, and simple cleansing tips, the space feels lighter and warmer.',
      hi: 'दुबई में मेरे बुटीक में कई महीनों से रुकावट लग रही थी। उनके वास्तु सुझाव और सरल शुद्धि उपायों के बाद माहौल काफी हल्का व सकारात्मक हुआ।',
    },
  },
  {
    id: 'rev-4',
    name: 'Simranjeet Kaur',
    city: { en: 'Brampton, Canada', hi: 'ब्रैम्पटन, कनाडा' },
    countryCode: 'CA',
    rating: 5,
    serviceId: 'vivah-milan',
    serviceLabel: { en: 'Vivah Kundli Matching', hi: 'विवाह कुंडली मिलान' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    avatar: '/src/assets/images/client_avatar_kavya_1797591115237.webp',
    quote: {
      en: 'Another reading scared my parents about Manglik Dosha. Bulbul Joshi explained our Navamsha clearly in English and Punjabi-friendly warmth so our whole family in Brampton felt reassured.',
      hi: 'पहले किसी ने मांगलिक दोष से माता-पिता को डरा दिया था। बुलबुल जोशी जी ने नवांश को सरलता से समझाया जिससे ब्रैम्पटन में पूरा परिवार निश्चिंत हुआ।',
    },
  },
  {
    id: 'rev-5',
    name: 'Anjali Patel',
    city: { en: 'Edison, NJ (USA)', hi: 'एडिसन, अमेरिका (USA)' },
    countryCode: 'US',
    rating: 5,
    serviceId: 'career-varshphal',
    serviceLabel: { en: 'Yearly Roadmap', hi: 'वार्षिक मार्गदर्शिका' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Scheduling morning EST calls from Edison was effortless on WhatsApp. Her written PDF roadmap helped me approach a big career move and family talk with quiet confidence.',
      hi: 'एडिसन से सुबह के EST समय में कॉल बुक करना बहुत आसान रहा। उनकी लिखी हुई मार्गदर्शन योजना ने मुझे बड़े निर्णय शांत मन से लेने में मदद की।',
    },
  },
  {
    id: 'rev-6',
    name: 'Harpreet Gill',
    city: { en: 'Melbourne, Australia', hi: 'मेलबर्न, ऑस्ट्रेलिया' },
    countryCode: 'AU',
    rating: 5,
    serviceId: 'love-marriage',
    serviceLabel: { en: 'Love & Compatibility', hi: 'प्रेम व सामंजस्य' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Easy evening AEST slot after work, clear English explanation, and genuine respect for Indian traditions. Our Melbourne family really appreciated how thoughtful her marriage guidance was.',
      hi: 'काम के बाद शाम के सहज समय पर सरल अंग्रेज़ी व हिन्दी में संवाद हुआ। मेलबर्न में हमारे परिवार को उनका मार्गदर्शन बहुत पसंद आया।',
    },
  },
  {
    id: 'rev-7',
    name: 'Ritika Sen',
    city: { en: 'Frankfurt, Germany', hi: 'फ्रैंकफर्ट, जर्मनी' },
    countryCode: 'DE',
    rating: 5,
    serviceId: 'kundli-vishleshan',
    serviceLabel: { en: 'Career & Abroad Clarity', hi: 'करियर व विदेश मार्गदर्शन' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Living alone in Frankfurt made career stress feel twice as heavy. Talking woman-to-woman in English and Hindi during a relaxed afternoon CET call brought immense inner calm.',
      hi: 'फ्रैंकफर्ट में अकेले रहते हुए करियर तनाव काफी भारी लग रहा था। दोपहर के CET स्लॉट में महिला से महिला की शांत बातचीत ने बहुत सुकून दिया।',
    },
  },
  {
    id: 'rev-8',
    name: 'Farah Siddiqui',
    city: { en: 'Doha, Qatar', hi: 'दोहा, क़तर' },
    countryCode: 'QA',
    rating: 5,
    serviceId: 'love-marriage',
    serviceLabel: { en: 'Audio Privacy Reading', hi: 'गोपनीय ऑडियो परामर्श' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'I requested a private audio-only call from Doha with zero video. She listened patiently without judgment and gave clear, compassionate perspective on my married life.',
      hi: 'मैंने दोहा से बिना वीडियो के केवल ऑडियो कॉल का अनुरोध किया। उन्होंने बिना किसी जजमेंट के मेरी बात धैर्यपूर्वक सुनी।',
    },
  },
  {
    id: 'rev-9',
    name: 'Pooja Nair',
    city: { en: 'Muscat, Oman', hi: 'मस्कट, ओमान' },
    countryCode: 'OM',
    rating: 5,
    serviceId: 'vivah-milan',
    serviceLabel: { en: 'Family Harmony Guidance', hi: 'परिवार शांति मार्गदर्शन' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Only a short time difference from India made connecting from Muscat super easy. Her calm, non-superstitious advice helped ease tension at home gently.',
      hi: 'भारत से कम समय अंतर के कारण मस्कट से जुड़ना बेहद आसान रहा। उनके सरल व सकारात्मक सुझावों से घर में शांति बढ़ी।',
    },
  },
  {
    id: 'rev-10',
    name: 'Sonia Verma',
    city: { en: 'Kuwait City, Kuwait', hi: 'कुवैत सिटी, कुवैत' },
    countryCode: 'KW',
    rating: 5,
    serviceId: 'tarot-numerology',
    serviceLabel: { en: 'Voice-Note Tarot', hi: 'वॉइस नोट टैरो' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Because of my busy hospital shift in Kuwait City, I chose WhatsApp voice notes. Listening privately in the evening gave me the clarity I had been searching for months.',
      hi: 'कुवैत सिटी में व्यस्त ड्यूटी के कारण मैंने WhatsApp वॉइस नोट चुना। शाम को अकेले सुनकर मन को बहुत स्पष्टता मिली।',
    },
  },
  {
    id: 'rev-11',
    name: 'Divya Krishnan',
    city: { en: 'Auckland, New Zealand', hi: 'ऑकलैंड, न्यूज़ीलैंड' },
    countryCode: 'NZ',
    rating: 5,
    serviceId: 'kundli-vishleshan',
    serviceLabel: { en: 'New Chapter Reading', hi: 'नए अध्याय का मार्गदर्शन' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Connecting from Auckland felt like speaking to a wise elder sister back home. Every question about relocating and starting fresh was answered with empathy and patience.',
      hi: 'ऑकलैंड से बात करते हुए ऐसा लगा जैसे घर की किसी समझदार बड़ी बहन से बात हो रही हो। हर प्रश्न का उत्तर धैर्य से मिला।',
    },
  },
  {
    id: 'rev-12',
    name: 'Shraddha Thapa',
    city: { en: 'Kathmandu, Nepal', hi: 'काठमांडू, नेपाल' },
    countryCode: 'NP',
    rating: 5,
    serviceId: 'vivah-milan',
    serviceLabel: { en: 'Janma Kundli & Match', hi: 'कुंडली व मिलान' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Booking from Kathmandu took less than two minutes on WhatsApp. Bulbul Joshi spoke warm, respectful Hindi and checked both Lagna and Navamsha thoroughly without rushing.',
      hi: 'काठमांडू से WhatsApp पर जुड़ना बहुत सरल रहा। बुलबुल जोशी जी ने आराम से लग्न व नवांश देखकर प्रेमपूर्वक सभी बातें समझाईं।',
    },
  },
  {
    id: 'rev-13',
    name: 'Anushka Ramgoolam',
    city: { en: 'Port Louis, Mauritius', hi: 'पोर्ट लुइस, मॉरीशस' },
    countryCode: 'MU',
    rating: 5,
    serviceId: 'love-marriage',
    serviceLabel: { en: 'Marriage Timing Clarity', hi: 'विवाह समय स्पष्टता' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'I loved how deeply she respected traditional Vedic principles while keeping the conversation gentle and modern. Truly comforting guidance for women in Mauritius.',
      hi: 'उन्होंने पारंपरिक वैदिक मर्यादा का पूरा सम्मान रखते हुए आधुनिक संवेदनशीलता के साथ मार्गदर्शन दिया। मॉरीशस से बहुत सुखद अनुभव रहा।',
    },
  },
  {
    id: 'rev-14',
    name: 'Devika Sharma',
    city: { en: 'Singapore', hi: 'सिंगापुर' },
    countryCode: 'SG',
    rating: 5,
    serviceId: 'tarot-numerology',
    serviceLabel: { en: 'Tarot & Numerology', hi: 'टैरो व अंकज्योतिष' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Warm, structured, and completely confidential. Living in Singapore with a fast work routine, her concise voice-note summary helped me refocus my energy calmly.',
      hi: 'बेहद आत्मीय, व्यवस्थित और पूरी तरह गोपनीय। सिंगापुर की व्यस्त दिनचर्या में उनके संक्षिप्त वॉइस नोट ने मन शांत किया।',
    },
  },
  {
    id: 'rev-15',
    name: 'Nandini Subramanian',
    city: { en: 'Kuala Lumpur, Malaysia', hi: 'कुआलालंपुर, मलेशिया' },
    countryCode: 'MY',
    rating: 5,
    serviceId: 'kundli-vishleshan',
    serviceLabel: { en: 'Breakup Healing Reading', hi: 'ब्रेकअप शांति परामर्श' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'No dramatic predictions or scary remedies—just honest insight about my emotional timing and gentle daily habits that helped me feel steady again in Kuala Lumpur.',
      hi: 'कोई डरावना दावा नहीं—केवल सच्चा समय और सरल दैनिक आदतें, जिनसे कुआलालंपुर में मुझे फिर से आत्मविश्वास मिला।',
    },
  },
  {
    id: 'rev-16',
    name: 'Radhika Prasad',
    city: { en: 'Suva, Fiji', hi: 'सुवा, फ़िजी' },
    countryCode: 'FJ',
    rating: 5,
    serviceId: 'vivah-milan',
    serviceLabel: { en: 'Family & Vivah Reading', hi: 'परिवार व विवाह परामर्श' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Even from Fiji, reaching Bulbul Joshi Ji felt warm and personal. Her gentle Hindi explanations reassured both me and my mother about my upcoming marriage plans.',
      hi: 'फ़िजी से भी बुलबुल जोशी जी के साथ जुड़ना बहुत आत्मीय रहा। उनकी सरल हिन्दी व्याख्या से मुझे और मेरी माँ दोनों को तसल्ली मिली।',
    },
  },
  {
    id: 'rev-17',
    name: 'Kajal Naidoo',
    city: { en: 'Durban, South Africa', hi: 'डरबन, दक्षिण अफ़्रीका' },
    countryCode: 'ZA',
    rating: 5,
    serviceId: 'nazar-shop-raksha',
    serviceLabel: { en: 'Business & Home Harmony', hi: 'व्यवसाय व गृह वास्तु' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Practical, calming tips for my family business and home corner in Durban—zero pressure to buy expensive items, just thoughtful traditional balance.',
      hi: 'डरबन में मेरे पारिवारिक व्यवसाय और घर के लिए व्यावहारिक व सरल वास्तु सुझाव—महंगे सामान का कोई दबाव नहीं।',
    },
  },
  {
    id: 'rev-18',
    name: 'Meera Shah',
    city: { en: 'Nairobi, Kenya', hi: 'नैरोबी, केन्या' },
    countryCode: 'KE',
    rating: 5,
    serviceId: 'career-varshphal',
    serviceLabel: { en: 'Annual Varshphal', hi: 'वार्षिक वर्षफल' },
    dateLabel: { en: 'Sample Preview', hi: 'नमूना अनुभव' },
    quote: {
      en: 'Such a kind, trustworthy female astrologer. She spoke gracefully with me from Nairobi and made planning the next twelve months feel hopeful instead of anxious.',
      hi: 'बेहद विश्वसनीय व शांत महिला ज्योतिषी। नैरोबी से उनके साथ बातचीत ने आने वाले साल के लिए चिंता की जगह सकारात्मक उम्मीद दी।',
    },
  },
] as const;

export const FOUNDER_TIMELINE: readonly TimelineMilestone[] = [
  {
    year: '01',
    title: { en: 'Classical Jyotisha Study', hi: 'शास्त्रीय ज्योतिष अध्ययन' },
    subtitle: { en: 'Parashari & Navamsha Foundations', hi: 'पाराशरी व नवांश आधार' },
    description: {
      en: 'Rooted in Brihat Parashara Hora Shastra, Nirayana Lagna calculation, Nakshatra insight, and Vimshottari Dasha timing.',
      hi: 'बृहत्पाराशर होरा शास्त्र, निरयण लग्न गणना, नक्षत्र स्वभाव और विंशोत्तरी दशा पर आधारित अध्ययन।',
    },
  },
  {
    year: '02',
    title: { en: 'Tarot, Numerology & Vastu', hi: 'टैरो, अंकज्योतिष एवं वास्तु' },
    subtitle: { en: 'Integrated Modern Guidance', hi: 'आधुनिक समग्र मार्गदर्शन' },
    description: {
      en: 'Combines birth charts with intuitive Tarot spreads, Lo Shu Grid numerology, and practical non-demolition Vastu for modern homes.',
      hi: 'जन्म कुंडली के साथ टैरो कार्ड, लो शू ग्रिड अंकज्योतिष और बिना तोड़-फोड़ वाले सरल वास्तु उपाय।',
    },
  },
  {
    year: '03',
    title: { en: 'Global Online Women’s Sanctuary', hi: 'विश्वव्यापी ऑनलाइन महिला मंच' },
    subtitle: { en: `Serving Women Across ${TOTAL_GLOBAL_COUNTRIES} Countries`, hi: `${TOTAL_GLOBAL_COUNTRIES} देशों की महिलाओं के साथ जुड़ाव` },
    description: {
      en: 'Bilingual English & Hindi consultations supporting women and girls across India, UK, USA, UAE, Canada, Australia, and Europe.',
      hi: 'भारत के साथ-साथ ब्रिटेन, अमेरिका, दुबई, कनाडा, ऑस्ट्रेलिया व यूरोप की महिलाओं के लिए अंग्रेज़ी-हिन्दी ऑनलाइन सत्र।',
    },
  },
  {
    year: '04',
    title: { en: '4,800+ Women Guided Privately', hi: '४,८००+ महिलाओं का व्यक्तिगत मार्गदर्शन' },
    subtitle: { en: 'Calm, Fear-Free Guidance', hi: 'शांत व भय-मुक्त परामर्श' },
    description: {
      en: 'Trusted by 4,800+ women and girls for love marriage clarity, breakup healing, Kundli matching, career timing, and gentle daily remedies.',
      hi: '४,८००+ महिलाओं व युवतियों द्वारा प्रेम विवाह, ब्रेकअप शांति, कुंडली मिलान, करियर समय व सरल दैनिक उपायों हेतु विश्वसनीय।',
    },
  },
] as const;

// Unverified/demo credentials removed. Add only verified qualifications, awards, or institutions here.
export const FOUNDER_CREDENTIALS: readonly CredentialItem[] = [] as const;

export const SERVICE_FAQS: readonly FaqItem[] = [
  {
    id: 'faq-women-only',
    question: {
      en: 'Is this astrology service exclusively for women and girls?',
      hi: 'क्या यह ज्योतिष परामर्श केवल महिलाओं और युवतियों के लिए है?',
    },
    answer: {
      en: 'Yes! This sanctuary is dedicated exclusively to women and young girls. Every chart, question, and WhatsApp message is read personally by Astro Bulbul Joshi—so you can speak freely about love, marriage, family, or career in complete comfort.',
      hi: 'जी हाँ! यह मंच विशेष रूप से महिलाओं और लड़कियों के लिए बनाया गया है। आपकी प्रत्येक बात और कुंडली स्वयं एस्ट्रो बुलबुल जोशी देखती हैं—ताकि आप बिना किसी झिझक के खुलकर मार्गदर्शन ले सकें।',
    },
  },
  {
    id: 'faq-intl',
    question: {
      en: 'Can I book a reading from outside India (UK, USA, UAE, Canada, Australia)?',
      hi: 'क्या मैं भारत के बाहर (लंदन, दुबई, अमेरिका, कनाडा) से परामर्श बुक कर सकती/सकता हूँ?',
    },
    answer: {
      en: 'Yes! Women join from 28 countries worldwide. You can consult in English or Hindi, coordinate slots smoothly across IST, GMT, EST, PST, GST, and AEST via WhatsApp, and consultation details are shared privately during your call.',
      hi: 'जी हाँ! विश्व के २८ देशों से महिलाएँ जुड़ती हैं। आप अंग्रेज़ी या हिन्दी में परामर्श चुन सकती हैं और WhatsApp पर अपने देश के समय अनुसार स्लॉट तय कर सकती हैं—सभी विवरण कॉल पर निजी रूप से तय होते हैं।',
    },
  },
  {
    id: 'faq-birthtime',
    question: {
      en: 'What if I do not know my exact birth time?',
      hi: 'यदि मुझे अपना सही जन्म समय पता न हो तो क्या करूँ?',
    },
    answer: {
      en: 'No problem at all. You can choose our Tarot & Numerology session (which works with your birth date and name alone) or share an approximate window for Chandra-based guidance.',
      hi: 'कोई चिंता नहीं। आप टैरो व अंकज्योतिष परामर्श चुन सकती हैं (जो केवल जन्म तिथि और नाम से होता है), अथवा अनुमानित समय बताकर चंद्र कुंडली मार्गदर्शन ले सकती हैं।',
    },
  },
  {
    id: 'faq-privacy',
    question: {
      en: 'Is my relationship or personal information kept completely private?',
      hi: 'क्या मेरे प्रेम संबंध या व्यक्तिगत विवरण पूरी तरह गोपनीय रहते हैं?',
    },
    answer: {
      en: 'Always. Every consultation is 1-on-1, confidential, and judgment-free. Your birth chart, partner details, and conversation are never shared with anyone.',
      hi: 'बिल्कुल। प्रत्येक परामर्श पूरी तरह व्यक्तिगत, गोपनीय और सुरक्षित होता है। आपकी कुंडली या निजी जानकारी किसी के साथ साझा नहीं की जाती।',
    },
  },
  {
    id: 'faq-language',
    question: {
      en: 'Are consultations conducted in English or Hindi?',
      hi: 'परामर्श अंग्रेज़ी में होता है या हिन्दी में?',
    },
    answer: {
      en: 'The website defaults to English for global visitors, and you can switch to Hindi anytime with the top toggle. Live sessions are comfortably held in English, Hindi, or Hinglish—whichever feels natural to you.',
      hi: 'वेबसाइट डिफ़ॉल्ट रूप से अंग्रेज़ी में खुलती है ताकि देश-विदेश के सभी लोग आसानी से पढ़ सकें, और आप ऊपर दिए बटन से कभी भी हिन्दी चुन सकती हैं। कॉल पर आप अपनी सुविधा की भाषा चुनें।',
    },
  },
  {
    id: 'faq-remedies',
    question: {
      en: 'Do you recommend expensive rituals or scary gemstone remedies?',
      hi: 'क्या आप महंगे अनुष्ठान या डरावने उपाय बताती हैं?',
    },
    answer: {
      en: 'Never. Bulbul Joshi believes in calm, empowering astrology. Remedies focus on gentle daily habits, mantras, colors, practical communication timing, charity, and simple home Vastu balance.',
      hi: 'कभी नहीं। बुलबुल जोशी जी सकारात्मक और भय-मुक्त ज्योतिष में विश्वास रखती हैं। उपाय सरल मंत्र, शुभ रंग, सही समय और घर के सरल वास्तु संतुलन पर आधारित होते हैं।',
    },
  },
] as const;
