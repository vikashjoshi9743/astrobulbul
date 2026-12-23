import type { LocalizedText, ModulePreviewSpec } from '@/src/types/i18n';
import { ROUTES } from '@/src/lib/routes';

export interface SiteCopy {
  brand: {
    name: string;
    sanskritName: string;
    tagline: LocalizedText;
  };
  languageToggle: {
    ariaLabel: LocalizedText;
    englishLabel: string;
    hindiLabel: string;
  };
  nav: {
    openMenu: LocalizedText;
    closeMenu: LocalizedText;
    primaryNavAria: LocalizedText;
  };
  hero: {
    invocation: string;
    kicker: LocalizedText;
    heading: LocalizedText;
    subtitle: LocalizedText;
    primaryCta: LocalizedText;
    secondaryCta: LocalizedText;
    scrollLabel: LocalizedText;
    stageLabel: LocalizedText;
    stageSubLabel: LocalizedText;
    stagePhaseNote: LocalizedText;
  };
  foundations: {
    kicker: LocalizedText;
    heading: LocalizedText;
    subtitle: LocalizedText;
    exploreAction: LocalizedText;
  };
  footer: {
    navigationHeading: LocalizedText;
    traditionHeading: LocalizedText;
    traditionNote: LocalizedText;
    languageNote: LocalizedText;
    copyright: LocalizedText;
    architectureNote: LocalizedText;
  };
  notFound: {
    code: string;
    sanskrit: string;
    title: LocalizedText;
    description: LocalizedText;
    returnHome: LocalizedText;
  };
  placeholderUi: {
    phaseBadge: LocalizedText;
    roadmapTitle: LocalizedText;
    backHome: LocalizedText;
    exploreNext: LocalizedText;
  };
}

