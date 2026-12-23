import type { LocalizedText } from '@/src/types/i18n';

export type MainServiceCategoryId =
  | 'love-relationship'
  | 'marriage-astrology'
  | 'husband-married-life'
  | 'career-finance'
  | 'family-children'
  | 'personal-spiritual'
  | 'special-readings';

export interface SubServiceItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  chartFocus: LocalizedText;
  photo: string;
  bookingServiceId: string;
}

export interface MainServiceCategory {
  id: MainServiceCategoryId;
  title: LocalizedText;
  shortTab: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  photo: string;
  photoAlt: LocalizedText;
  idealFor: LocalizedText;
  bookingServiceId: string;
  services: readonly SubServiceItem[];
}

const IMG = {
  loveCouple: '/src/assets/images/love_marriage_emotional_1797834508760.webp',
  breakupWindow: '/src/assets/images/breakup_healing_emotional_1797834507977.webp',
  emotionalTalk: '/src/assets/images/sub_emotional_distance_trust_1797851344974.webp',
  longDistance: '/src/assets/images/sub_long_distance_love_1797851343783.webp',
  vivahHands: '/src/assets/images/vivah_milan_emotional_1797834508556.webp',
  marriageHope: '/src/assets/images/sub_marriage_delay_hope_1797851345521.webp',
  secondChance: '/src/assets/images/sub_second_marriage_peace_1797851366350.webp',
  marriedHarmony: '/src/assets/images/married_life_harmony_1797834507383.webp',
  inlawsTea: '/src/assets/images/sub_inlaws_family_1797851345318.webp',
  coachTalk: '/src/assets/images/sub_emotional_distance_trust_1797851344974.webp',
  careerWoman: '/src/assets/images/career_varshphal_woman_1797834508147.webp',
  abroadWoman: '/src/assets/images/abroad_career_woman_1797834509747.webp',
  businessDesk: '/src/assets/images/sub_business_finance_1797851344572.webp',
  promotionOffice: '/src/assets/images/sub_promotion_success_1797851364541.webp',
  motherDaughter: '/src/assets/images/family_children_harmony_1797848993059.webp',
  childBooks: '/src/assets/images/sub_child_education_books_1797851365856.webp',
  vastuHome: '/src/assets/images/astrology_vastu_harmony_1797829810535.webp',
  spiritualJournal: '/src/assets/images/personal_spiritual_growth_1797848992144.webp',
  numerologyFlat: '/src/assets/images/sub_numerology_stones_1797851344891.webp',
  tarotCards: '/src/assets/images/astrology_tarot_numerology_1797829811116.webp',
  kundliChart: '/src/assets/images/astrology_kundli_reading_1797829809676.webp',
  astrologerDesk: '/src/assets/images/astrology_kundli_reading_1797829809676.webp',
  bannerNavagraha: '/src/assets/images/banner_navagraha_wheel_1797595529738.webp',
  bannerMandala: '/src/assets/images/banner_cosmic_mandala_1797595530624.webp',
  bannerRashis: '/src/assets/images/banner_zodiac_rashis_1797595529510.webp',
  bannerPanchang: '/src/assets/images/banner_panchang_muhurta_1797595531095.webp',
  bannerVedic: '/src/assets/images/banner_vedic_astrologer_1797595530713.webp',
} as const;

