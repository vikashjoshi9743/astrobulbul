import type { LocalizedText } from '@/src/types/i18n';

export type SolutionCategory =
  | 'all'
  | 'love'
  | 'family'
  | 'career'
  | 'protection';

export interface LifeSolutionItem {
  id: string;
  category: Exclude<SolutionCategory, 'all'>;
  serviceId: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  signs: LocalizedText[];
  focusLine: LocalizedText;
}

export const LIVE_ANNOUNCEMENTS: readonly { id: string; tag: LocalizedText; text: LocalizedText }[] = [
  {
    id: 'global',
    tag: { en: 'WOMEN-ONLY SAFE SPACE', hi: 'केवल महिलाओं के लिए' },
    text: {
      en: '100% private, female-led readings by Astro Bulbul Joshi · Trusted by 4,800+ women & girls across India, UK, USA, UAE & Canada',
      hi: 'एस्ट्रो बुलबुल जोशी द्वारा १००% गोपनीय महिला-से-महिला परामर्श · भारत, लंदन, दुबई, अमेरिका व कनाडा की ४,८००+ महिलाओं का विश्वास',
    },
  },
  {
    id: 'love',
    tag: { en: 'LOVE & MARRIAGE', hi: 'प्रेम व विवाह' },
    text: {
      en: 'Confidential guidance for love marriage approval, partner compatibility & relationship clarity',
      hi: 'प्रेम विवाह सहमति, कुंडली मिलान और रिश्तों में मधुरता हेतु गोपनीय मार्गदर्शन',
    },
  },
  {
    id: 'career',
    tag: { en: 'CAREER & ABROAD', hi: 'करियर व विदेश' },
    text: {
      en: 'Job switch timing, business growth & 9th/12th house foreign travel / visa Yoga analysis',
      hi: 'नौकरी बदलाव, व्यापार वृद्धि और विदेश यात्रा व वीज़ा योग का सटीक विश्लेषण',
    },
  },
  {
    id: 'kundli',
    tag: { en: 'KUNDLI & TAROT', hi: 'कुंडली व टैरो' },
    text: {
      en: 'Complete Parashari Kundli reading, D9 Navamsha & intuitive Tarot when birth time is unknown',
      hi: 'संपूर्ण पाराशरी कुंडली, नवांश विश्लेषण एवं बिना जन्म समय के सटीक टैरो मार्गदर्शन',
    },
  },
  {
    id: 'vastu',
    tag: { en: 'VASTU & NAZAR', hi: 'वास्तु व नज़र रक्षा' },
    text: {
      en: 'No-demolition home & boutique Vastu tips with traditional Nimbu-Mirchi-Koyala protection guidance',
      hi: 'बिना तोड़-फोड़ घर व दुकान वास्तु सुझाव और पारंपरिक नींबू-मिर्च-कोयला सुरक्षा विधि',
    },
  },
] as const;

export const SOLUTION_CATEGORIES: readonly { id: SolutionCategory; label: LocalizedText }[] = [
  { id: 'all', label: { en: 'All Concerns (12)', hi: 'सभी विषय (१२)' } },
  { id: 'love', label: { en: 'Love & Marriage', hi: 'प्रेम व विवाह' } },
  { id: 'family', label: { en: 'Couple & Family', hi: 'दांपत्य व परिवार' } },
  { id: 'career', label: { en: 'Career & Abroad', hi: 'करियर व विदेश' } },
  { id: 'protection', label: { en: 'Dosha & Protection', hi: 'दोष व सुरक्षा' } },
] as const;