export const SITE_COPY: SiteCopy = {
  brand: {
    name: 'DIVINE UNIVERSE',
    sanskritName: 'दिव्य ब्रह्माण्ड',
    tagline: {
      en: 'Woman-to-woman Vedic astrology sanctuary for love marriage, emotional clarity, career & abroad guidance across India & worldwide.',
      hi: 'प्रेम विवाह, मन की शांति, करियर व विदेश मार्गदर्शन हेतु महिलाओं व युवतियों का शांत, गोपनीय वैदिक ज्योतिष मंच।',
    },
  },
  languageToggle: {
    ariaLabel: {
      en: 'Switch language between English and Hindi',
      hi: 'अंग्रेजी और हिंदी के बीच भाषा बदलें',
    },
    englishLabel: 'EN',
    hindiLabel: 'हिन्दी',
  },
  nav: {
    openMenu: {
      en: 'Open navigation menu',
      hi: 'नेविगेशन मेनू खोलें',
    },
    closeMenu: {
      en: 'Close navigation menu',
      hi: 'नेविगेशन मेनू बंद करें',
    },
    primaryNavAria: {
      en: 'Primary navigation',
      hi: 'मुख्य नेविगेशन',
    },
  },
  hero: {
    invocation: 'ॐ भूर्भुवः स्वः · ज्योतिषं वेदानां चक्षुः',
    kicker: {
      en: 'A Living Universe of Vedic Astrology & Sanatan Spirituality',
      hi: 'वैदिक ज्योतिष एवं सनातन अध्यात्म का जीवंत ब्रह्माण्ड',
    },
    heading: {
      en: 'Discover the Divine Science of Vedic Astrology',
      hi: 'वैदिक ज्योतिष के दिव्य ज्ञान को जानें',
    },
    subtitle: {
      en: 'Explore the mysteries of the universe, Navagraha, Nakshatra and Sanatan wisdom.',
      hi: 'ब्रह्मांड, नवग्रह, नक्षत्र और सनातन ज्ञान के रहस्यों को जानें।',
    },
    primaryCta: {
      en: 'Explore Universe',
      hi: 'ब्रह्मांड का अन्वेषण करें',
    },
    secondaryCta: {
      en: 'Discover Astrology',
      hi: 'ज्योतिष को जानें',
    },
    scrollLabel: {
      en: 'Scroll to cosmic foundations',
      hi: 'ब्रह्मांडीय आधार देखने के लिए स्क्रॉल करें',
    },
    stageLabel: {
      en: 'Bhumandala · Celestial Sphere',
      hi: 'भूमंडल · खगोलीय गोलक',
    },
    stageSubLabel: {
      en: '23.44° Axial Calibration · 27 Nakshatra Arcs',
      hi: '२३.४४° अक्षीय विन्यास · २७ नक्षत्र खंड',
    },
    stagePhaseNote: {
      en: 'Viewport prepared for Phase 2 Three.js orbital scene',
      hi: 'द्वितीय चरण के थ्री-डी खगोलीय दृश्य हेतु तैयार क्षेत्र',
    },
  },
  foundations: {
    kicker: {
      en: 'Sacred Cosmic Architecture',
      hi: 'पवित्र ब्रह्मांडीय संरचना',
    },
    heading: {
      en: 'Pillars of Jyotisha & Eternal Dharma',
      hi: 'ज्योतिष एवं सनातन धर्म के स्तंभ',
    },
    subtitle: {
      en: 'Each realm of Divine Universe opens an authentic dimension of sidereal astronomy, planetary consciousness, and timeless Sanatan philosophy.',
      hi: 'दिव्य ब्रह्मांड का प्रत्येक आयाम निरयण खगोल विज्ञान, ग्रह चेतना और शाश्वत सनातन दर्शन का प्रामाणिक द्वार खोलता है।',
    },
    exploreAction: {
      en: 'Enter Realm',
      hi: 'प्रवेश करें',
    },
  },
  footer: {
    navigationHeading: {
      en: 'Cosmic Pathways',
      hi: 'ब्रह्मांडीय मार्ग',
    },
    traditionHeading: {
      en: 'Lineage & Purpose',
      hi: 'परंपरा एवं उद्देश्य',
    },
    traditionNote: {
      en: 'Rooted in calm classical Jyotisha—zero fear, zero judgment, and private guidance for women across India, UK, Canada, Australia, USA & UAE.',
      hi: 'शांत व प्रामाणिक ज्योतिष पर आधारित—बिना डर या संकोच के भारत, UK, कनाडा, ऑस्ट्रेलिया, USA व UAE की महिलाओं हेतु गोपनीय मार्गदर्शन।',
    },
    languageNote: {
      en: 'English & Hindi · Women-Only Sanctuary',
      hi: 'द्विभाषी संस्करण · अंग्रेज़ी एवं हिन्दी',
    },
    copyright: {
      en: '© 2026 DIVINE UNIVERSE. All rights reserved.',
      hi: '© २०२६ दिव्य ब्रह्माण्ड (DIVINE UNIVERSE)। सर्वाधिकार सुरक्षित।',
    },
    architectureNote: {
      en: 'Phase 1 Cosmic Foundation',
      hi: 'प्रथम चरण · ब्रह्मांडीय आधारशिला',
    },
  },
  notFound: {
    code: '404',
    sanskrit: 'अज्ञात पथ',
    title: {
      en: 'Beyond the Known Nakshatras',
      hi: 'ज्ञात नक्षत्रों से परे',
    },
    description: {
      en: 'The celestial coordinate you sought does not reside along this ecliptic path. Return to the central sanctuary to continue your journey.',
      hi: 'आप जिस खगोलीय पथ की खोज कर रहे हैं, वह यहाँ स्थित नहीं है। अपनी यात्रा जारी रखने के लिए मुख्य पृष्ठ पर लौटें।',
    },
    returnHome: {
      en: 'Return to Sanctuary',
      hi: 'मुख्य पृष्ठ पर लौटें',
    },
  },
  placeholderUi: {
    phaseBadge: {
      en: 'Phase 1 Foundation · Upcoming Module',
      hi: 'प्रथम चरण आधार · आगामी अनुभाग',
    },
    roadmapTitle: {
      en: 'Planned Experience Architecture',
      hi: 'आगामी अनुभव की रूपरेखा',
    },
    backHome: {
      en: 'Back to Home',
      hi: 'मुख्य पृष्ठ पर वापस जाएँ',
    },
    exploreNext: {
      en: 'Explore Living Universe',
      hi: 'ब्रह्मांड देखें',
    },
  },
};

