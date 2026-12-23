import type { LocalizedText } from '@/src/types/i18n';

export interface WeekdayPanchangGuide {
  weekdayIndex: number;
  vara: LocalizedText;
  graha: LocalizedText;
  deity: LocalizedText;
  rahukaal: string;
  abhijitWindow: string;
  auspiciousFocus: LocalizedText;
}

export interface AstrologerServiceItem {
  id: string;
  index: string;
  sanskrit: string;
  title: LocalizedText;
  duration: LocalizedText;
  summary: LocalizedText;
  includes: LocalizedText[];
}

export interface NazarTotkaItem {
  id: string;
  sanskrit: string;
  title: LocalizedText;
  timing: LocalizedText;
  method: LocalizedText;
}

export const WEEKDAY_PANCHANG_GUIDES: readonly WeekdayPanchangGuide[] = [
  {
    weekdayIndex: 0,
    vara: { en: 'Ravivar (Sunday)', hi: 'रविवार' },
    graha: { en: 'Surya', hi: 'सूर्य' },
    deity: { en: 'Confidence & Vitality', hi: 'तेज, आरोग्य व आत्मविश्वास' },
    rahukaal: '16:30 – 18:00',
    abhijitWindow: '11:52 – 12:44',
    auspiciousFocus: { en: 'Morning sunlight, leadership goals & planning', hi: 'प्रातः सूर्य दर्शन, आत्मबल व लक्ष्य निर्धारण' },
  },
  {
    weekdayIndex: 1,
    vara: { en: 'Somavar (Monday)', hi: 'सोमवार' },
    graha: { en: 'Chandra', hi: 'चंद्र' },
    deity: { en: 'Calmness & Intuition', hi: 'मन की शांति व अंतर्ज्ञान' },
    rahukaal: '07:30 – 09:00',
    abhijitWindow: '11:52 – 12:44',
    auspiciousFocus: { en: 'Meditation, emotional balance & family talks', hi: 'ध्यान, मानसिक शांति व परिवार संवाद' },
  },
  {
    weekdayIndex: 2,
    vara: { en: 'Mangalvar (Tuesday)', hi: 'मंगलवार' },
    graha: { en: 'Mangala', hi: 'मंगल' },
    deity: { en: 'Courage & Action', hi: 'साहस व कर्म ऊर्जा' },
    rahukaal: '15:00 – 16:30',
    abhijitWindow: '11:52 – 12:44',
    auspiciousFocus: { en: 'Decisive action, Manglik remedies & protection', hi: 'मंगल दोष उपाय, साहस व सुरक्षा संकल्प' },
  },
  {
    weekdayIndex: 3,
    vara: { en: 'Budhavar (Wednesday)', hi: 'बुधवार' },
    graha: { en: 'Budha', hi: 'बुध' },
    deity: { en: 'Intellect & Trade', hi: 'बुद्धि, वाणी व व्यापार' },
    rahukaal: '12:00 – 13:30',
    abhijitWindow: 'Noon Sandhya',
    auspiciousFocus: { en: 'Learning, financial clarity & communication', hi: 'अध्ययन, व्यापार निर्णय व लेखन कार्य' },
  },
  {
    weekdayIndex: 4,
    vara: { en: 'Guruvar (Thursday)', hi: 'गुरुवार' },
    graha: { en: 'Guru', hi: 'बृहस्पति' },
    deity: { en: 'Wisdom & Grace', hi: 'ज्ञान, गुरु कृपा व सौभाग्य' },
    rahukaal: '13:30 – 15:00',
    abhijitWindow: '11:52 – 12:44',
    auspiciousFocus: { en: 'Marriage talks, mentorship & spiritual study', hi: 'विवाह चर्चा, ज्योतिष अध्ययन व मार्गदर्शन' },
  },
  {
    weekdayIndex: 5,
    vara: { en: 'Shukravar (Friday)', hi: 'शुक्रवार' },
    graha: { en: 'Shukra', hi: 'शुक्र' },
    deity: { en: 'Love & Abundance', hi: 'प्रेम, कला व समृद्धि' },
    rahukaal: '10:30 – 12:00',
    abhijitWindow: '11:52 – 12:44',
    auspiciousFocus: { en: 'Relationship harmony, aesthetics & prosperity', hi: 'दांपत्य मधुरता, सौंदर्य व गृह समृद्धि' },
  },
  {
    weekdayIndex: 6,
    vara: { en: 'Shanivar (Saturday)', hi: 'शनिवार' },
    graha: { en: 'Shani', hi: 'शनि' },
    deity: { en: 'Discipline & Balance', hi: 'अनुशासन, धैर्य व कर्मफल' },
    rahukaal: '09:00 – 10:30',
    abhijitWindow: '11:52 – 12:44',
    auspiciousFocus: { en: 'Charity, patience & shop Nazar protection', hi: 'सेवा-दान, धैर्य व दुकान नज़र रक्षा उपाय' },
  },
] as const;

