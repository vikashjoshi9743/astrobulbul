import type { LocalizedText } from '@/src/types/i18n';

export interface GrahaItem {
  id: string;
  order: number;
  name: LocalizedText;
  sanskrit: string;
  astronomicalRole: LocalizedText;
  deity: LocalizedText;
  day: LocalizedText;
  gemstone: LocalizedText;
  colorHex: string;
  element: LocalizedText;
  beejaMantra: string;
  remedy: LocalizedText;
  description: LocalizedText;
}

export const NAVAGRAHA_LIST: readonly GrahaItem[] = [
  {
    id: 'surya',
    order: 1,
    name: { en: 'Surya (Sun)', hi: 'सूर्य देव' },
    sanskrit: 'सूर्यः',
    astronomicalRole: { en: 'Soul · Atmakaraka · King of Grahas', hi: 'आत्माकारक · ग्रहों के राजा' },
    deity: { en: 'Bhagwan Surya Narayana', hi: 'भगवान सूर्य नारायण' },
    day: { en: 'Ravivar (Sunday)', hi: 'रविवार' },
    gemstone: { en: 'Manikya (Ruby)', hi: 'माणिक्य' },
    colorHex: '#F28C28',
    element: { en: 'Agni (Fire)', hi: 'अग्नि तत्व' },
    beejaMantra: 'ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः',
    remedy: {
      en: 'Offer Arghya water to rising Sun at dawn & chant Aditya Hridaya Stotra.',
      hi: 'प्रातः उगते सूर्य को तांबे के पात्र से अर्घ्य दें एवं आदित्य हृदय स्तोत्र का पाठ करें।',
    },
    description: {
      en: 'Represents vitality, fatherhood, leadership, inner radiance, and righteous dharma.',
      hi: 'तेज, आत्मविश्वास, पिता, नेतृत्व, स्वास्थ्य और सात्विक धर्म का कारक ग्रह।',
    },
  },
  {
    id: 'chandra',
    order: 2,
    name: { en: 'Chandra (Moon)', hi: 'चंद्र देव' },
    sanskrit: 'चन्द्रः',
    astronomicalRole: { en: 'Mind · Manokaraka · Queen of Sky', hi: 'मनोकारक · मन एवं शीतलता के स्वामी' },
    deity: { en: 'Maa Parvati / Bhagwan Shiva', hi: 'माँ गौरी एवं भगवान शिव' },
    day: { en: 'Somavar (Monday)', hi: 'सोमवार' },
    gemstone: { en: 'Moti (Pearl)', hi: 'मोती' },
    colorHex: '#E6EEF8',
    element: { en: 'Jala (Water)', hi: 'जल तत्व' },
    beejaMantra: 'ॐ श्रां श्रीं श्रौं सः चन्द्रमसे नमः',
    remedy: {
      en: 'Perform Shiva Jalabhishek on Mondays & donate white rice or milk.',
      hi: 'सोमवार को शिवलिंग पर जल व दुग्ध अर्पित करें तथा श्वेत अन्न का दान करें।',
    },
    description: {
      en: 'Governs emotional serenity, intuition, motherly grace, memory, and tides of mind.',
      hi: 'मन की शांति, भावनात्मक संतुलन, माता, कल्पना शक्ति और सौम्यता का प्रतीक।',
    },
  },
  {
    id: 'mangala',
    order: 3,
    name: { en: 'Mangala (Mars)', hi: 'मंगल देव' },
    sanskrit: 'मङ्गलः',
    astronomicalRole: { en: 'Courage · Bhoomiputra · Commander', hi: 'साहस · भूमिपुत्र · सेनापति' },
    deity: { en: 'Shri Hanuman / Kartikeya', hi: 'श्री हनुमान एवं कार्तिकेय' },
    day: { en: 'Mangalvar (Tuesday)', hi: 'मंगलवार' },
    gemstone: { en: 'Moonga (Red Coral)', hi: 'मूंगा' },
    colorHex: '#E05A47',
    element: { en: 'Agni (Fire)', hi: 'अग्नि तत्व' },
    beejaMantra: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः',
    remedy: {
      en: 'Recite Hanuman Chalisa & Sundarkand on Tuesdays; offer sindoor & red flowers.',
      hi: 'मंगलवार को हनुमान चालीसा व सुंदरकांड का पाठ करें तथा लाल पुष्प अर्पित करें।',
    },
    description: {
      en: 'Bestows disciplined willpower, physical vitality, protection, land, and fearless action.',
      hi: 'पराक्रम, ऊर्जा, धैर्य, भूमि-संपत्ति और निर्भीक संकल्प शक्ति प्रदान करने वाले ग्रह।',
    },
  },
  {
    id: 'budha',
    order: 4,
    name: { en: 'Budha (Mercury)', hi: 'बुध देव' },
    sanskrit: 'बुधः',
    astronomicalRole: { en: 'Intellect · Buddhi · Prince of Grahas', hi: 'बुद्धि · वाणी · व्यापार के कारक' },
    deity: { en: 'Bhagwan Vishnu / Shri Ganesha', hi: 'भगवान विष्णु एवं श्री गणेश' },
    day: { en: 'Budhavar (Wednesday)', hi: 'बुधवार' },
    gemstone: { en: 'Panna (Emerald)', hi: 'पन्ना' },
    colorHex: '#48C78E',
    element: { en: 'Prithvi (Earth)', hi: 'पृथ्वी तत्व' },
    beejaMantra: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः',
    remedy: {
      en: 'Offer Durva grass to Shri Ganesha on Wednesdays & feed green fodder to cows.',
      hi: 'बुधवार को श्री गणेश को दूर्वा अर्पित करें एवं गौमाता को हरा चारा खिलाएँ।',
    },
    description: {
      en: 'Rules analytical wisdom, articulate speech, mathematics, commerce, and adaptability.',
      hi: 'तर्कशक्ति, मधुर वाणी, गणित, शिक्षा, लेखन और व्यापारिक कौशल का स्वामी।',
    },
  },
  {
    id: 'guru',
    order: 5,
    name: { en: 'Guru (Jupiter)', hi: 'देवगुरु बृहस्पति' },
    sanskrit: 'बृहस्पतिः',
    astronomicalRole: { en: 'Wisdom · Devaguru · Great Benefic', hi: 'ज्ञान · देवगुरु · सौभाग्य दाता' },
    deity: { en: 'Bhagwan Brihaspati / Dakshinamurthy', hi: 'भगवान बृहस्पति एवं श्री विष्णु' },
    day: { en: 'Guruvar (Thursday)', hi: 'गुरुवार' },
    gemstone: { en: 'Pukhraj (Yellow Sapphire)', hi: 'पुखराज' },
    colorHex: '#D6AD62',
    element: { en: 'Akasha (Ether)', hi: 'आकाश तत्व' },
    beejaMantra: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः',
    remedy: {
      en: 'Worship Lord Vishnu with yellow flowers & apply saffron/turmeric tilak on Thursdays.',
      hi: 'गुरुवार को भगवान विष्णु को पीले पुष्प अर्पित करें व केसर/हल्दी का तिलक लगाएँ।',
    },
    description: {
      en: 'Signifies Vedic knowledge, spiritual grace, prosperity, mentors, children, and Dharma.',
      hi: 'वेद ज्ञान, आध्यात्मिक उन्नति, संतान सुख, समृद्धि और शुभ विवेक के प्रदाता।',
    },
  },
  {
    id: 'shukra',
    order: 6,
    name: { en: 'Shukra (Venus)', hi: 'शुक्र देव' },
    sanskrit: 'शुक्रः',
    astronomicalRole: { en: 'Harmony · Aesthetics · Love & Grace', hi: 'सौंदर्य · कला · ऐश्वर्य के स्वामी' },
    deity: { en: 'Maa Lakshmi', hi: 'माँ महालक्ष्मी' },
    day: { en: 'Shukravar (Friday)', hi: 'शुक्रवार' },
    gemstone: { en: 'Heera / Opal (Diamond)', hi: 'हीरा / ओपल' },
    colorHex: '#F3D2E2',
    element: { en: 'Jala (Water)', hi: 'जल तत्व' },
    beejaMantra: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः',
    remedy: {
      en: 'Recite Shri Suktam & light a ghee diya before Maa Lakshmi on Fridays.',
      hi: 'शुक्रवार को माँ लक्ष्मी के समक्ष घी का दीपक जलाएँ व श्री सूक्त का पाठ करें।',
    },
    description: {
      en: 'Governs devotion, sacred arts, marital harmony, abundance, music, and refinement.',
      hi: 'प्रेम, दांपत्य सुख, कला, संगीत, वैभव और जीवन के माधुर्य के कारक ग्रह।',
    },
  },
  {
    id: 'shani',
    order: 7,
    name: { en: 'Shani (Saturn)', hi: 'शनि देव' },
    sanskrit: 'शनिः',
    astronomicalRole: { en: 'Karma · Nyayadhish · Lord of Time', hi: 'कर्मफल दाता · न्यायाधीश' },
    deity: { en: 'Bhagwan Shani / Bhairava', hi: 'भगवान शनिदेव एवं हनुमान जी' },
    day: { en: 'Shanivar (Saturday)', hi: 'शनिवार' },
    gemstone: { en: 'Neelam (Blue Sapphire)', hi: 'नीलम' },
    colorHex: '#68B9FF',
    element: { en: 'Vayu (Air)', hi: 'वायु तत्व' },
    beejaMantra: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः',
    remedy: {
      en: 'Light a sesame oil diya under a Peepal tree on Saturdays & serve the needy.',
      hi: 'शनिवार को पीपल वृक्ष के नीचे तिल के तेल का दीपक जलाएँ एवं असहायों की सेवा करें।',
    },
    description: {
      en: 'Teaches patience, humility, endurance, truthful karma, and lasting spiritual discipline.',
      hi: 'परिश्रम, अनुशासन, न्याय, धैर्य और कर्म के सत्य फल प्रदान करने वाले देव।',
    },
  },
  {
    id: 'rahu',
    order: 8,
    name: { en: 'Rahu (North Lunar Node)', hi: 'राहु देव' },
    sanskrit: 'राहुः',
    astronomicalRole: { en: 'Ascending Lunar Node · Shadow Force', hi: 'उत्तरी चंद्र पात · छाया ग्रह' },
    deity: { en: 'Maa Saraswati / Maa Durga', hi: 'माँ सरस्वती एवं माँ दुर्गा' },
    day: { en: 'Shanivar / Budhavar', hi: 'शनिवार / बुधवार' },
    gemstone: { en: 'Gomed (Hessonite)', hi: 'गोमेद' },
    colorHex: '#8E7BFF',
    element: { en: 'Vayu (Air)', hi: 'वायु तत्व' },
    beejaMantra: 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः',
    remedy: {
      en: 'Chant Durga Kavach or Shiva Panchakshari & practice grounded meditation.',
      hi: 'माँ दुर्गा कवच अथवा शिव पंचाक्षरी मंत्र का जप करें व ध्यान का अभ्यास करें।',
    },
    description: {
      en: 'Awakens worldly ambition, innovation, deep inquiry, and mastery over illusion (Maya).',
      hi: 'गहन शोध, महत्वाकांक्षा, नवीन दृष्टि और माया के पार जाने की चेतना का संकेत।',
    },
  },
  {
    id: 'ketu',
    order: 9,
    name: { en: 'Ketu (South Lunar Node)', hi: 'केतु देव' },
    sanskrit: 'केतुः',
    astronomicalRole: { en: 'Descending Lunar Node · Mokshakaraka', hi: 'दक्षिणी चंद्र पात · मोक्ष कारक' },
    deity: { en: 'Shri Ganesha / Matsya Avatara', hi: 'श्री गणेश एवं मत्स्य अवतार' },
    day: { en: 'Mangalvar / Guruvar', hi: 'मंगलवार / गुरुवार' },
    gemstone: { en: 'Lahsunia (Cat’s Eye)', hi: 'लहसुनिया' },
    colorHex: '#B69564',
    element: { en: 'Agni (Fire)', hi: 'अग्नि तत्व' },
    beejaMantra: 'ॐ स्रां स्रीं स्रौं सः केतवे नमः',
    remedy: {
      en: 'Worship Lord Ganesha with Atharvashirsha & offer food to dogs/stray animals.',
      hi: 'गणपति अथर्वशीर्ष का पाठ करें एवं श्वान व जीव-जंतुओं को भोजन कराएँ।',
    },
    description: {
      en: 'Guides inner detachment, mystical insight, ancestral wisdom, and spiritual liberation.',
      hi: 'वैराग्य, अंतर्दृष्टि, आध्यात्मिक जागृति और मोक्ष मार्ग की ओर अग्रसर करने वाले ग्रह।',
    },
  },
] as const;
