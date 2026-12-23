import type { LocalizedText } from '@/src/types/i18n';

export interface AstrologySpecialtyItem {
  id: string;
  name: LocalizedText;
  sanskritTitle: string;
  imagePath: string;
  summary: LocalizedText;
  focusArea: LocalizedText;
  sessionMeta: LocalizedText;
  highlights: LocalizedText[];
}

export interface SacredPoojaPathItem {
  id: string;
  title: LocalizedText;
  sanskritHeader: string;
  verses: string[];
  meaning: LocalizedText;
  benefit: LocalizedText;
}

/**
 * Pure Astrology Specialties — Zero Deity/God Photos.
 * Every slot uses warm-cream editorial photography aligned with the female astrologer brand.
 */
export const ASTROLOGY_SPECIALTIES_LIST: readonly AstrologySpecialtyItem[] = [
  {
    id: 'kundli',
    name: { en: 'Janma Kundli Reading', hi: 'जन्म कुंडली विश्लेषण' },
    sanskritTitle: 'लग्न · नवांश · दशा विचार',
    imagePath: '/src/assets/images/astrology_kundli_reading_1797829809676.webp',
    summary: {
      en: 'Deep Parashari analysis of your Lagna, Moon sign, D9 Navamsha, and Vimshottari Dasha timeline for lifelong clarity.',
      hi: 'लग्न, चंद्र राशि, नवांश कुंडली और विंशोत्तरी दशा का सूक्ष्म अध्ययन—जीवन की दिशा, योग और सही समय जानने हेतु।',
    },
    focusArea: { en: 'Life Path & Timing', hi: 'जीवन दिशा व समय' },
    sessionMeta: { en: '45 min · Video / Call', hi: '४५ मिनट · वीडियो / कॉल' },
    highlights: [
      { en: '12-house planetary strength & Yogas', hi: 'द्वादश भाव बल एवं प्रमुख राजयोग' },
      { en: 'Upcoming 5-year Dasha & Gochar forecast', hi: 'आगामी ५ वर्षों की दशा व गोचर फलकथन' },
    ],
  },
  {
    id: 'love-marriage',
    name: { en: 'Love & Marriage Guidance', hi: 'प्रेम विवाह व दांपत्य मिलान' },
    sanskritTitle: 'शुक्र · सप्तम भाव · अष्टकूट',
    imagePath: '/src/assets/images/relationship_coach_portrait_1797591113503.webp',
    summary: {
      en: 'Compassionate guidance for love marriage approval, 36-Guna Ashtakoota matching, Manglik balance, and relationship harmony.',
      hi: 'प्रेम विवाह सहमति, ३६ गुण अष्टकूट मिलान, मांगलिक संतुलन और पारिवारिक सामंजस्य हेतु संवेदनशील मार्गदर्शन।',
    },
    focusArea: { en: 'Love & Compatibility', hi: 'प्रेम व सामंजस्य' },
    sessionMeta: { en: '40 min · Confidential', hi: '४० मिनट · गोपनीय' },
    highlights: [
      { en: '5th & 7th house Venus-Jupiter synastry', hi: 'शुक्र-गुरु व पंचम-सप्तम भाव मिलान' },
      { en: 'Gentle remedies for delays & family peace', hi: 'विवाह विलंब व कुटुंब सुख के सरल उपाय' },
    ],
  },
  {
    id: 'tarot-numerology',
    name: { en: 'Tarot & Numerology', hi: 'टैरो कार्ड व अंक ज्योतिष' },
    sanskritTitle: 'अंक विद्या · अंतर्ज्ञान',
    imagePath: '/src/assets/images/astrology_tarot_numerology_1797829811116.webp',
    summary: {
      en: 'Intuitive celestial card spreads paired with Lo Shu Grid numerology, lucky dates, and name-spelling alignment.',
      hi: 'सटीक टैरो मार्गदर्शन, लो शू ग्रिड अंकज्योतिष, भाग्यशाली तिथियाँ और नाम सुधार परामर्श।',
    },
    focusArea: { en: 'Intuition & Numbers', hi: 'अंक व अंतर्ज्ञान' },
    sessionMeta: { en: '30 min · Live Spread', hi: '३० मिनट · लाइव सत्र' },
    highlights: [
      { en: 'Birth & destiny number vibration audit', hi: 'मूलांक एवं भाग्यांक का संतुलन परीक्षण' },
      { en: 'Clear answers for immediate life decisions', hi: 'तत्काल निर्णयों हेतु स्पष्ट मार्गदर्शन' },
    ],
  },
  {
    id: 'vastu',
    name: { en: 'Vastu & Home Harmony', hi: 'वास्तु शास्त्र व ऊर्जा संतुलन' },
    sanskritTitle: 'दिशा · पञ्चतत्व · गृह सुख',
    imagePath: '/src/assets/images/astrology_vastu_harmony_1797829810535.webp',
    summary: {
      en: 'Practical, no-demolition Vastu tips for homes, bedrooms, shops, and workspaces to welcome peace and prosperity.',
      hi: 'बिना किसी तोड़-फोड़ के घर, दुकान और कार्यस्थल की दिशा व ऊर्जा संतुलन हेतु सरल वास्तु उपाय।',
    },
    focusArea: { en: 'Space & Energy', hi: 'दिशा व गृह ऊर्जा' },
    sessionMeta: { en: '45 min · Floor Plan', hi: '४५ मिनट · नक्शा समीक्षा' },
    highlights: [
      { en: 'Entrance, kitchen & bedroom alignment', hi: 'मुख्य द्वार, रसोई व शयनकक्ष दिशा जांच' },
      { en: 'Non-structural balance & Nazar remedies', hi: 'सरल सजावट व सकारात्मक ऊर्जा उपाय' },
    ],
  },
  {
    id: 'navagraha-muhurta',
    name: { en: 'Transits & Muhurta', hi: 'ग्रह गोचर व शुभ मुहूर्त' },
    sanskritTitle: 'गोचर · साढ़ेसाती · मुहूर्त',
    imagePath: '/src/assets/images/banner_navagraha_wheel_1797595529738.webp',
    summary: {
      en: 'Track Sade Sati, Rahu-Ketu shifts, career switches, and select auspicious Muhurta dates for weddings, travel, or business.',
      hi: 'शनि साढ़ेसाती, राहु-केतु गोचर, करियर बदलाव और विवाह या व्यवसाय आरंभ के लिए शुभ मुहूर्त का चयन।',
    },
    focusArea: { en: 'Planets & Timing', hi: 'ग्रह चाल व मुहूर्त' },
    sessionMeta: { en: '30 min · Report + Call', hi: '३० मिनट · रिपोर्ट व कॉल' },
    highlights: [
      { en: 'Personalized Sade Sati & Dhaiya guidance', hi: 'साढ़ेसाती व ढैय्या हेतु शांतिपूर्ण उपाय' },
      { en: 'Shubh Muhurta for launches & ceremonies', hi: 'शुभ कार्य एवं संस्कार हेतु सटीक तिथि' },
    ],
  },
] as const;