export const ASTROLOGER_SERVICES: readonly AstrologerServiceItem[] = [
  {
    id: 'love-marriage',
    index: '01',
    sanskrit: 'प्रेम विवाह एवं दांपत्य समाधान',
    title: { en: 'Love Marriage & Relationship Reading', hi: 'प्रेम विवाह, कुटुंब सहमति एवं दांपत्य समाधान' },
    duration: { en: '40 min · Private 1-on-1 Session', hi: '४० मिनट · गोपनीय संवाद' },
    summary: {
      en: 'Warm, judgment-free Vedic guidance for love marriage approval, partner compatibility, emotional clarity, and resolving recurring misunderstandings.',
      hi: 'प्रेम विवाह में आ रही बाधाएँ, परिवार की सहमति, प्रेमी-प्रेमिका मिलान और दांपत्य मधुरता हेतु सरल एवं संवेदनशील परामर्श।',
    },
    includes: [
      { en: 'Shukra, Guru & 5th-7th house strength check', hi: 'शुक्र, गुरु व पंचम-सप्तम भाव का सूक्ष्म विश्लेषण' },
      { en: 'Manglik & Nadi compatibility remedies', hi: 'मांगलिक एवं नाड़ी दोष का सरल शास्त्रीय समाधान' },
      { en: 'Practical timing & relationship guidance', hi: 'सही विवाह समय एवं आपसी समझ के उपाय' },
    ],
  },
  {
    id: 'kundli-vishleshan',
    index: '02',
    sanskrit: 'जन्म कुण्डली एवं करियर विश्लेषण',
    title: { en: 'Janma Kundli, Career & Finance Analysis', hi: 'संपूर्ण जन्म कुंडली, करियर एवं धन योग' },
    duration: { en: '45–60 min · Parashari & Navamsha', hi: '४५–६० मिनट · पाराशरी व नवांश' },
    summary: {
      en: 'Detailed sidereal Lagna, Moon, and Navamsha chart reading with Vimshottari Dasha timing for career growth, job changes, foreign opportunities, and stability.',
      hi: 'लग्न, चंद्र, नवांश कुंडली एवं विंशोत्तरी दशा से नौकरी, व्यापार, विदेश योग और आर्थिक उन्नति का सटीक मार्गदर्शन।',
    },
    includes: [
      { en: 'Navagraha strength & Rajayoga evaluation', hi: 'नवग्रह बल एवं प्रमुख राजयोग विवेचन' },
      { en: 'Sade Sati, Dhaiya & Rahu-Ketu phase review', hi: 'शनि साढ़ेसाती, ढैय्या एवं राहु-केतु दशा समीक्षा' },
      { en: 'Gentle Mantra, color & gemstone guidance', hi: 'मंत्र, शुभ रंग एवं रत्न संबंधी प्रामाणिक परामर्श' },
    ],
  },
  {
    id: 'tarot-numerology',
    index: '03',
    sanskrit: 'टैरो कार्ड व अंक ज्योतिष',
    title: { en: 'Tarot Guidance & Numerology Alignment', hi: 'टैरो कार्ड मार्गदर्शन एवं अंक ज्योतिष' },
    duration: { en: '30 min · Live Reading + Notes', hi: '३० मिनट · लाइव टैरो व अंक' },
    summary: {
      en: 'Combine intuitive celestial card readings with Lo Shu Grid numerology for quick clarity on decisions, mobile numbers, business names, and yearly energy.',
      hi: 'तत्काल निर्णयों, मोबाइल/नाम अंक सुधार, व्यापार नाम और वार्षिक ऊर्जा जानने हेतु टैरो कार्ड एवं लो शू ग्रिड अंक विश्लेषण।',
    },
    includes: [
      { en: 'Birth & destiny number compatibility audit', hi: 'मूलांक एवं भाग्यांक का विस्तृत संतुलन परीक्षण' },
      { en: 'Name spelling & business vibration tips', hi: 'नाम व व्यापार अंक अनुकूलता सुझाव' },
      { en: 'Intuitive card spread for top 3 questions', hi: 'आपके ३ प्रमुख प्रश्नों का स्पष्ट कार्ड मार्गदर्शन' },
    ],
  },
  {
    id: 'vivah-milan',
    index: '04',
    sanskrit: 'विवाह गुण मिलान एवं मुहूर्त',
    title: { en: 'Vivah Kundli Matching & Shubh Muhurta', hi: 'विवाह कुंडली मिलान एवं शुभ मुहूर्त' },
    duration: { en: '36-Guna Ashtakoota · PDF + Call', hi: '३६ गुण अष्टकूट · रिपोर्ट व कॉल' },
    summary: {
      en: 'Thorough 36-Guna Ashtakoota matching paired with deeper Navamsha, emotional compatibility, and auspicious wedding or Griha Pravesh Muhurta selection.',
      hi: '३६ गुण अष्टकूट मिलान, नवांश सामंजस्य और विवाह, सगाई या गृह प्रवेश के लिए शुभ मुहूर्त का शास्त्रीय चयन।',
    },
    includes: [
      { en: 'Ashtakoota & emotional harmony evaluation', hi: 'अष्टकूट एवं भावनात्मक सामंजस्य परीक्षण' },
      { en: 'Mangal Dosha & Bhakoot analysis', hi: 'मंगल दोष एवं भकूट दोष का सटीक समाधान' },
      { en: 'Auspicious date & Muhurta selection', hi: 'शुभ लग्न एवं संस्कार मुहूर्त निर्धारण' },
    ],
  },
  {
    id: 'nazar-shop-raksha',
    index: '05',
    sanskrit: 'नज़र दोष एवं व्यापार रक्षा',
    title: { en: 'Vastu Harmony & Shop Nazar Remedies', hi: 'वास्तु संतुलन एवं दुकान नज़र दोष उपाय' },
    duration: { en: 'Home & Shop · Simple Remedies', hi: 'घर व दुकान · बिना तोड़-फोड़ उपाय' },
    summary: {
      en: 'Practical non-demolition Vastu adjustments and traditional Nimbu-Mirchi-Koyala protection guidance to clear stagnant energy and support business flow.',
      hi: 'बिना तोड़-फोड़ वास्तु सुझाव और दुकान व घर से बुरी नज़र व मंदी दूर करने हेतु नींबू-मिर्च-कोयला व धूप शुद्धि उपाय।',
    },
    includes: [
      { en: 'Floor plan & direction energy check', hi: 'दिशा, मुख्य द्वार एवं कार्यस्थल ऊर्जा जांच' },
      { en: 'Nimbu-Mirchi-Koyala shop entrance Vidhi', hi: 'मुख्य द्वार पर नींबू-मिर्च-कोयला लगाने की सही विधि' },
      { en: 'Kapoor, Loban & rock-salt cleansing guide', hi: 'कपूर, लोबान व सेंधा नमक शुद्धि मार्गदर्शन' },
    ],
  },
  {
    id: 'career-varshphal',
    index: '06',
    sanskrit: 'वर्षफल एवं करियर मार्गदर्शिका',
    title: { en: 'Annual Varshphal & 12-Month Roadmap', hi: 'वार्षिक वर्षफल एवं १२-मास जीवन रोडमैप' },
    duration: { en: '35 min Call + Monthly PDF', hi: '३५ मिनट कॉल + मासिक PDF' },
    summary: {
      en: 'A practical 12-month forecast covering job moves, abroad opportunities, finance timing, health focus, and relationship peaks so you act with clarity.',
      hi: 'आगामी १२ महीनों के लिए नौकरी बदलाव, विदेश योग, धन लाभ, स्वास्थ्य और रिश्तों के शुभ समय की सटीक मासिक योजना।',
    },
    includes: [
      { en: 'Month-by-month green & caution windows', hi: 'हर महीने के शुभ एवं सावधानी वाले समय' },
      { en: 'Key planetary transit & Dasha triggers', hi: 'प्रमुख ग्रह गोचर एवं दशा परिवर्तन संकेत' },
      { en: 'Personalized lucky dates & focus checklist', hi: 'व्यक्तिगत शुभ तिथियाँ एवं लक्ष्य सूची' },
    ],
  },
  {
    id: 'breakup-healing',
    index: '07',
    sanskrit: 'वियोग शांति एवं पुनर्मिलन दृष्टि',
    title: { en: 'Breakup Healing, Ex-Back & Closure Reading', hi: 'ब्रेकअप शांति, पुनर्मिलन व स्पष्टता परामर्श' },
    duration: { en: '35 min · Safe Emotional Space', hi: '३५ मिनट · संवेदनशील गोपनीय सत्र' },
    summary: {
      en: 'Heartbroken, blocked, or unsure whether to wait or move on? Get honest Venus–Moon timing and gentle Tarot clarity to heal your peace and heart.',
      hi: 'ब्रेकअप, ब्लॉक होने या अचानक दूरी के बाद क्या इंतज़ार करना चाहिए या आगे बढ़ना? शुक्र-चंद्र व टैरो से स्पष्ट उत्तर पाएँ।',
    },
    includes: [
      { en: 'Honest reunion vs. fresh-start timing check', hi: 'पुनर्मिलन या नई शुरुआत के वास्तविक योग' },
      { en: 'No-contact phase & emotional pattern clarity', hi: 'नो-कॉन्टैक्ट अवधि और मानसिक शांति के उपाय' },
      { en: 'Soft self-worth & heart-healing routine', hi: 'आत्मविश्वास व मन को शांत करने के सरल नियम' },
    ],
  },
  {
    id: 'abroad-visa-career',
    index: '08',
    sanskrit: 'विदेश योग एवं नारी स्वावलंबन',
    title: { en: 'Abroad Study, Visa & Women’s Career Path', hi: 'विदेश पढ़ाई, वीज़ा एवं करियर स्वावलंबन' },
    duration: { en: '40 min · India & NRI Friendly', hi: '४० मिनट · भारत व विदेश योग' },
    summary: {
      en: 'Designed for young women planning higher studies, jobs, or PR in the UK, Canada, USA, Dubai, or Australia—read your 9th/12th house and Rahu windows.',
      hi: 'यूके, कनाडा, अमेरिका, दुबई या ऑस्ट्रेलिया में पढ़ाई, नौकरी या पीआर की तैयारी कर रहीं युवतियों हेतु सटीक विदेश योग विश्लेषण।',
    },
    includes: [
      { en: '9th & 12th house foreign settlement check', hi: 'नवम व द्वादश भाव विदेश प्रवास योग जांच' },
      { en: 'Best months to apply for visa or exams', hi: 'वीज़ा आवेदन व परीक्षा के शुभ माह' },
      { en: 'Financial independence & confidence roadmap', hi: 'आर्थिक आत्मनिर्भरता व उन्नति रोडमैप' },
    ],
  },
  {
    id: 'married-life-inlaws',
    index: '09',
    sanskrit: 'गृहस्थ शांति एवं विश्वास संतुलन',
    title: { en: 'Married Life, Trust & In-Laws Harmony', hi: 'विवाहित जीवन, विश्वास व ससुराल सामंजस्य' },
    duration: { en: '45 min · Private Women’s Call', hi: '४५ मिनट · केवल महिलाओं हेतु गोपनीय कॉल' },
    summary: {
      en: 'A confidential space for married women navigating cold distance, trust worries, husband’s mood swings, or joint-family tension without judgment.',
      hi: 'शादी के बाद पति से दूरी, अविश्वास, आपसी विवाद या ससुराल में तनाव के लिए बिना किसी झिझक के शांतिपूर्ण मार्गदर्शन।',
    },
    includes: [
      { en: '7th & 4th house emotional peace review', hi: 'सप्तम व चतुर्थ भाव मानसिक शांति परीक्षण' },
      { en: 'Practical boundaries & communication timing', hi: 'सही संवाद समय और पारिवारिक संतुलन उपाय' },
      { en: 'Calming bedroom & kitchen Vastu shifts', hi: 'बिना तोड़-फोड़ गृह सुख के छोटे वास्तु बदलाव' },
    ],
  },
] as const;