export const MAIN_SERVICE_CATEGORIES: readonly MainServiceCategory[] = [
  {
    id: 'love-relationship',
    title: { en: 'Love & Relationship', hi: 'प्रेम और रिश्ते' },
    shortTab: { en: 'Love & Relationship', hi: 'प्रेम व रिश्ते' },
    tagline: {
      en: 'Calm clarity for your heart, without judgment or false promises',
      hi: 'दिल की हर उलझन के लिए शांत, सच्चा और गोपनीय मार्गदर्शन',
    },
    description: {
      en: 'Private woman-to-woman guidance for heartbreak, trust worries, timing questions, and emotional compatibility—handled with empathy and respect.',
      hi: 'ब्रेकअप, विश्वास की चिंता, रिश्ते के समय और भावनात्मक तालमेल पर महिला से महिला का संवेदनशील व सुरक्षित परामर्श।',
    },
    photo: IMG.breakupWindow,
    photoAlt: {
      en: 'Thoughtful Indian woman by a sunlit window representing calm love and relationship astrology guidance',
      hi: 'खिड़की के पास शांत मन से बैठी भारतीय महिला जो प्रेम व रिश्ते के परामर्श को दर्शाती है',
    },
    idealFor: {
      en: 'Women & girls navigating love, separation, or emotional confusion',
      hi: 'प्रेम, दूरी या भावनात्मक उलझन से गुज़र रहीं महिलाओं व युवतियों हेतु',
    },
    bookingServiceId: 'love-marriage',
    services: [
      {
        id: 'love-problems',
        title: { en: 'Love Problems', hi: 'प्रेम संबंधी समस्याएँ' },
        summary: {
          en: 'Understand repeating misunderstandings, family pressure, or emotional blocks gently through Venus and Moon dashas.',
          hi: 'शुक्र व चंद्र की दशा से आपसी गलतफ़हमियाँ, पारिवारिक दबाव और भावनात्मक अवरोधों को शांत मन से समझें।',
        },
        chartFocus: { en: '5th house · Venus & Moon', hi: 'पंचम भाव · शुक्र व चंद्र' },
        photo: IMG.emotionalTalk,
        bookingServiceId: 'love-marriage',
      },
      {
        id: 'breakup-separation',
        title: { en: 'Breakup & Separation', hi: 'ब्रेकअप और अलगाव' },
        summary: {
          en: 'Compassionate perspective on why this separation feels heavy right now and how to find steady inner closure.',
          hi: 'यह अलगाव इस समय इतना भारी क्यों लग रहा है, इसकी शांत समझ और आत्मसम्मान के साथ संभलने की दिशा।',
        },
        chartFocus: { en: 'Moon–Ketu · Emotional cycle', hi: 'चंद्र-केतु · भावनात्मक चक्र' },
        photo: IMG.breakupWindow,
        bookingServiceId: 'breakup-healing',
      },
      {
        id: 'ex-partner-reading',
        title: { en: 'Ex-Partner Reading', hi: 'पुराने साथी से जुड़ा परामर्श' },
        summary: {
          en: 'Honest chart reflection on whether renewed dialogue looks supportive or whether moving forward protects your peace.',
          hi: 'सच्चा ज्योतिष दृष्टिकोण कि क्या दोबारा संवाद के योग अनुकूल हैं या आगे बढ़ना आपके सुकून के लिए बेहतर है।',
        },
        chartFocus: { en: '7th lord · Mercury & timing', hi: 'सप्तमेश · बुध व समय' },
        photo: IMG.coachTalk,
        bookingServiceId: 'breakup-healing',
      },
      {
        id: 'one-sided-love',
        title: { en: 'One-Sided Love', hi: 'एकतरफ़ा प्रेम' },
        summary: {
          en: 'Replace quiet anxious waiting with gentle clarity about emotional reciprocity and protecting your self-worth.',
          hi: 'मौन प्रतीक्षा और बेचैनी के स्थान पर आपसी भावनाओं व अपने आत्मसम्मान की स्पष्ट समझ प्राप्त करें।',
        },
        chartFocus: { en: '5th–11th axis · Venus', hi: 'पंचम-एकादश भाव · शुक्र' },
        photo: IMG.marriageHope,
        bookingServiceId: 'breakup-healing',
      },
      {
        id: 'cheating-trust-issues',
        title: { en: 'Cheating & Trust Issues', hi: 'विश्वासघात व भरोसे की चिंता' },
        summary: {
          en: 'Calm, balanced insight into Rahu–Saturn misunderstandings and honest relationship boundaries—never fear-driven claims.',
          hi: 'राहु-शनि के कारण उपजने वाली शंका व भरोसे की कमी पर बिना किसी डर के संतुलित और विवेकपूर्ण मार्गदर्शन।',
        },
        chartFocus: { en: '7th & 12th house · Rahu', hi: 'सप्तम व द्वादश भाव · राहु' },
        photo: IMG.marriedHarmony,
        bookingServiceId: 'love-marriage',
      },
      {
        id: 'relationship-compatibility',
        title: { en: 'Relationship Compatibility', hi: 'रिश्ते का आपसी तालमेल' },
        summary: {
          en: 'Compare emotional rhythms, love languages, conflict styles, and long-term support between both birth charts.',
          hi: 'दोनों की जन्म कुंडलियों के आधार पर भावनात्मक तालमेल, संवाद शैली और दीर्घकालिक साथ की समझ।',
        },
        chartFocus: { en: 'Moon, Venus & Navamsha', hi: 'चंद्र, शुक्र व नवांश' },
        photo: IMG.loveCouple,
        bookingServiceId: 'vivah-milan',
      },
      {
        id: 'soulmate-reading',
        title: { en: 'Soulmate Reading', hi: 'सोलमेट / सच्चा साथी परामर्श' },
        summary: {
          en: 'Explore supportive partner traits, meeting windows, and the emotional readiness that invites a lasting bond.',
          hi: 'संभावित जीवनसाथी के स्वभाव, मुलाक़ात के अनुकूल समय और सच्चे संबंध की भावनात्मक तैयारी को जानें।',
        },
        chartFocus: { en: 'Darakaraka · D9 chart', hi: 'दारकारक · नवांश कुंडली' },
        photo: IMG.secondChance,
        bookingServiceId: 'love-marriage',
      },
      {
        id: 'twin-flame-reading',
        title: { en: 'Twin Flame Reading', hi: 'गहन आत्मीय संबंध परामर्श' },
        summary: {
          en: 'Reflect calmly on intense push-pull connections, karmic lessons, and how to stay emotionally grounded.',
          hi: 'गहन आकर्षण और दूरी वाले रिश्तों के भावनात्मक पाठ व मानसिक संतुलन को शांत दृष्टिकोण से समझें।',
        },
        chartFocus: { en: 'Nakshatra · Rahu–Ketu', hi: 'नक्षत्र · राहु-केतु' },
        photo: IMG.tarotCards,
        bookingServiceId: 'tarot-numerology',
      },
      {
        id: 'long-distance-relationship',
        title: { en: 'Long Distance Relationship', hi: 'लॉन्ग-डिस्टेंस रिलेशनशिप' },
        summary: {
          en: 'Support for couples living across cities or countries—clarity on commitment timing, patience, and reunion windows.',
          hi: 'अलग शहरों या देशों में रह रहे जोड़ों के लिए विश्वास, धैर्य और एक साथ आने के अनुकूल समय की समझ।',
        },
        chartFocus: { en: '9th & 12th house · Jupiter', hi: 'नवम व द्वादश भाव · गुरु' },
        photo: IMG.longDistance,
        bookingServiceId: 'abroad-visa-career',
      },
    ],
  },
  {
    id: 'marriage-astrology',
    title: { en: 'Marriage Astrology', hi: 'विवाह ज्योतिष' },
    shortTab: { en: 'Marriage Astrology', hi: 'विवाह ज्योतिष' },
    tagline: {
      en: 'Honest timelines and calm Kundli clarity for life’s biggest step',
      hi: 'जीवन के सबसे महत्वपूर्ण निर्णय के लिए स्पष्ट समय व संतुलित मिलान',
    },
    description: {
      en: 'Thoughtful Navamsha, Dasha, and compatibility readings—removing unnecessary Manglik fear and supporting peaceful family decisions.',
      hi: 'गहन नवांश, दशा व गुण मिलान अध्ययन—अनावश्यक मांगलिक डर हटाकर परिवार के शांत व सुखद निर्णय में सहायक।',
    },
    photo: IMG.vivahHands,
    photoAlt: {
      en: 'Indian bride henna hands holding fresh jasmine and rose petals representing wedding astrology',
      hi: 'मेहंदी लगे हाथों में मोगरे व गुलाब की पंखुड़ियाँ जो विवाह ज्योतिष को दर्शाती हैं',
    },
    idealFor: {
      en: 'Brides-to-be, singles & families planning marriage',
      hi: 'विवाह की योजना बना रहीं युवतियों व परिवारों हेतु',
    },
    bookingServiceId: 'vivah-milan',
    services: [
      {
        id: 'marriage-prediction',
        title: { en: 'Marriage Prediction', hi: 'विवाह योग व समय' },
        summary: {
          en: 'Identify supportive dasha and Jupiter transit windows when commitment and wedding conversations progress smoothly.',
          hi: 'दशा और गुरु गोचर के अनुसार विवाह और सगाई की चर्चा के सबसे अनुकूल समय की जानकारी।',
        },
        chartFocus: { en: '7th house · Jupiter & Venus', hi: 'सप्तम भाव · गुरु व शुक्र' },
        photo: IMG.vivahHands,
        bookingServiceId: 'vivah-milan',
      },
      {
        id: 'marriage-delay',
        title: { en: 'Marriage Delay', hi: 'विवाह में देरी' },
        summary: {
          en: 'Understand Saturn or planetary timing behind delays without panic, paired with simple calming mindset remedies.',
          hi: 'बिना किसी डर के शनि या ग्रहों के कारण हो रही देरी को समझें और सरल, सकारात्मक उपाय जानें।',
        },
        chartFocus: { en: 'Saturn transit · Dasha', hi: 'शनि गोचर · दशा' },
        photo: IMG.marriageHope,
        bookingServiceId: 'vivah-milan',
      },
      {
        id: 'love-marriage',
        title: { en: 'Love Marriage', hi: 'प्रेम विवाह' },
        summary: {
          en: 'Evaluate 5th–7th–9th house yogas and discover the most harmonious season to introduce your partner to family.',
          hi: 'पंचम, सप्तम व नवम भाव के योग देखकर जानें कि परिवार में बात रखने का सबसे सही समय कौन-सा है।',
        },
        chartFocus: { en: '5th–7th–9th harmony', hi: 'पंचम-सप्तम-नवम योग' },
        photo: IMG.loveCouple,
        bookingServiceId: 'love-marriage',
      },
      {
        id: 'arranged-marriage',
        title: { en: 'Arranged Marriage', hi: 'अरेंज मैरिज मार्गदर्शन' },
        summary: {
          en: 'Compare shortlisted proposals calmly beyond surface biodata—focusing on kindness, stability, and shared values.',
          hi: 'प्राप्त रिश्तों की शांत तुलना जिससे केवल बाहरी विवरण ही नहीं, बल्कि स्वभाव व आपसी सम्मान भी समझा जा सके।',
        },
        chartFocus: { en: 'Lagna · Moon & D9 strength', hi: 'लग्न · चंद्र व नवांश बल' },
        photo: IMG.inlawsTea,
        bookingServiceId: 'vivah-milan',
      },
      {
        id: 'future-life-partner',
        title: { en: 'Future Life Partner', hi: 'भावी जीवनसाथी के गुण' },
        summary: {
          en: 'Insight into personality qualities, emotional temperament, and likely life background reflected in your chart.',
          hi: 'कुंडली के आधार पर भावी जीवनसाथी के स्वभाव, भावनात्मक संतुलन और जीवन दृष्टिकोण की झलक।',
        },
        chartFocus: { en: '7th lord · Upapada Lagna', hi: 'सप्तमेश · उपपद लग्न' },
        photo: IMG.coachTalk,
        bookingServiceId: 'vivah-milan',
      },
      {
        id: 'kundli-matching',
        title: { en: 'Kundli Matching', hi: 'कुंडली मिलान (गुण मिलान)' },
        summary: {
          en: 'Detailed 36-Guna plus Navamsha balance review so a single label like Manglik never unfairly breaks a good match.',
          hi: '३६ गुणों के साथ नवांश कुंडली की गहराई से जाँच ताकि अधूरे डर के कारण कोई अच्छा रिश्ता न टूटे।',
        },
        chartFocus: { en: 'Ashtakoota · D9 Navamsha', hi: 'अष्टकूट · नवांश' },
        photo: IMG.kundliChart,
        bookingServiceId: 'vivah-milan',
      },
      {
        id: 'second-marriage',
        title: { en: 'Second Marriage', hi: 'द्वितीय विवाह मार्गदर्शन' },
        summary: {
          en: 'Respectful, judgment-free reading of fresh beginnings, emotional readiness, and supportive partnership timing.',
          hi: 'बिना किसी संकोच या जजमेंट के नए जीवन अध्याय, भावनात्मक तैयारी और अनुकूल विवाह समय का परामर्श।',
        },
        chartFocus: { en: '2nd & 9th house · Jupiter', hi: 'द्वितीय व नवम भाव · गुरु' },
        photo: IMG.secondChance,
        bookingServiceId: 'vivah-milan',
      },
      {
        id: 'marriage-compatibility',
        title: { en: 'Marriage Compatibility', hi: 'वैवाहिक अनुकूलता' },
        summary: {
          en: 'Understand how both partners handle finances, family duties, emotional comfort, and long-term growth together.',
          hi: 'आर्थिक समझ, पारिवारिक ज़िम्मेदारी और लंबे समय तक सुखद साथ निभाने की क्षमता का संतुलित अध्ययन।',
        },
        chartFocus: { en: 'Moon, Mars & Venus check', hi: 'चंद्र, मंगल व शुक्र संतुलन' },
        photo: IMG.marriedHarmony,
        bookingServiceId: 'vivah-milan',
      },
    ],
  },
  {
    id: 'husband-married-life',
    title: { en: 'Husband & Married Life', hi: 'पति और वैवाहिक जीवन' },
    shortTab: { en: 'Married Life', hi: 'वैवाहिक जीवन' },
    tagline: {
      en: 'Warm, confidential support for peace, respect, and harmony at home',
      hi: 'घर में शांति, आपसी सम्मान और स्नेह लौटाने हेतु गोपनीय मार्गदर्शन',
    },
    description: {
      en: 'A safe space for married women to talk openly about daily friction, emotional distance, or extended family stress without being judged.',
      hi: 'विवाहित महिलाओं के लिए एक सुरक्षित मंच, जहाँ दांपत्य तनाव, भावनात्मक दूरी या ससुराल की चिंताओं पर खुलकर बात की जा सके।',
    },
    photo: IMG.marriedHarmony,
    photoAlt: {
      en: 'Peaceful married couple sharing a warm tea moment representing married life harmony guidance',
      hi: 'शांतिपूर्ण समय साझा करता विवाहित जोड़ा जो दांपत्य सामंजस्य को दर्शाता है',
    },
    idealFor: {
      en: 'Married women seeking understanding, calm & emotional balance',
      hi: 'दांपत्य जीवन में समझ, शांति और संतुलन चाहने वाली महिलाओं हेतु',
    },
    bookingServiceId: 'married-life-inlaws',
    services: [
      {
        id: 'husband-wife-problems',
        title: { en: 'Husband-Wife Problems', hi: 'पति-पत्नी की समस्याएँ' },
        summary: {
          en: 'Explore recurring arguments and planetary stress periods with practical communication timing and gentle calm remedies.',
          hi: 'बार-बार होने वाली बहस व तनाव के समय को समझकर शांत संवाद और सरल घरेलू संतुलन उपाय पाएँ।',
        },
        chartFocus: { en: '7th house · Mars & Moon', hi: 'सप्तम भाव · मंगल व चंद्र' },
        photo: IMG.emotionalTalk,
        bookingServiceId: 'married-life-inlaws',
      },
      {
        id: 'marital-conflicts',
        title: { en: 'Marital Conflicts', hi: 'वैवाहिक विवाद' },
        summary: {
          en: 'Thoughtful guidance through tense seasons so major decisions come from calm clarity rather than sudden exhaustion.',
          hi: 'कठिन व तनावपूर्ण समय में शांत दृष्टिकोण ताकि कोई भी बड़ा निर्णय गुस्से या थकान में न लिया जाए।',
        },
        chartFocus: { en: 'Dasha friction · Saturn/Rahu', hi: 'दशा तनाव · शनि/राहु' },
        photo: IMG.breakupWindow,
        bookingServiceId: 'married-life-inlaws',
      },
      {
        id: 'emotional-distance',
        title: { en: 'Emotional Distance', hi: 'भावनात्मक दूरी' },
        summary: {
          en: 'Understand why warmth feels quiet lately and explore gentle windows to rebuild closeness and honest listening.',
          hi: 'रिश्ते में आ रही खामोशी का कारण समझें और धीरे-धीरे अपनापन व संवाद फिर से जोड़ने के उपाय जानें।',
        },
        chartFocus: { en: 'Moon & Venus nourishment', hi: 'चंद्र व शुक्र संतुलन' },
        photo: IMG.longDistance,
        bookingServiceId: 'married-life-inlaws',
      },
      {
        id: 'trust-understanding',
        title: { en: 'Trust & Understanding', hi: 'विश्वास और आपसी समझ' },
        summary: {
          en: 'Practical chart insight to ease assumptions, strengthen mutual respect, and cultivate peaceful everyday habits.',
          hi: 'शंकाओं को कम करने, आपसी सम्मान बढ़ाने और शांत दैनिक संवाद के लिए व्यावहारिक मार्गदर्शन।',
        },
        chartFocus: { en: 'Mercury · 4th & 7th axis', hi: 'बुध · चतुर्थ व सप्तम भाव' },
        photo: IMG.marriedHarmony,
        bookingServiceId: 'married-life-inlaws',
      },
      {
        id: 'in-laws-problems',
        title: { en: 'In-Laws Problems', hi: 'ससुराल पक्ष से जुड़ी समस्याएँ' },
        summary: {
          en: 'Empathetic, dignified perspective on managing extended family expectations while protecting your mental peace.',
          hi: 'अपनी गरिमा और मानसिक शांति की रक्षा करते हुए पारिवारिक अपेक्षाओं के बीच संतुलन बनाने की सलाह।',
        },
        chartFocus: { en: '2nd & 8th house harmony', hi: 'द्वितीय व अष्टम भाव' },
        photo: IMG.inlawsTea,
        bookingServiceId: 'married-life-inlaws',
      },
      {
        id: 'married-life-guidance',
        title: { en: 'Married Life Guidance', hi: 'समग्र वैवाहिक मार्गदर्शन' },
        summary: {
          en: 'Holistic check-in for newlyweds and long-married couples balancing home, work, relocation, and shared goals.',
          hi: 'नवविवाहित व विवाहित महिलाओं के लिए घर, करियर, स्थान बदलाव और आपसी लक्ष्यों का संतुलित मार्गदर्शन।',
        },
        chartFocus: { en: 'D9 Navamsha · Current year', hi: 'नवांश · वर्तमान वर्षफल' },
        photo: IMG.loveCouple,
        bookingServiceId: 'married-life-inlaws',
      },
    ],
  },
  {
    id: 'career-finance',
    title: { en: 'Career & Finance', hi: 'करियर और वित्त' },
    shortTab: { en: 'Career & Finance', hi: 'करियर व वित्त' },
    tagline: {
      en: 'Plan job shifts, promotions, ventures & abroad moves with confidence',
      hi: 'नौकरी, पदोन्नति, व्यवसाय व विदेश अवसरों के लिए आत्मविश्वास से भरी योजना',
    },
    description: {
      en: 'Thoughtful Vedic timing for ambitious women, students, entrepreneurs, and professionals—focused on reflection, never guaranteed returns.',
      hi: 'नौकरीपेशा महिलाओं, छात्राओं और महिला उद्यमियों हेतु सही समय व दिशा पर स्पष्ट वैदिक मार्गदर्शन।',
    },
    photo: IMG.abroadWoman,
    photoAlt: {
      en: 'Confident Indian woman journaling by a sunlit window reflecting career and abroad opportunities',
      hi: 'खिड़की के पास आत्मविश्वास से योजना बनाती भारतीय महिला जो करियर व विदेश अवसरों को दर्शाती है',
    },
    idealFor: {
      en: 'Working women, founders, students & NRI professionals',
      hi: 'कामकाजी महिलाओं, छात्राओं, उद्यमियों व NRI महिलाओं हेतु',
    },
    bookingServiceId: 'career-varshphal',
    services: [
      {
        id: 'career-prediction',
        title: { en: 'Career Prediction', hi: 'करियर भविष्य व दिशा' },
        summary: {
          en: 'Understand your natural strengths, work style, and the upcoming dasha phases supporting long-term growth.',
          hi: 'अपनी स्वाभाविक प्रतिभा, कार्यक्षेत्र और आगे बढ़ने के अनुकूल दशा समय को स्पष्ट रूप से जानें।',
        },
        chartFocus: { en: '10th house · D10 Dashamsha', hi: 'दशम भाव · दशमांश' },
        photo: IMG.careerWoman,
        bookingServiceId: 'career-varshphal',
      },
      {
        id: 'job-promotion',
        title: { en: 'Job & Promotion', hi: 'नौकरी और पदोन्नति' },
        summary: {
          en: 'Clarity on interviews, workplace recognition, and supportive windows to step into greater leadership.',
          hi: 'इंटरव्यू, कार्यस्थल पर पहचान और नई ज़िम्मेदारी या पदोन्नति के अनुकूल समय की समझ।',
        },
        chartFocus: { en: '6th, 10th & 11th houses', hi: 'षष्ठ, दशम व एकादश भाव' },
        photo: IMG.promotionOffice,
        bookingServiceId: 'career-varshphal',
      },
      {
        id: 'business-astrology',
        title: { en: 'Business Astrology', hi: 'व्यवसाय ज्योतिष' },
        summary: {
          en: 'Timing insights for boutiques, home brands, clinics, or independent ventures plus subtle workspace harmony.',
          hi: 'बुटीक, होम ब्रांड, क्लीनिक या स्वतंत्र कार्य की शुरुआत व विस्तार हेतु शुभ समय और वास्तु संतुलन।',
        },
        chartFocus: { en: '7th & 11th · Mercury', hi: 'सप्तम व एकादश · बुध' },
        photo: IMG.businessDesk,
        bookingServiceId: 'nazar-shop-raksha',
      },
      {
        id: 'financial-stability',
        title: { en: 'Financial Stability', hi: 'आर्थिक स्थिरता' },
        summary: {
          en: 'Reflective insight on savings cycles and steady income timing (spiritual guidance—not financial or investment advice).',
          hi: 'बचत और आय की स्थिरता के समय पर आध्यात्मिक चिंतन (यह निवेश या वित्तीय सलाह नहीं है)।',
        },
        chartFocus: { en: '2nd & 11th lords · Jupiter', hi: 'द्वितीय व एकादशेश · गुरु' },
        photo: IMG.numerologyFlat,
        bookingServiceId: 'career-varshphal',
      },
      {
        id: 'career-change',
        title: { en: 'Career Change', hi: 'करियर बदलाव' },
        summary: {
          en: 'Weigh a switch, restart after a break, or pivot to a new field calmly using your active planetary cycles.',
          hi: 'ब्रेक के बाद वापसी, नई नौकरी या क्षेत्र बदलाव के निर्णय को ग्रह चक्र के अनुसार शांत मन से परखें।',
        },
        chartFocus: { en: 'Saturn & Jupiter transits', hi: 'शनि व गुरु गोचर' },
        photo: IMG.secondChance,
        bookingServiceId: 'career-varshphal',
      },
      {
        id: 'foreign-career-opportunities',
        title: { en: 'Foreign Career Opportunities', hi: 'विदेश करियर अवसर' },
        summary: {
          en: 'Explore 12th-house and Rahu travel/relocation periods thoughtfully (for reflection—not immigration legal advice).',
          hi: 'द्वादश भाव व राहु के अनुसार विदेश यात्रा या करियर योग समझें (यह कानूनी/वीज़ा सलाह नहीं है)।',
        },
        chartFocus: { en: '9th & 12th house · Rahu', hi: 'नवम व द्वादश भाव · राहु' },
        photo: IMG.abroadWoman,
        bookingServiceId: 'abroad-visa-career',
      },
    ],
  },
  {
    id: 'family-children',
    title: { en: 'Family & Children', hi: 'परिवार और बच्चे' },
    shortTab: { en: 'Family & Children', hi: 'परिवार व बच्चे' },
    tagline: {
      en: 'Warm guidance for peaceful homes, joyful parenting & study clarity',
      hi: 'सुखद गृह माहौल, संतान के विकास व शिक्षा के लिए आत्मीय मार्गदर्शन',
    },
    description: {
      en: 'Gentle traditional insight supporting mothers and families with household harmony, parent-child bonding, and educational choices.',
      hi: 'माताओं व परिवारों हेतु घर की शांति, बच्चों के स्वभाव और पढ़ाई की सही दिशा पर शांत व सरल सलाह।',
    },
    photo: IMG.motherDaughter,
    photoAlt: {
      en: 'Smiling Indian mother gently helping her daughter study in warm sunlit home',
      hi: 'घर की मधुर रोशनी में अपनी बेटी को पढ़ाई में स्नेहपूर्वक सहायता करती भारतीय माँ',
    },
    idealFor: {
      en: 'Mothers, expecting parents & caring families',
      hi: 'माताओं, अभिभावकों और शांत गृह जीवन चाहने वाले परिवारों हेतु',
    },
    bookingServiceId: 'kundli-vishleshan',
    services: [
      {
        id: 'family-problems',
        title: { en: 'Family Problems', hi: 'पारिवारिक समस्याएँ' },
        summary: {
          en: 'Calmly read cycles causing tension between relatives so you navigate delicate moments with patience and grace.',
          hi: 'परिजनों के बीच तनाव के समय को शांत भाव से समझकर घर में संतुलन बनाए रखने का मार्गदर्शन।',
        },
        chartFocus: { en: '2nd & 4th houses · Moon', hi: 'द्वितीय व चतुर्थ भाव · चंद्र' },
        photo: IMG.inlawsTea,
        bookingServiceId: 'married-life-inlaws',
      },
      {
        id: 'family-harmony',
        title: { en: 'Family Harmony', hi: 'परिवार में सामंजस्य' },
        summary: {
          en: 'Simple, non-demolition home energy habits and communication cues that invite warmth and emotional ease.',
          hi: 'बिना तोड़-फोड़ के सरल गृह ऊर्जा उपाय और मधुर संवाद सुझाव जो घर में सकारात्मकता लाते हैं।',
        },
        chartFocus: { en: '4th house · Vastu balance', hi: 'चतुर्थ भाव · वास्तु संतुलन' },
        photo: IMG.vastuHome,
        bookingServiceId: 'nazar-shop-raksha',
      },
      {
        id: 'children-parenting',
        title: { en: 'Children & Parenting', hi: 'संतान और पालन-पोषण' },
        summary: {
          en: 'Understand your child’s emotional temperament, strengths, and nurturing style gently from a classical Vedic lens.',
          hi: 'बच्चे के स्वाभाविक गुणों, संवेदनशीलता और उसे प्रोत्साहित करने के सही तरीके की सहज समझ।',
        },
        chartFocus: { en: '5th house · Moon & Nakshatra', hi: 'पंचम भाव · चंद्र व नक्षत्र' },
        photo: IMG.motherDaughter,
        bookingServiceId: 'kundli-vishleshan',
      },
      {
        id: 'child-education',
        title: { en: 'Child Education', hi: 'बच्चों की शिक्षा' },
        summary: {
          en: 'Thoughtful guidance on learning style, focus phases, and subject strengths (science, arts, commerce, or global study).',
          hi: 'एकाग्रता, सीखने की शैली और बच्चे की रुचि के अनुरूप विषय चुनने में सहायक शांत मार्गदर्शन।',
        },
        chartFocus: { en: '4th & 5th · Mercury & Jupiter', hi: 'चतुर्थ व पंचम · बुध व गुरु' },
        photo: IMG.childBooks,
        bookingServiceId: 'kundli-vishleshan',
      },
      {
        id: 'family-relationship-guidance',
        title: { en: 'Family Relationship Guidance', hi: 'पारिवारिक संबंध मार्गदर्शन' },
        summary: {
          en: 'Support for bridging generational expectations between parents, daughters, siblings, and extended family calmly.',
          hi: 'माता-पिता, बेटियों और भाई-बहनों के बीच की पीढ़ीगत सोच व उम्मीदों में मधुर संतुलन की सलाह।',
        },
        chartFocus: { en: 'Moon, 3rd & 9th axis', hi: 'चंद्र · तृतीय व नवम भाव' },
        photo: IMG.emotionalTalk,
        bookingServiceId: 'married-life-inlaws',
      },
    ],
  },
  {
    id: 'personal-spiritual',
    title: { en: 'Personal & Spiritual Growth', hi: 'व्यक्तिगत और आध्यात्मिक विकास' },
    shortTab: { en: 'Personal Growth', hi: 'आध्यात्मिक विकास' },
    tagline: {
      en: 'Reconnect with your voice, confidence, and quiet inner compass',
      hi: 'अपने आत्मविश्वास, जीवन उद्देश्य और भीतरी शांति से फिर जुड़ें',
    },
    description: {
      en: 'Reflective readings for women seeking deeper self-understanding, calm boundaries, and purposeful next chapters.',
      hi: 'स्वयं को गहराई से समझने, मानसिक स्पष्टता और जीवन के अगले सकारात्मक अध्याय के लिए शांत मार्गदर्शन।',
    },
    photo: IMG.spiritualJournal,
    photoAlt: {
      en: 'Serene Indian woman writing in journal beside a glowing brass diya and jasmine flowers',
      hi: 'पीतल के दीपक और मोगरे के फूलों के पास शांति से डायरी लिखती भारतीय महिला',
    },
    idealFor: {
      en: 'Women seeking clarity, confidence & emotional peace',
      hi: 'आत्मविश्वास, स्पष्टता और मानसिक शांति की खोज में महिलाओं हेतु',
    },
    bookingServiceId: 'kundli-vishleshan',
    services: [
      {
        id: 'life-path-reading',
        title: { en: 'Life Path Reading', hi: 'जीवन पथ परामर्श' },
        summary: {
          en: 'Big-picture view of your Lagna, Moon, and core life themes to align daily choices with your authentic nature.',
          hi: 'लग्न और चंद्र के माध्यम से अपने जीवन की प्रमुख दिशा व स्वाभाविक शक्तियों को समझें।',
        },
        chartFocus: { en: 'Atmakaraka · Lagna lord', hi: 'आत्मकारक · लग्नेश' },
        photo: IMG.spiritualJournal,
        bookingServiceId: 'kundli-vishleshan',
      },
      {
        id: 'self-confidence',
        title: { en: 'Self-Confidence', hi: 'आत्मविश्वास और साहस' },
        summary: {
          en: 'Gentle insight into self-doubt cycles with empowering daily habits rooted in Sun, Moon, and Mars balance.',
          hi: 'आत्म-संशय से बाहर निकलने हेतु सूर्य, चंद्र व मंगल के संतुलन पर आधारित सरल दैनिक अभ्यास।',
        },
        chartFocus: { en: '1st house · Sun & Moon', hi: 'प्रथम भाव · सूर्य व चंद्र' },
        photo: IMG.promotionOffice,
        bookingServiceId: 'kundli-vishleshan',
      },
      {
        id: 'personal-growth',
        title: { en: 'Personal Growth', hi: 'व्यक्तिगत विकास' },
        summary: {
          en: 'Identify emerging habits, boundaries, and creative strengths opening during your current planetary period.',
          hi: 'वर्तमान दशा के अनुसार नई आदतों, रचनात्मक क्षमता और व्यक्तिगत निखार के अवसर जानें।',
        },
        chartFocus: { en: 'Current Mahadasha themes', hi: 'वर्तमान महादशा संकेत' },
        photo: IMG.bannerVedic,
        bookingServiceId: 'career-varshphal',
      },
      {
        id: 'spiritual-guidance',
        title: { en: 'Spiritual Guidance', hi: 'आध्यात्मिक मार्गदर्शन' },
        summary: {
          en: 'Calm mantras, meditation timing, and mindful routines suited to modern life—never heavy forced rituals.',
          hi: 'आधुनिक जीवन के अनुकूल शांत मंत्र, ध्यान और सरल आध्यात्मिक दिनचर्या—कोई कठिन अनुष्ठान नहीं।',
        },
        chartFocus: { en: '9th & 12th · Nakshatra', hi: 'नवम व द्वादश · नक्षत्र' },
        photo: IMG.marriageHope,
        bookingServiceId: 'kundli-vishleshan',
      },
      {
        id: 'future-prediction',
        title: { en: 'Future Prediction', hi: 'आने वाले समय का संकेत' },
        summary: {
          en: 'Grounded overview of upcoming supportive vs. reflective phases so you prepare thoughtfully instead of fearing change.',
          hi: 'आने वाले सकारात्मक व ठहराव भरे समय की संतुलित झलक ताकि आप बिना डरे बेहतर तैयारी कर सकें।',
        },
        chartFocus: { en: 'Dasha + Gochar timeline', hi: 'दशा + गोचर समयरेखा' },
        photo: IMG.bannerMandala,
        bookingServiceId: 'career-varshphal',
      },
      {
        id: 'birth-chart-reading',
        title: { en: 'Birth Chart Reading', hi: 'जन्म कुंडली अध्ययन' },
        summary: {
          en: 'Complete manual reading of your D1 Lagna, Moon, D9 Navamsha, and active transits explained in clear everyday language.',
          hi: 'लग्न, चंद्र, नवांश (D9) और वर्तमान गोचर का सरल भाषा में पूर्ण व्यक्तिगत विश्लेषण।',
        },
        chartFocus: { en: 'D1, Moon & D9 charts', hi: 'लग्न, चंद्र व नवांश' },
        photo: IMG.kundliChart,
        bookingServiceId: 'kundli-vishleshan',
      },
    ],
  },
  {
    id: 'special-readings',
    title: { en: 'Special Astrology Readings', hi: 'विशेष ज्योतिष परामर्श' },
    shortTab: { en: 'Special Readings', hi: 'विशेष परामर्श' },
    tagline: {
      en: 'Multi-tradition sessions tailored to the question you carry today',
      hi: 'आपकी आज की ज़रूरत के अनुसार टैरो, अंकज्योतिष, वैदिक और वार्षिक परामर्श',
    },
    description: {
      en: 'Ideal whether you know your exact birth minute or prefer intuitive Tarot & Numerology using your name and birth date alone.',
      hi: 'चाहे आपको सही जन्म समय पता हो या न हो—नाम, जन्म तिथि और टैरो के माध्यम से स्पष्ट मार्गदर्शन पाएँ।',
    },
    photo: IMG.tarotCards,
    photoAlt: {
      en: 'Editorial tarot cards, journal and brass candle on warm cream linen',
      hi: 'क्रीम वस्त्र पर सजे टैरो कार्ड, डायरी और पीतल की मोमबत्ती',
    },
    idealFor: {
      en: 'Women wanting focused answers or unsure of exact birth time',
      hi: 'त्वरित स्पष्टता चाहने वाली या जन्म समय न जानने वाली महिलाओं हेतु',
    },
    bookingServiceId: 'tarot-numerology',
    services: [
      {
        id: 'tarot-card-reading',
        title: { en: 'Tarot Card Reading', hi: 'टैरो कार्ड रीडिंग' },
        summary: {
          en: 'Intuitive spreads offering calm clarity on love, choices, or crossroads—no birth time needed.',
          hi: 'प्रेम, निर्णयों और वर्तमान ऊर्जा पर शांत स्पष्टता—सही जन्म समय की आवश्यकता नहीं।',
        },
        chartFocus: { en: 'Intuitive card spread', hi: 'टैरो कार्ड संकेत' },
        photo: IMG.tarotCards,
        bookingServiceId: 'tarot-numerology',
      },
      {
        id: 'numerology-reading',
        title: { en: 'Numerology Reading', hi: 'अंकज्योतिष परामर्श' },
        summary: {
          en: 'Personal numbers, Lo Shu Grid balance, and gentle name-spelling insights for brands or new beginnings.',
          hi: 'मूलांक, भाग्यांक, लो शू ग्रिड और नए कार्य या ब्रांड नाम की ऊर्जा का संतुलित अध्ययन।',
        },
        chartFocus: { en: 'Birth date & name grid', hi: 'जन्म तिथि व नाम अंक' },
        photo: IMG.numerologyFlat,
        bookingServiceId: 'tarot-numerology',
      },
      {
        id: 'vedic-astrology',
        title: { en: 'Vedic Astrology', hi: 'वैदिक ज्योतिष (पाराशरी)' },
        summary: {
          en: 'Classical sidereal Jyotisha consultation grounded in Parashara principles, explained warmly for modern women.',
          hi: 'बृहत्पाराशर सिद्धांतों पर आधारित पारंपरिक निरयण ज्योतिष, सरल आधुनिक भाषा में।',
        },
        chartFocus: { en: 'Parashari Jyotisha', hi: 'पाराशरी सिद्धांत' },
        photo: IMG.astrologerDesk,
        bookingServiceId: 'kundli-vishleshan',
      },
      {
        id: 'horoscope-reading',
        title: { en: 'Horoscope Reading', hi: 'कुंडली / राशिफल विश्लेषण' },
        summary: {
          en: 'Focused review of your Moon sign, Lagna, and key transits shaping the months immediately ahead.',
          hi: 'आपकी चंद्र राशि, लग्न और आगामी महीनों के प्रमुख गोचर प्रभावों की स्पष्ट व्याख्या।',
        },
        chartFocus: { en: 'Lagna & Moon transits', hi: 'लग्न व चंद्र गोचर' },
        photo: IMG.bannerRashis,
        bookingServiceId: 'kundli-vishleshan',
      },
      {
        id: 'planetary-remedies',
        title: { en: 'Planetary Remedies', hi: 'सरल ग्रह उपाय' },
        summary: {
          en: 'Practical, affordable habits—mantras, colors, charity, and routine cues—with zero pressure for expensive stones.',
          hi: 'सरल मंत्र, शुभ रंग, दान और दैनिक आदतें—महंगे रत्नों या अनुष्ठानों का कोई दबाव नहीं।',
        },
        chartFocus: { en: 'Gentle Sattvic remedies', hi: 'सौम्य सात्विक उपाय' },
        photo: IMG.bannerNavagraha,
        bookingServiceId: 'kundli-vishleshan',
      },
      {
        id: 'annual-prediction',
        title: { en: 'Annual Prediction', hi: 'वार्षिक भविष्यफल (वर्षफल)' },
        summary: {
          en: 'Month-by-month 12-month roadmap covering relationships, career, well-being habits, and personal growth windows.',
          hi: 'अगले १२ महीनों के रिश्तों, करियर, स्वास्थ्य आदतों और प्रगति के समय की मासिक मार्गदर्शिका।',
        },
        chartFocus: { en: 'Varshphal · 12 months', hi: 'वर्षफल · १२ माह योजना' },
        photo: IMG.bannerPanchang,
        bookingServiceId: 'career-varshphal',
      },
    ],
  },
] as const;

export const TOTAL_SUB_SERVICES = MAIN_SERVICE_CATEGORIES.reduce(
  (sum, cat) => sum + cat.services.length,
  0
);

export function findSubServiceById(subId: string): {
  category: MainServiceCategory;
  service: SubServiceItem;
} | null {
  for (const category of MAIN_SERVICE_CATEGORIES) {
    const found = category.services.find((s) => s.id === subId);
    if (found) return { category, service: found };
  }
  return null;
}
