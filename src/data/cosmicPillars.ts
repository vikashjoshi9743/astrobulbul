import { ROUTES } from '@/src/lib/routes';
import type { CosmicPillar } from '@/src/types/cosmos';

export const COSMIC_PILLARS: readonly CosmicPillar[] = [
  {
    id: 'universe',
    index: '01',
    sanskritName: 'ब्रह्माण्ड',
    path: ROUTES.universe,
    title: {
      en: 'Living Cosmic Order',
      hi: 'जीवंत ब्रह्मांडीय व्यवस्था',
    },
    summary: {
      en: 'Explore the sacred geocentric and heliocentric geometry connecting Earth, planetary spheres, and cosmic cycles of Kala.',
      hi: 'पृथ्वी, ग्रहों की कक्षाओं और काल के ब्रह्मांडीय चक्रों को जोड़ने वाली पवित्र खगोलीय ज्यामिति को समझें।',
    },
    coordinateNote: {
      en: 'Surya Siddhanta · Celestial Sphere',
      hi: 'सूर्य सिद्धांत · खगोलीय गोलक',
    },
  },
  {
    id: 'navagraha',
    index: '02',
    sanskritName: 'नवग्रह',
    path: ROUTES.navagraha,
    title: {
      en: 'The Nine Celestial Forces',
      hi: 'नवग्रहों की दिव्य शक्तियाँ',
    },
    summary: {
      en: 'Understand Surya, Chandra, Mangala, Budha, Guru, Shukra, Shani, Rahu, and Ketu as living luminaries of karma and consciousness.',
      hi: 'सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु के कर्म और चेतना संबंधी प्रभावों का अध्ययन करें।',
    },
    coordinateNote: {
      en: '9 Planetary Luminaries · Graha Mandala',
      hi: '९ ग्रह मंडल · ज्योतिष आधार',
    },
  },
  {
    id: 'rashis',
    index: '03',
    sanskritName: 'द्वादश राशियाँ',
    path: ROUTES.rashis,
    title: {
      en: 'Twelve Solar Houses',
      hi: 'द्वादश राशियाँ एवं तत्व',
    },
    summary: {
      en: 'Journey across the twelve sidereal zodiac divisions from Mesha to Meena, grounded in the Pancha Mahabhuta elements.',
      hi: 'मेष से मीन तक बारह निरयण राशियों और पंच महाभूत तत्वों के गहन संबंधों की यात्रा करें।',
    },
    coordinateNote: {
      en: '30° Ecliptic Arcs · Nirayana Chakra',
      hi: '३०° क्रांतिवृत्त खंड · निरयण चक्र',
    },
  },
  {
    id: 'nakshatra',
    index: '04',
    sanskritName: 'सत्ताईस नक्षत्र',
    path: ROUTES.nakshatra,
    title: {
      en: 'Lunar Mansions & Asterisms',
      hi: '२७ नक्षत्र एवं चंद्र पथ',
    },
    summary: {
      en: 'Trace the Moon’s sacred 27-fold path from Ashwini to Revati, revealing subtle planetary deities, padas, and rhythmic timing.',
      hi: 'अश्विनी से रेवती तक चंद्रमा के २७ नक्षत्र पथ, उनके देवता, चरण और सूक्ष्म काल गणना को जानें।',
    },
    coordinateNote: {
      en: '13°20′ Divisions · 108 Padas',
      hi: '१३°२०′ नक्षत्र खंड · १०८ चरण',
    },
  },
  {
    id: 'sanatan',
    index: '05',
    sanskritName: 'सनातन ज्ञान',
    path: ROUTES.sanatan,
    title: {
      en: 'Sanatan Dharma & Shastra',
      hi: 'सनातन धर्म एवं वैदिक शास्त्र',
    },
    summary: {
      en: 'Bridge Jyotisha Shastra with Upanishadic philosophy, Vedic cosmology, Yuga cycles, and contemplative spiritual living.',
      hi: 'ज्योतिष शास्त्र को उपनिषद दर्शन, वैदिक सृष्टि विज्ञान, युग चक्र और आध्यात्मिक जीवन से जोड़ें।',
    },
    coordinateNote: {
      en: 'Vedanga Jyotisha · Eternal Wisdom',
      hi: 'वेदांग ज्योतिष · शाश्वत ज्ञान',
    },
  },
  {
    id: 'panchang',
    index: '06',
    sanskritName: 'वैदिक पंचांग',
    path: ROUTES.panchang,
    title: {
      en: 'Sacred Timekeeping',
      hi: 'पंचांग एवं काल गणना',
    },
    summary: {
      en: 'Harmonize daily life with the five limbs of Vedic time: Tithi, Vara, Nakshatra, Yoga, and Karana.',
      hi: 'तिथि, वार, नक्षत्र, योग और करण—समय के इन पाँच पवित्र अंगों के साथ दैनिक जीवन का समन्वय करें।',
    },
    coordinateNote: {
      en: 'Five Limbs of Time · Muhurta',
      hi: 'काल के पाँच अंग · मुहूर्त',
    },
  },
] as const;