export const LIFE_SOLUTIONS: readonly LifeSolutionItem[] = [
  {
    id: 'reconnect-love',
    category: 'love',
    serviceId: 'love-marriage',
    eyebrow: { en: 'Venus & Moon Balance', hi: 'शुक्र व चंद्र संतुलन' },
    title: { en: 'Lost Love & Reconnection Clarity', hi: 'खोए प्रेम व दूरी में स्पष्टता' },
    summary: {
      en: 'When a partner suddenly becomes distant or stops replying, reading Dasha and Venus transits reveals whether healing and reconnection are aligned.',
      hi: 'जब साथी अचानक दूर हो जाए या बातचीत बंद कर दे, तो शुक्र-चंद्र दशा से सही समय और संवाद दिशा समझें।',
    },
    signs: [
      { en: 'Sudden silence, cold replies, or being blocked', hi: 'अचानक बातचीत बंद होना या दूरी बढ़ना' },
      { en: 'Outside influence creating misunderstandings', hi: 'तीसरे व्यक्ति के कारण गलतफहमियाँ' },
      { en: 'Seeking calm, honest closure or reunion timing', hi: 'पुनर्मिलन या मानसिक शांति का सही समय' },
    ],
    focusLine: { en: '5th & 7th House Synastry', hi: 'पंचम व सप्तम भाव मिलान' },
  },
  {
    id: 'love-marriage-approval',
    category: 'love',
    serviceId: 'love-marriage',
    eyebrow: { en: 'Family Harmony', hi: 'पारिवारिक सहमति' },
    title: { en: 'Love Marriage & Parents Approval', hi: 'प्रेम विवाह व परिवार की सहमति' },
    summary: {
      en: 'Gentle timing windows and Guru-Shukra remedies that help families move past hesitation around inter-caste or love marriages peacefully.',
      hi: 'अंतरजातीय या प्रेम विवाह को लेकर माता-पिता की हिचकिचाहट दूर करने हेतु शुभ समय और सरल उपाय।',
    },
    signs: [
      { en: 'Parents hesitating to approve your chosen partner', hi: 'परिवार की ओर से प्रेम विवाह में अस्वीकृति' },
      { en: 'Obstacles over caste, background, or Kundli match', hi: 'जाति, समाज या गुण मिलान की बाधाएँ' },
      { en: 'Repeated delays in fixing the engagement or wedding', hi: 'सगाई या विवाह तिथि तय होने में विलंब' },
    ],
    focusLine: { en: 'Guru–Shukra Marriage Timing', hi: 'गुरु-शुक्र विवाह योग' },
  },
  {
    id: 'marriage-delays',
    category: 'love',
    serviceId: 'vivah-milan',
    eyebrow: { en: 'Manglik & D9 Review', hi: 'मांगलिक व नवांश जांच' },
    title: { en: 'Manglik Dosha & Late Marriage', hi: 'मांगलिक दोष व विवाह में देरी' },
    summary: {
      en: 'Don’t let scary labels stall good matches. A proper Navamsha review often cancels perceived Manglik hurdles and reveals your real marriage window.',
      hi: 'डरावने दोष नामों से न घबराएँ। सही नवांश विश्लेषण से मांगलिक बाधाओं का वास्तविक समाधान और विवाह समय जानें।',
    },
    signs: [
      { en: 'Promising proposals breaking at the final step', hi: 'अच्छे रिश्ते अंतिम समय पर टूट जाना' },
      { en: 'Families worried about Manglik or Nadi Dosha', hi: 'मांगलिक या नाड़ी दोष को लेकर चिंता' },
      { en: 'Delays past expected marriage milestones', hi: 'सही उम्र होने पर भी विवाह योग न बनना' },
    ],
    focusLine: { en: '36-Guna + Navamsha Check', hi: '३६ गुण व नवांश परीक्षण' },
  },
  {
    id: 'husband-wife-peace',
    category: 'family',
    serviceId: 'love-marriage',
    eyebrow: { en: 'Save Marriage · Peace', hi: 'दांपत्य मधुरता' },
    title: { en: 'Husband–Wife Dispute & Trust', hi: 'पति-पत्नी विवाद व आपसी विश्वास' },
    summary: {
      en: 'Recurring arguments, emotional fatigue, or communication gaps soften when both charts are understood with empathy and practical planetary balance.',
      hi: 'रोज़-रोज़ की बहस, तनाव और अविश्वास को शांत करने हेतु संवेदनशील ज्योतिषीय परामर्श एवं सरल उपाय।',
    },
    signs: [
      { en: 'Daily friction over small matters draining peace', hi: 'छोटी बातों पर तनाव व मानसिक अशांति' },
      { en: 'Growing emotional distance or lack of listening', hi: 'संवाद की कमी और भावनात्मक दूरी' },
      { en: 'Fear of separation or unresolved trust wounds', hi: 'अलग होने की चिंता या विश्वास में कमी' },
    ],
    focusLine: { en: '7th House & Moon Cooling', hi: 'सप्तम भाव व चंद्र शांति' },
  },
  {
    id: 'breakup-healing',
    category: 'family',
    serviceId: 'tarot-numerology',
    eyebrow: { en: 'Emotional Healing', hi: 'भावनात्मक संतुलन' },
    title: { en: 'Breakup Recovery & Moving Forward', hi: 'ब्रेकअप तनाव व नई शुरुआत' },
    summary: {
      en: 'A safe, compassionate session combining Tarot insight and Moon transits to help you regain self-worth, calm anxiety, and attract healthier love.',
      hi: 'टैरो और चंद्र गोचर की सहायता से मानसिक तनाव से बाहर निकलने और जीवन में सकारात्मक ऊर्जा लाने का मार्गदर्शन।',
    },
    signs: [
      { en: 'Struggling to sleep or stop overthinking the past', hi: 'पुरानी यादों और ओवरथिंकिंग से परेशानी' },
      { en: 'Unsure whether to wait or move ahead with peace', hi: 'इंतज़ार करें या आगे बढ़ें—इसकी उलझन' },
      { en: 'Wanting fresh confidence for your next chapter', hi: 'आत्मविश्वास और नई शुरुआत की चाह' },
    ],
    focusLine: { en: 'Tarot + Moon Grounding', hi: 'टैरो व चंद्र संतुलन' },
  },
  {
    id: 'in-laws-family',
    category: 'family',
    serviceId: 'nazar-shop-raksha',
    eyebrow: { en: 'Home Harmony', hi: 'गृह सुख व शांति' },
    title: { en: 'In-Laws & Joint Family Discord', hi: 'ससुराल व पारिवारिक सामंजस्य' },
    summary: {
      en: 'Frequent clashes inside a shared home drain everyone’s energy. Aligning household directions, Venus/Moon calm, and boundaries restores warmth.',
      hi: 'परिवार या ससुराल में लगातार तनाव दूर करने हेतु वास्तु संतुलन और सौम्य पारिवारिक शांति उपाय।',
    },
    signs: [
      { en: 'Persistent tension adjusting in a joint family', hi: 'संयुक्त परिवार या ससुराल में तालमेल की कमी' },
      { en: 'Heavy, restless atmosphere inside key rooms', hi: 'घर के भीतर भारीपन व बेचैनी का अनुभव' },
      { en: 'Small conversations escalating into arguments', hi: 'साधारण बातचीत का विवाद में बदल जाना' },
    ],
    focusLine: { en: '4th House & Home Vastu', hi: 'चतुर्थ भाव व गृह वास्तु' },
  },
  {
    id: 'career-promotion',
    category: 'career',
    serviceId: 'kundli-vishleshan',
    eyebrow: { en: '10th House · Saturn–Sun', hi: 'दशम भाव व शनि-सूर्य' },
    title: { en: 'Career, Job Switch & Promotion', hi: 'करियर, नौकरी बदलाव व पदोन्नति' },
    summary: {
      en: 'Know whether to stay, negotiate, pivot industries, or launch independently by reading your 10th house, Dashamsha (D10), and active Dasha.',
      hi: 'दशम भाव, दशमांश (D10) और दशा से जानें कि नौकरी बदलना, पदोन्नति या नया क्षेत्र चुनना कब शुभ है।',
    },
    signs: [
      { en: 'Hard work not matching recognition or salary', hi: 'मेहनत के अनुसार पद या वेतन न मिलना' },
      { en: 'Workplace politics or stalled promotion cycles', hi: 'ऑफिस तनाव या पदोन्नति में बार-बार देरी' },
      { en: 'Unsure when to make a major career switch', hi: 'नौकरी बदलने का सही समय न समझ पाना' },
    ],
    focusLine: { en: 'D10 Dashamsha Timing', hi: 'दशमांश (D10) विश्लेषण' },
  },
  {
    id: 'business-finance',
    category: 'career',
    serviceId: 'career-varshphal',
    eyebrow: { en: 'Wealth & Stability', hi: 'धन योग व व्यापार' },
    title: { en: 'Business Growth & Stuck Money', hi: 'व्यापार वृद्धि व रुका हुआ धन' },
    summary: {
      en: 'Examine 2nd and 11th house wealth yogas alongside boutique/office Vastu to unlock steadier sales, cleaner partnerships, and smarter timing.',
      hi: 'द्वितीय व एकादश भाव के धन योग और कार्यस्थल वास्तु से व्यापार में स्थिरता और लाभ के समय को समझें।',
    },
    signs: [
      { en: 'Slow customer flow or sudden dip in profits', hi: 'ग्राहकों की कमी या व्यापार में अचानक मंदी' },
      { en: 'Delayed client payments or stuck savings', hi: 'पेमेंट अटकना या धन बचत न हो पाना' },
      { en: 'Confusion around partnerships or new launches', hi: 'साझेदारी या नया काम शुरू करने की दुविधा' },
    ],
    focusLine: { en: '2nd/11th House + Vastu', hi: 'धन भाव व व्यापार वास्तु' },
  },
  {
    id: 'foreign-visa',
    category: 'career',
    serviceId: 'kundli-vishleshan',
    eyebrow: { en: '9th & 12th House Yoga', hi: 'विदेश यात्रा योग' },
    title: { en: 'Foreign Travel, Study & Visa/PR', hi: 'विदेश यात्रा, पढ़ाई व वीज़ा/पीआर' },
    summary: {
      en: 'Planning to move to the UK, Canada, USA, Dubai, or Australia? Check your Rahu, 9th & 12th house settlement yogas and favorable application windows.',
      hi: 'यूके, कनाडा, अमेरिका, दुबई या ऑस्ट्रेलिया जाने की योजना? नवम-द्वादश भाव और राहु दशा से शुभ समय जानें।',
    },
    signs: [
      { en: 'Repeated visa delays or file rejections', hi: 'वीज़ा फाइल में देरी या बार-बार रुकावट' },
      { en: 'Planning higher studies, job, or PR abroad', hi: 'विदेश पढ़ाई, नौकरी या बसने की तैयारी' },
      { en: 'Unsure which month favors international moves', hi: 'विदेश आवेदन हेतु शुभ माह की जानकारी' },
    ],
    focusLine: { en: 'Global Relocation Timing', hi: 'विदेश वास व दशा समय' },
  },
  {
    id: 'evil-eye-nazar',
    category: 'protection',
    serviceId: 'nazar-shop-raksha',
    eyebrow: { en: 'Nazar & Space Clearing', hi: 'दृष्टि दोष निवारण' },
    title: { en: 'Evil Eye & Negative Energy Relief', hi: 'बुरी नज़र व नकारात्मक ऊर्जा मुक्ति' },
    summary: {
      en: 'Simple, dignified cleansing practices—including traditional Nimbu-Mirchi-Koyala, camphor-clove dhoop, and rock-salt routines—to keep home & shop light.',
      hi: 'घर और दुकान की ऊर्जा हल्की व सकारात्मक रखने हेतु पारंपरिक नींबू-मिर्च-कोयला, कपूर धूप व नमक जल उपाय।',
    },
    signs: [
      { en: 'Unexplained fatigue or heavy mood at home/shop', hi: 'घर या दुकान में अचानक थकान व भारीपन' },
      { en: 'Good plans stalling right at the final moment', hi: 'बनते-बनते काम अंतिम क्षण में रुक जाना' },
      { en: 'Wanting protective, traditional entrance rituals', hi: 'मुख्य द्वार हेतु सरल पारंपरिक सुरक्षा उपाय' },
    ],
    focusLine: { en: 'Nimbu–Mirchi–Koyala + Dhoop', hi: 'नींबू-मिर्च-कोयला व धूप' },
  },
  {
    id: 'sade-sati-rahu',
    category: 'protection',
    serviceId: 'career-varshphal',
    eyebrow: { en: 'Saturn & Rahu–Ketu', hi: 'शनि साढ़ेसाती व राहु' },
    title: { en: 'Sade Sati, Dhaiya & Mental Stress', hi: 'साढ़ेसाती, ढैय्या व मानसिक तनाव' },
    summary: {
      en: 'Saturn periods aren’t punishments—they are restructuring chapters. Learn your exact phase dates, lessons, and calm grounding habits that turn pressure into progress.',
      hi: 'साढ़ेसाती या राहु काल सज़ा नहीं, बल्कि सीखने का समय है। सही तिथि और शांत उपायों से धैर्य व उन्नति पाएँ।',
    },
    signs: [
      { en: 'Feeling stuck despite putting in sincere effort', hi: 'ईमानदार प्रयास के बाद भी परिणाम धीमे लगना' },
      { en: 'Restlessness, self-doubt, or heavy thoughts', hi: 'मन में बेचैनी, भ्रम या आत्मविश्वास में कमी' },
      { en: 'Wanting clear end-dates for tough transits', hi: 'कठिन गोचर समाप्त होने का सही समय जानना' },
    ],
    focusLine: { en: 'Transit End-Dates & Habits', hi: 'गोचर अवधि व सरल नियम' },
  },
  {
    id: 'complete-life-direction',
    category: 'protection',
    serviceId: 'kundli-vishleshan',
    eyebrow: { en: '1-on-1 Holistic Session', hi: 'संपूर्ण जीवन मार्गदर्शन' },
    title: { en: 'Complete Kundli & Life Direction', hi: 'संपूर्ण कुंडली व जीवन दिशा' },
    summary: {
      en: 'Feeling overwhelmed by multiple crossroads at once? Bring all your questions on love, family, health habits, and career into one calm, unhurried reading.',
      hi: 'जब एक साथ कई प्रश्नों में मन उलझा हो, तो प्रेम, परिवार, करियर व शांति पर एक ही सत्र में स्पष्ट दिशा पाएँ।',
    },
    signs: [
      { en: 'Facing simultaneous choices in love & career', hi: 'प्रेम व करियर के बड़े निर्णय एक साथ आना' },
      { en: 'Wanting a clear 12-month & 5-year map', hi: 'आगामी १ से ५ वर्षों का स्पष्ट रोडमैप' },
      { en: 'Preferring honest, calm, female-led guidance', hi: 'शांत, आत्मीय और गोपनीय मार्गदर्शन की चाह' },
    ],
    focusLine: { en: 'Full 12-House Blueprint', hi: 'द्वादश भाव संपूर्ण समीक्षा' },
  },
] as const;