export const MODULE_PREVIEWS: Record<ModulePreviewSpec['key'], ModulePreviewSpec> = {
  universe: {
    key: 'universe',
    path: ROUTES.universe,
    sanskritTerm: 'ब्रह्माण्ड दर्शन',
    title: {
      en: 'The Living Universe',
      hi: 'जीवंत ब्रह्मांड दर्शन',
    },
    subtitle: {
      en: 'Interactive 3D Vedic Cosmology & Planetary Spheres',
      hi: 'इंटरैक्टिव त्रि-आयामी वैदिक ब्रह्मांड विज्ञान',
    },
    description: {
      en: 'This realm will host the real-time Three.js cosmic observatory—allowing seekers to orbit Earth, trace the sidereal zodiac, and visualize planetary alignments rooted in Surya Siddhanta.',
      hi: 'यह अनुभाग वास्तविक समय के थ्री-डी खगोलीय वेधशाला को समर्पित होगा—जहाँ आप पृथ्वी की परिक्रमा, निरयण राशि चक्र और सूर्य सिद्धांत पर आधारित ग्रह स्थितियों का अनुभव कर सकेंगे।',
    },
    phaseRoadmap: {
      phaseLabel: {
        en: 'Phase 2 · WebGL Celestial Engine',
        hi: 'द्वितीय चरण · वेबजीएल खगोलीय दृश्य',
      },
      capabilities: [
        {
          en: 'Three.js / React Three Fiber orbital mechanics with ecliptic plane controls',
          hi: 'क्रांतिवृत्त नियंत्रण के साथ थ्री-जेएस / आर३एफ कक्षीय गति विज्ञान',
        },
        {
          en: 'Toggleable Earth-centered (Bhu-kendrita) and Sun-centered views',
          hi: 'पृथ्वी-केंद्रित एवं सूर्य-केंद्रित दृष्टिकोणों का सहज चयन',
        },
        {
          en: 'Interactive Nakshatra sky dome with Sanskrit astronomical coordinates',
          hi: 'संस्कृत खगोलीय निर्देशांकों के साथ संवादात्मक नक्षत्र आकाश मंडल',
        },
      ],
    },
  },
  navagraha: {
    key: 'navagraha',
    path: ROUTES.navagraha,
    sanskritTerm: 'नवग्रह मंडल',
    title: {
      en: 'Navagraha Mandala',
      hi: 'नवग्रह मंडल',
    },
    subtitle: {
      en: 'The Nine Cosmic Luminaries & Karmic Guides',
      hi: 'नौ दिव्य ग्रह एवं कर्म के मार्गदर्शक',
    },
    description: {
      en: 'A dedicated sanctuary examining each of the nine Grahas—Surya, Chandra, Mangala, Budha, Guru, Shukra, Shani, Rahu, and Ketu—through astronomical motion, Vedic mantras, and psychological archetypes.',
      hi: 'सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु—इन नौ ग्रहों की खगोलीय गति, वैदिक मंत्र और आध्यात्मिक स्वरूप का गहन अध्ययन।',
    },
    phaseRoadmap: {
      phaseLabel: {
        en: 'Phase 2 · Planetary Archetypes & Mantras',
        hi: 'द्वितीय चरण · ग्रह स्वरूप एवं मंत्र',
      },
      capabilities: [
        {
          en: 'Individual Navagraha profiles with exaltation, debilitation, and tattva data',
          hi: 'प्रत्येक ग्रह की उच्च, नीच राशि और तत्व संबंधी विस्तृत जानकारी',
        },
        {
          en: 'Beeja mantras in Devanagari with rhythmic audio-ready typography',
          hi: 'देवनागरी में बीज मंत्र एवं स्पष्ट उच्चारण मार्गदर्शन',
        },
        {
          en: 'Planetary orbital period and sidereal transit reference tables',
          hi: 'ग्रहों के गोचर काल एवं निरयण भ्रमण की संदर्भ तालिकाएँ',
        },
      ],
    },
  },
  rashis: {
    key: 'rashis',
    path: ROUTES.rashis,
    sanskritTerm: 'द्वादश राशियाँ',
    title: {
      en: 'Twelve Rashis',
      hi: 'द्वादश राशियाँ',
    },
    subtitle: {
      en: 'The Sidereal Zodiac & Elemental Qualities',
      hi: 'निरयण राशि चक्र एवं पंचतत्व गुणधर्म',
    },
    description: {
      en: 'Explore the twelve 30-degree sectors of the Nirayana ecliptic—from fiery Mesha to contemplative Meena—along with their ruling Grahas, gunas, and directional harmonies.',
      hi: 'अग्नि तत्व मेष से मोक्ष कारक मीन तक १२ राशियों के ३०-३० अंशों, उनके स्वामी ग्रहों, गुणों और दिशाओं का सूक्ष्म विश्लेषण।',
    },
    phaseRoadmap: {
      phaseLabel: {
        en: 'Phase 2 · Zodiac Wheel & Elemental Matrix',
        hi: 'द्वितीय चरण · राशि चक्र एवं तत्व तालिका',
      },
      capabilities: [
        {
          en: 'Interactive 12-Rashi mandala highlighting Agni, Prithvi, Vayu, and Jala tattvas',
          hi: 'अग्नि, पृथ्वी, वायु और जल तत्वों को दर्शाता संवादात्मक राशि मंडल',
        },
        {
          en: 'Chara, Sthira, and Dwiswabhava modality breakdowns',
          hi: 'चर, स्थिर और द्विस्वभाव प्रकृति का स्पष्ट वर्गीकरण',
        },
        {
          en: 'Ruler-to-house relationships grounded in Brihat Parashara Hora Shastra',
          hi: 'बृहत्पाराशर होरा शास्त्र पर आधारित भाव एवं स्वामी संबंध',
        },
      ],
    },
  },
  nakshatra: {
    key: 'nakshatra',
    path: ROUTES.nakshatra,
    sanskritTerm: 'नक्षत्र चक्र',
    title: {
      en: 'Nakshatra Sanctuary',
      hi: 'नक्षत्र विज्ञान',
    },
    subtitle: {
      en: '27 Lunar Mansions & 108 Sacred Padas',
      hi: '२७ चंद्र नक्षत्र एवं १०८ पावन चरण',
    },
    description: {
      en: 'Discover the ancient lunar mansion system at the heart of Vedic timing, revealing the presiding deities, symbols, star clusters, and Vimshottari Dasha rulers of every 13°20′ arc.',
      hi: 'वैदिक काल गणना के हृदय—२७ नक्षत्रों, उनके अधिष्ठाता देवताओं, प्रतीकों, तारा समूहों और विंशोत्तरी दशा स्वामियों का परिचय।',
    },
    phaseRoadmap: {
      phaseLabel: {
        en: 'Phase 2 · 27-Nakshatra Explorer',
        hi: 'द्वितीय चरण · २७ नक्षत्र अन्वेषक',
      },
      capabilities: [
        {
          en: 'Complete index of 27 Nakshatras with Sanskrit hymns and star identifications',
          hi: 'वैदिक सूक्तों एवं तारा पहचान सहित सभी २७ नक्षत्रों का संग्रह',
        },
        {
          en: 'Pada-to-Navamsha mapping across 108 harmonic divisions',
          hi: '१०८ चरणों का नवांश चक्र से सटीक समन्वय',
        },
        {
          en: 'Ruling deity lore and auspicious Muhurta qualities',
          hi: 'अधिष्ठाता देव कथाएँ एवं शुभ मुहूर्त गुणधर्म',
        },
      ],
    },
  },
  sanatan: {
    key: 'sanatan',
    path: ROUTES.sanatan,
    sanskritTerm: 'सनातन दर्शन',
    title: {
      en: 'Sanatan Wisdom',
      hi: 'सनातन ज्ञान एवं दर्शन',
    },
    subtitle: {
      en: 'Vedic Cosmology, Upanishads & Sacred Living',
      hi: 'वैदिक सृष्टि विज्ञान, उपनिषद और धर्म',
    },
    description: {
      en: 'A contemplative library dedicated to Sanatan Dharma—exploring Rta (cosmic order), Kala (cyclical time), Yuga epochs, and the unity of macrocosm and microcosm.',
      hi: 'सनातन धर्म को समर्पित एक चिंतनशील ज्ञानकोश—जहाँ ऋत (ब्रह्मांडीय नियम), काल चक्र, युग और पिंड-ब्रह्मांड की एकता का विवेचन होगा।',
    },
    phaseRoadmap: {
      phaseLabel: {
        en: 'Phase 2 · Scriptural Essays & Glossary',
        hi: 'द्वितीय चरण · शास्त्र निबंध एवं शब्दकोश',
      },
      capabilities: [
        {
          en: 'Curated bilingual readings from Rigveda, Surya Siddhanta, and Upanishads',
          hi: 'ऋग्वेद, सूर्य सिद्धांत और उपनिषदों से द्विभाषी ज्ञान संग्रह',
        },
        {
          en: 'Visual timeline of Yuga, Manvantara, and Kalpa cosmic epochs',
          hi: 'युग, मन्वंतर और कल्प की ब्रह्मांडीय समय-रेखा',
        },
        {
          en: 'Sanskrit-English-Hindi glossary of foundational Jyotisha terms',
          hi: 'ज्योतिष और अध्यात्म का संस्कृत-हिंदी-अंग्रेजी शब्दकोश',
        },
      ],
    },
  },
  panchang: {
    key: 'panchang',
    path: ROUTES.panchang,
    sanskritTerm: 'पञ्चाङ्ग',
    title: {
      en: 'Vedic Panchang',
      hi: 'वैदिक पंचांग',
    },
    subtitle: {
      en: 'Five Limbs of Sacred Astronomical Time',
      hi: 'काल गणना के पाँच पावन अंग',
    },
    description: {
      en: 'Learn how traditional Indian almanacs harmonize human action with lunar phases (Tithi), solar weekdays (Vara), lunar asterisms (Nakshatra), luni-solar alignments (Yoga), and half-lunar days (Karana).',
      hi: 'जानें कि पारंपरिक भारतीय पंचांग किस प्रकार तिथि, वार, नक्षत्र, योग और करण के माध्यम से मानव जीवन को ब्रह्मांडीय लय से जोड़ता है।',
    },
    phaseRoadmap: {
      phaseLabel: {
        en: 'Phase 3 · Ephemeris & Muhurta Module',
        hi: 'तृतीय चरण · दैनिक पंचांग एवं मुहूर्त',
      },
      capabilities: [
        {
          en: 'Educational breakdown of Shukla and Krishna Paksha lunar cycles',
          hi: 'शुक्ल एवं कृष्ण पक्ष की चंद्र कलाओं का सरल विवरण',
        },
        {
          en: 'Traditional Hora, Choghadiya, and Rahukaal time window guides',
          hi: 'होरा, चौघड़िया और राहुकाल की समय सारणी मार्गदर्शन',
        },
        {
          en: 'Major Sanatan festivals and Samvatsara calendar foundations',
          hi: 'प्रमुख सनातन पर्व एवं विक्रम संवत्सर कैलेंडर आधार',
        },
      ],
    },
  },
  services: {
    key: 'services',
    path: ROUTES.services,
    sanskritTerm: 'ज्योतिष परामर्श',
    title: {
      en: 'Guidance & Offerings',
      hi: 'आध्यात्मिक सेवाएँ एवं मार्गदर्शन',
    },
    subtitle: {
      en: 'Traditional Vedic Consultations & Study Pathways',
      hi: 'पारंपरिक वैदिक परामर्श एवं अध्ययन मार्ग',
    },
    description: {
      en: 'An overview of future authentic offerings—including Janma Kundli analysis, Muhurta guidance, Vastu harmony, and structured Jyotisha study circles.',
      hi: 'आगामी प्रामाणिक सेवाओं की झलक—जन्म कुंडली विश्लेषण, शुभ मुहूर्त चयन, वास्तु समन्वय और व्यवस्थित ज्योतिष अध्ययन।',
    },
    phaseRoadmap: {
      phaseLabel: {
        en: 'Phase 3 · Consultation & Study Framework',
        hi: 'तृतीय चरण · परामर्श एवं अध्ययन प्रणाली',
      },
      capabilities: [
        {
          en: 'Structured overview of classical Parashari and Jaimini reading methodologies',
          hi: 'पाराशरी और जैमिनी पद्धति पर आधारित विश्लेषण की रूपरेखा',
        },
        {
          en: 'Transparent ethical standards rooted in Sanatan Dharma',
          hi: 'सनातन धर्म के नैतिक मूल्यों पर आधारित पारदर्शी परामर्श मानक',
        },
        {
          en: 'Guided beginner pathways for studying Vedanga Jyotisha',
          hi: 'वेदांग ज्योतिष सीखने के इच्छुक जिज्ञासुओं हेतु प्रारंभिक मार्गदर्शिका',
        },
      ],
    },
  },
  contact: {
    key: 'contact',
    path: ROUTES.contact,
    sanskritTerm: 'संवाद',
    title: {
      en: 'Connect With Divine Universe',
      hi: 'दिव्य ब्रह्माण्ड से जुड़ें',
    },
    subtitle: {
      en: 'Inquiries, Collaboration & Sacred Dialogue',
      hi: 'जिज्ञासा, सहयोग एवं संवाद',
    },
    description: {
      en: 'Dedicated space for scholars, seekers, and curious minds to reach the Divine Universe initiative as new cosmic modules unfold.',
      hi: 'नए ब्रह्मांडीय अनुभागों के विकास के साथ विद्वानों, साधकों और जिज्ञासु पाठकों के संवाद हेतु समर्पित स्थान।',
    },
    phaseRoadmap: {
      phaseLabel: {
        en: 'Phase 3 · Seeker Correspondence',
        hi: 'तृतीय चरण · संवाद केंद्र',
      },
      capabilities: [
        {
          en: 'Scholarly inquiry channels for Vedic astronomy and Sanskrit contributors',
          hi: 'वैदिक खगोल विज्ञान एवं संस्कृत विद्वानों के लिए संवाद माध्यम',
        },
        {
          en: 'Community study updates and seasonal Panchang dispatches',
          hi: 'समुदाय अध्ययन एवं ऋतु पंचांग संबंधी सूचनाएँ',
        },
        {
          en: 'Multilingual support across English and Hindi',
          hi: 'अंग्रेजी और हिंदी दोनों भाषाओं में सहज सहयोग',
        },
      ],
    },
  },
};
