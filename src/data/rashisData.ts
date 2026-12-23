import type { LocalizedText } from '@/src/types/i18n';

export type RashiElement = 'fire' | 'earth' | 'air' | 'water';

export interface RashiItem {
  id: string;
  number: number;
  symbol: string;
  name: LocalizedText;
  sanskrit: string;
  element: RashiElement;
  elementLabel: LocalizedText;
  modality: LocalizedText;
  ruler: LocalizedText;
  luckyDay: LocalizedText;
  luckyColor: LocalizedText;
  essence: LocalizedText;
}

export const RASHIS_LIST: readonly RashiItem[] = [
  {
    id: 'mesha',
    number: 1,
    symbol: '♈',
    name: { en: 'Mesha (Aries)', hi: 'मेष' },
    sanskrit: 'मेषः',
    element: 'fire',
    elementLabel: { en: 'Agni (Fire)', hi: 'अग्नि' },
    modality: { en: 'Chara (Movable)', hi: 'चर' },
    ruler: { en: 'Mangala (Mars)', hi: 'मंगल' },
    luckyDay: { en: 'Tuesday', hi: 'मंगलवार' },
    luckyColor: { en: 'Crimson & Saffron', hi: 'लाल व केसरिया' },
    essence: {
      en: 'Dynamic pioneer spirit driven by courage, initiative, and solar vitality.',
      hi: 'साहस, नेतृत्व, नई शुरुआत और प्रबल जीवन ऊर्जा से परिपूर्ण राशि।',
    },
  },
  {
    id: 'vrishabha',
    number: 2,
    symbol: '♉',
    name: { en: 'Vrishabha (Taurus)', hi: 'वृषभ' },
    sanskrit: 'वृषभः',
    element: 'earth',
    elementLabel: { en: 'Prithvi (Earth)', hi: 'पृथ्वी' },
    modality: { en: 'Sthira (Fixed)', hi: 'स्थिर' },
    ruler: { en: 'Shukra (Venus)', hi: 'शुक्र' },
    luckyDay: { en: 'Friday', hi: 'शुक्रवार' },
    luckyColor: { en: 'Ivory & Emerald', hi: 'श्वेत व पन्ना' },
    essence: {
      en: 'Steadfast devotion, artistic grace, material stability, and patient strength.',
      hi: 'स्थिरता, कला प्रेम, धैर्य, समृद्धि और शांत संकल्प की प्रतीक राशि।',
    },
  },
  {
    id: 'mithuna',
    number: 3,
    symbol: '♊',
    name: { en: 'Mithuna (Gemini)', hi: 'मिथुन' },
    sanskrit: 'मिथुनः',
    element: 'air',
    elementLabel: { en: 'Vayu (Air)', hi: 'वायु' },
    modality: { en: 'Dwiswabhava (Dual)', hi: 'द्विस्वभाव' },
    ruler: { en: 'Budha (Mercury)', hi: 'बुध' },
    luckyDay: { en: 'Wednesday', hi: 'बुधवार' },
    luckyColor: { en: 'Emerald Green', hi: 'हरा' },
    essence: {
      en: 'Curious intellect, eloquent expression, swift learning, and joyful duality.',
      hi: 'जिज्ञासा, मधुर संवाद, तीव्र बुद्धि और बहुमुखी प्रतिभा की राशि।',
    },
  },
  {
    id: 'karka',
    number: 4,
    symbol: '♋',
    name: { en: 'Karka (Cancer)', hi: 'कर्क' },
    sanskrit: 'कर्कः',
    element: 'water',
    elementLabel: { en: 'Jala (Water)', hi: 'जल' },
    modality: { en: 'Chara (Movable)', hi: 'चर' },
    ruler: { en: 'Chandra (Moon)', hi: 'चंद्र' },
    luckyDay: { en: 'Monday', hi: 'सोमवार' },
    luckyColor: { en: 'Pearl White & Silver', hi: 'मोती श्वेत व चाँदी' },
    essence: {
      en: 'Nurturing heart, deep devotion, protective empathy, and lunar intuition.',
      hi: 'संवेदनशील हृदय, मातृत्व भाव, भक्ति और गहन अंतर्ज्ञान से युक्त राशि।',
    },
  },
  {
    id: 'simha',
    number: 5,
    symbol: '♌',
    name: { en: 'Simha (Leo)', hi: 'सिंह' },
    sanskrit: 'सिंहः',
    element: 'fire',
    elementLabel: { en: 'Agni (Fire)', hi: 'अग्नि' },
    modality: { en: 'Sthira (Fixed)', hi: 'स्थिर' },
    ruler: { en: 'Surya (Sun)', hi: 'सूर्य' },
    luckyDay: { en: 'Sunday', hi: 'रविवार' },
    luckyColor: { en: 'Divine Gold & Copper', hi: 'स्वर्ण व ताम्र' },
    essence: {
      en: 'Royal dignity, generous heart, radiant dharma, and creative authority.',
      hi: 'राजसी गौरव, उदार हृदय, आत्मतेज और धर्मनिष्ठ नेतृत्व की राशि।',
    },
  },
  {
    id: 'kanya',
    number: 6,
    symbol: '♍',
    name: { en: 'Kanya (Virgo)', hi: 'कन्या' },
    sanskrit: 'कन्या',
    element: 'earth',
    elementLabel: { en: 'Prithvi (Earth)', hi: 'पृथ्वी' },
    modality: { en: 'Dwiswabhava (Dual)', hi: 'द्विस्वभाव' },
    ruler: { en: 'Budha (Mercury)', hi: 'बुध' },
    luckyDay: { en: 'Wednesday', hi: 'बुधवार' },
    luckyColor: { en: 'Moss Green & Gold', hi: 'हल्का हरा व स्वर्ण' },
    essence: {
      en: 'Discernment, service-oriented wisdom, purity of craft, and healing precision.',
      hi: 'विवेक, सेवा भाव, सूक्ष्म विश्लेषण और निपुण कार्यशैली का प्रतीक।',
    },
  },
  {
    id: 'tula',
    number: 7,
    symbol: '♎',
    name: { en: 'Tula (Libra)', hi: 'तुला' },
    sanskrit: 'तुला',
    element: 'air',
    elementLabel: { en: 'Vayu (Air)', hi: 'वायु' },
    modality: { en: 'Chara (Movable)', hi: 'चर' },
    ruler: { en: 'Shukra (Venus)', hi: 'शुक्र' },
    luckyDay: { en: 'Friday', hi: 'शुक्रवार' },
    luckyColor: { en: 'Celestial Blue & Cream', hi: 'आसमानी व क्रीम' },
    essence: {
      en: 'Sacred balance, diplomacy, justice, refinement, and harmonious partnership.',
      hi: 'संतुलन, न्यायप्रियता, सौंदर्य बोध और सौहार्दपूर्ण संबंधों की राशि।',
    },
  },
  {
    id: 'vrishchika',
    number: 8,
    symbol: '♏',
    name: { en: 'Vrishchika (Scorpio)', hi: 'वृश्चिक' },
    sanskrit: 'वृश्चिकः',
    element: 'water',
    elementLabel: { en: 'Jala (Water)', hi: 'जल' },
    modality: { en: 'Sthira (Fixed)', hi: 'स्थिर' },
    ruler: { en: 'Mangala (Mars)', hi: 'मंगल' },
    luckyDay: { en: 'Tuesday', hi: 'मंगलवार' },
    luckyColor: { en: 'Deep Maroon & Coral', hi: 'गहरा लाल व सिंदूरी' },
    essence: {
      en: 'Transformative depth, tantric/mystical insight, resilience, and quiet power.',
      hi: 'गहन रहस्यवाद, आंतरिक रूपांतरण, अदम्य इच्छाशक्ति और निष्ठा की राशि।',
    },
  },
  {
    id: 'dhanu',
    number: 9,
    symbol: '♐',
    name: { en: 'Dhanu (Sagittarius)', hi: 'धनु' },
    sanskrit: 'धनुः',
    element: 'fire',
    elementLabel: { en: 'Agni (Fire)', hi: 'अग्नि' },
    modality: { en: 'Dwiswabhava (Dual)', hi: 'द्विस्वभाव' },
    ruler: { en: 'Guru (Jupiter)', hi: 'गुरु' },
    luckyDay: { en: 'Thursday', hi: 'गुरुवार' },
    luckyColor: { en: 'Saffron & Turmeric Yellow', hi: 'केसरिया व पीला' },
    essence: {
      en: 'Philosophical seeker, archer of truth, optimism, pilgrimage, and higher Dharma.',
      hi: 'सत्य की खोज, धर्मनिष्ठा, गुरु कृपा, उच्च ज्ञान और तीर्थ यात्रा की राशि।',
    },
  },
  {
    id: 'makara',
    number: 10,
    symbol: '♑',
    name: { en: 'Makara (Capricorn)', hi: 'मकर' },
    sanskrit: 'मकरः',
    element: 'earth',
    elementLabel: { en: 'Prithvi (Earth)', hi: 'पृथ्वी' },
    modality: { en: 'Chara (Movable)', hi: 'चर' },
    ruler: { en: 'Shani (Saturn)', hi: 'शनि' },
    luckyDay: { en: 'Saturday', hi: 'शनिवार' },
    luckyColor: { en: 'Deep Navy & Indigo', hi: 'गहरा नीला' },
    essence: {
      en: 'Mountain-like perseverance, karmic responsibility, structure, and timeless mastery.',
      hi: 'कठोर परिश्रम, कर्मठता, उत्तरदायित्व और दीर्घकालिक सिद्धि की राशि।',
    },
  },
  {
    id: 'kumbha',
    number: 11,
    symbol: '♒',
    name: { en: 'Kumbha (Aquarius)', hi: 'कुंभ' },
    sanskrit: 'कुम्भः',
    element: 'air',
    elementLabel: { en: 'Vayu (Air)', hi: 'वायु' },
    modality: { en: 'Sthira (Fixed)', hi: 'स्थिर' },
    ruler: { en: 'Shani (Saturn)', hi: 'शनि' },
    luckyDay: { en: 'Saturday', hi: 'शनिवार' },
    luckyColor: { en: 'Electric Sapphire & Violet', hi: 'नीलम व बैंगनी' },
    essence: {
      en: 'Universal vessel of wisdom, humanitarian service, detachment, and cosmic vision.',
      hi: 'विश्व कल्याण, आध्यात्मिक चिंतन, सेवा और दूरदर्शी चेतना का प्रतीक कुंभ।',
    },
  },
  {
    id: 'meena',
    number: 12,
    symbol: '♓',
    name: { en: 'Meena (Pisces)', hi: 'मीन' },
    sanskrit: 'मीनः',
    element: 'water',
    elementLabel: { en: 'Jala (Water)', hi: 'जल' },
    modality: { en: 'Dwiswabhava (Dual)', hi: 'द्विस्वभाव' },
    ruler: { en: 'Guru (Jupiter)', hi: 'गुरु' },
    luckyDay: { en: 'Thursday', hi: 'गुरुवार' },
    luckyColor: { en: 'Saffron Gold & Sea Blue', hi: 'स्वर्ण व समुद्री नीला' },
    essence: {
      en: 'Oceanic compassion, mystical surrender, meditation, and the twelfth house of Moksha.',
      hi: 'करुणा, भक्ति, ध्यान, कल्पनाशीलता और मोक्ष के अंतिम सोपान की राशि।',
    },
  },
] as const;