export const NAZAR_TOTKE_LIST: readonly NazarTotkaItem[] = [
  {
    id: 'nimbu-mirchi-koyala',
    sanskrit: 'नीम्बू · सप्त मरिच · अङ्गारक',
    title: {
      en: 'Shop & Home Nimbu-Mirchi-Koyala Nazar Battu',
      hi: 'दुकान व घर के बाहर नींबू-मिर्च-कोयला टांगने का उपाय',
    },
    timing: {
      en: 'Every Tuesday or Saturday Morning',
      hi: 'प्रत्येक मंगलवार या शनिवार प्रातः',
    },
    method: {
      en: 'Thread one fresh yellow lemon, 7 green chillies, and one piece of black wood charcoal on a red/black cotton thread and hang cleanly at the shop or main entrance to absorb negative Drishti.',
      hi: 'ताज़ा पीला नींबू, ७ हरी मिर्च और एक काला कोयला लाल/काले सूती धागे में पिरोकर दुकान या मुख्य द्वार के बाहर टांगें—यह बुरी नज़र और नकारात्मक ऊर्जा को दूर रखने में सहायक है।',
    },
  },
  {
    id: 'kapoor-loban-dhoop',
    sanskrit: 'कर्पूर · लोबान धूपनम्',
    title: {
      en: 'Evening Kapoor, Loban & Clove Dhoop',
      hi: 'संध्या समय कपूर, लौंग व लोबान की धूप',
    },
    timing: {
      en: 'Daily Sandhya (Sunset)',
      hi: 'प्रतिदिन संध्या काल में',
    },
    method: {
      en: 'Light pure Bhimseni camphor with two whole cloves and Loban resin after tidying your desk or shop counter to refresh the space and invite calm abundance.',
      hi: 'दुकान या घर के कक्ष में दो फूल वाली लौंग, भीमसेनी कपूर और लोबान की हल्की धूप देने से भारीपन दूर होता है और सकारात्मक ऊर्जा बनी रहती है।',
    },
  },
  {
    id: 'namak-jal-shuddhi',
    sanskrit: 'लवण जल शुद्धि',
    title: {
      en: 'Rock Salt (Sendha Namak) Cleansing',
      hi: 'सेंधा नमक व फिटकरी से ऊर्जा शुद्धि',
    },
    timing: {
      en: 'Sat / Tue Evening',
      hi: 'मंगलवार व शनिवार सायंकाल',
    },
    method: {
      en: 'Wipe the entrance floor with rock-salt water weekly to release stagnant vibrations and restore freshness to your home or workplace.',
      hi: 'सप्ताह में एक या दो बार सेंधा नमक मिश्रित जल से फर्श की सफाई करने से नकारात्मक ऊर्जा शांत होती है और मन हल्का रहता है।',
    },
  },
] as const;