export const ASTROLOGY_BANNER_IMAGE = '/src/assets/images/astrology_kundli_reading_1797829809676.webp';
export { FEMALE_ASTROLOGER_PORTRAIT } from '@/src/lib/brandAssets';

/**
 * Simple Mantras & Planetary Remedies (text-only editorial cards, no god photos)
 */
export const SACRED_POOJA_PATHS: readonly SacredPoojaPathItem[] = [
  {
    id: 'gayatri',
    title: { en: 'Surya & Clarity Mantra (Gayatri)', hi: 'सूर्य बल एवं गायत्री मंत्र' },
    sanskritHeader: 'सूर्य उपाय · एकाग्रता एवं आत्मविश्वास',
    verses: [
      'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं',
      'भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्॥',
    ],
    meaning: {
      en: 'Meditating on the radiant solar principle strengthens decision-making, inner confidence, and positive leadership.',
      hi: 'सविता देव के प्रकाश का ध्यान करने से आत्मविश्वास, निर्णय क्षमता और मानसिक स्पष्टता बढ़ती है।',
    },
    benefit: {
      en: 'Recommended for weak Surya, career fog, or morning grounding (11 or 21 times at sunrise).',
      hi: 'प्रातः सूर्योदय पर ११ या २१ बार जप—करियर में स्पष्टता और सकारात्मक ऊर्जा हेतु।',
    },
  },
  {
    id: 'chandra-peace',
    title: { en: 'Chandra Calmness & Emotional Balance', hi: 'चंद्र शांति एवं मानसिक संतुलन मंत्र' },
    sanskritHeader: 'चंद्र उपाय · मन की स्थिरता एवं नींद',
    verses: [
      'ॐ श्रां श्रीं श्रौं सः चन्द्रमसे नमः॥',
      'दधिशङ्खतुषाराभं क्षीरोदार्णवसम्भवम्।',
    ],
    meaning: {
      en: 'Calms restless thoughts, emotional overwhelm, and relationship sensitivity during heavy Moon transits.',
      hi: 'मन की चंचलता, तनाव और संबंधों में भावनात्मक उतार-चढ़ाव को शांत करने हेतु सौम्य मंत्र।',
    },
    benefit: {
      en: 'Best practiced on Monday evenings with calm breathing and a glass of clean water.',
      hi: 'सोमवार संध्या समय शांत मन से जप—मानसिक शांति एवं सुखद निद्रा हेतु।',
    },
  },
  {
    id: 'shukra-harmony',
    title: { en: 'Shukra Love & Harmony Mantra', hi: 'शुक्र ग्रह एवं दांपत्य मधुरता मंत्र' },
    sanskritHeader: 'शुक्र उपाय · प्रेम विवाह एवं सौभाग्य',
    verses: [
      'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः॥',
      'हिमकुन्दमृणालाभं दैत्यानां परमं गुरुम्।',
    ],
    meaning: {
      en: 'Harmonizes Venusian energy in the birth chart for mutual respect, attraction, marital warmth, and creative grace.',
      hi: 'जन्म कुंडली में शुक्र को संतुलित कर प्रेम संबंधों में सम्मान, विश्वास और दांपत्य सुख बढ़ाता है।',
    },
    benefit: {
      en: 'Suggested on Fridays alongside wearing clean pastel/ivory attire and practicing kindness.',
      hi: 'शुक्रवार को प्रातः जप एवं सात्विक दान—प्रेम विवाह और संबंध मधुरता हेतु।',
    },
  },
  {
    id: 'shanti-path',
    title: { en: 'Daily Positive Intention (Shanti Path)', hi: 'दैनिक कल्याण एवं शांति पाठ' },
    sanskritHeader: 'शांति मंत्र · गृह सुख एवं सकारात्मकता',
    verses: [
      'ॐ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः।',
      'सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत्। ॐ शान्तिः शान्तिः शान्तिः॥',
    ],
    meaning: {
      en: 'May every person experience joy, good health, and auspicious clarity; let calm peace fill the home.',
      hi: 'सभी सुखी हों, सभी स्वस्थ रहें, सभी का कल्याण हो और घर में सदैव शांति का वास रहे।',
    },
    benefit: {
      en: 'A gentle closing affirmation after every astrology session, journaling, or evening reflection.',
      hi: 'प्रत्येक ज्योतिष परामर्श और संध्या चिंतन के उपरांत मन व घर की शुद्धि हेतु पावन पाठ।',
    },
  },
] as const;
