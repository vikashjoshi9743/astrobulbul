export type CelestialBodyId =
  | 'sun'
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune';

export type QualityTier = 'high' | 'medium' | 'low';

export interface CelestialBodyData {
  id: CelestialBodyId;
  orderIndex: number;
  name: { en: string; hi: string };
  sanskritName: string;
  classification: { en: string; hi: string };
  colorHex: string;
  /** Compressed artistic 3D radius (scene units) so all 8 bodies stay clear */
  sceneRadius: number;
  /** Compressed semi-major axis (scene units) */
  orbitRadius: number;
  /** Orbital eccentricity for elliptical path */
  eccentricity: number;
  /** Orbital inclination in degrees (exaggerated slightly for legibility) */
  inclinationDeg: number;
  /** Axial tilt (obliquity) in degrees */
  axialTiltDeg: number;
  /** Direction & visual spin rate (rad/sec at 1x) */
  selfRotationSpeed: number;
  /** Initial orbital phase angle in radians */
  initialAngle: number;
  /** True NASA distance from Sun */
  distanceFromSun: { en: string; hi: string };
  /** True NASA orbital period */
  orbitalPeriod: { en: string; hi: string };
  /** Orbital period in Earth days (used for Kepler-inspired angular speed) */
  orbitalPeriodDays: number;
  /** True NASA sidereal rotation period */
  rotationPeriod: { en: string; hi: string };
  /** Mean radius / diameter from NASA fact sheets */
  equatorialRadiusKm: string;
  moonsCount: number;
  surfaceTemp: string;
  description: { en: string; hi: string };
  keyFeatures: Array<{ en: string; hi: string }>;
}

export const SOLAR_SYSTEM_BODIES: CelestialBodyData[] = [
  {
    id: 'sun',
    orderIndex: 0,
    name: { en: 'The Sun', hi: 'सूर्य (Sun)' },
    sanskritName: 'सविता · आदित्य',
    classification: { en: 'G2V Yellow Dwarf Star', hi: 'G2V मुख्य अनुक्रम तारा' },
    colorHex: '#FFA42E',
    sceneRadius: 4.4,
    orbitRadius: 0,
    eccentricity: 0,
    inclinationDeg: 0,
    axialTiltDeg: 7.25,
    selfRotationSpeed: 0.08,
    initialAngle: 0,
    distanceFromSun: { en: '0 AU (Solar System Center)', hi: '० AU (सौरमंडल का केंद्र)' },
    orbitalPeriod: { en: '230 Million Years (Galactic)', hi: '२३ करोड़ वर्ष (आकाशगंगा परिक्रमा)' },
    orbitalPeriodDays: 0,
    rotationPeriod: { en: '25.05 Earth days (Equator)', hi: '२५.०५ पृथ्वी दिवस (विषुवत)' },
    equatorialRadiusKm: '696,340 km',
    moonsCount: 0,
    surfaceTemp: '5,772 K (Photosphere)',
    description: {
      en: 'Contains 99.86% of the Solar System mass. Nuclear fusion in its core converts 600 million tons of hydrogen into helium every second, driving dynamic convective plasma cells, magnetic prominences, and solar flares.',
      hi: 'सौरमंडल के कुल द्रव्यमान का ९९.८६% सूर्य में निहित है। इसके केंद्र में नाभिकीय संलयन से निरंतर ऊर्जा उत्पन्न होती है, जिससे उबलता प्लाज्मा, सौर ज्वालाएँ (Solar Flares) और दिव्य कोरोना प्रभामंडल बनता है।',
    },
    keyFeatures: [
      { en: 'Dynamic boiling plasma & granulation cells', hi: 'सक्रिय उबलता प्लाज्मा व ग्रेन्युलेशन' },
      { en: 'Magnetic corona & continuous solar prominences', hi: 'चमकता कोरोना व सौर प्रॉमिनेंस' },
    ],
  },
  {
    id: 'mercury',
    orderIndex: 1,
    name: { en: 'Mercury', hi: 'बुध (Mercury)' },
    sanskritName: 'बुध ग्रह',
    classification: { en: 'Terrestrial Planet', hi: 'स्थलीय (चट्टानी) ग्रह' },
    colorHex: '#A79E95',
    sceneRadius: 0.56,
    orbitRadius: 8.6,
    eccentricity: 0.205,
    inclinationDeg: 5.5,
    axialTiltDeg: 0.03,
    selfRotationSpeed: 0.11,
    initialAngle: 0.8,
    distanceFromSun: { en: '0.39 AU (57.9 million km)', hi: '०.३९ AU (५.७९ करोड़ किमी)' },
    orbitalPeriod: { en: '87.97 Earth days', hi: '८७.९७ पृथ्वी दिवस' },
    orbitalPeriodDays: 87.97,
    rotationPeriod: { en: '58.65 Earth days', hi: '५८.६५ पृथ्वी दिवस' },
    equatorialRadiusKm: '2,439.7 km',
    moonsCount: 0,
    surfaceTemp: '−180°C to +430°C',
    description: {
      en: 'The smallest and innermost planet, racing around the Sun on the most eccentric major orbit. Its ancient silicate crust is scarred with multi-ringed impact basins like Caloris Planitia.',
      hi: 'सूर्य के सबसे निकट और सौरमंडल का सबसे छोटा ग्रह, जो सबसे तेज़ गति से ८८ दिनों में परिक्रमा पूर्ण करता है। इसकी चट्टानी सतह प्राचीन उल्का गड्ढों (Craters) से ढकी है।',
    },
    keyFeatures: [
      { en: 'Heavily cratered silicate regolith', hi: 'प्राचीन क्रेटर्स से युक्त चट्टानी सतह' },
      { en: 'Fastest orbital velocity (47.36 km/s)', hi: 'सर्वाधिक कक्षीय गति (४७.३६ किमी/सेकंड)' },
    ],
  },
  {
    id: 'venus',
    orderIndex: 2,
    name: { en: 'Venus', hi: 'शुक्र (Venus)' },
    sanskritName: 'शुक्र ग्रह',
    classification: { en: 'Terrestrial Planet', hi: 'स्थलीय ग्रह' },
    colorHex: '#E5B974',
    sceneRadius: 0.92,
    orbitRadius: 12.2,
    eccentricity: 0.007,
    inclinationDeg: 3.1,
    axialTiltDeg: 177.36,
    selfRotationSpeed: -0.05,
    initialAngle: 2.4,
    distanceFromSun: { en: '0.72 AU (108.2 million km)', hi: '०.७२ AU (१०.८२ करोड़ किमी)' },
    orbitalPeriod: { en: '224.70 Earth days', hi: '२२४.७० पृथ्वी दिवस' },
    orbitalPeriodDays: 224.7,
    rotationPeriod: { en: '243.02 Earth days (Retrograde)', hi: '२४३.०२ पृथ्वी दिवस (विपरीत घूर्णन)' },
    equatorialRadiusKm: '6,051.8 km',
    moonsCount: 0,
    surfaceTemp: '+464°C (Mean)',
    description: {
      en: 'Earth’s structural twin cloaked in dense carbon dioxide and reflective sulfuric acid cloud decks. It spins slowly backward (retrograde), making its day longer than its year.',
      hi: 'पृथ्वी के समान आकार वाला यह अत्यंत चमकीला ग्रह सल्फ्यूरिक अम्ल और कार्बन डाइऑक्साइड के घने बादलों से ढका है। यह अन्य ग्रहों के विपरीत दिशा (Retrograde) में घूमता है।',
    },
    keyFeatures: [
      { en: 'Retrograde rotation (Sun rises in West)', hi: 'विपरीत दिशा में धीमा घूर्णन' },
      { en: 'Dense golden sulfuric cloud bands', hi: 'घने सुनहरे बादलों का आवरण' },
    ],
  },
  {
    id: 'earth',
    orderIndex: 3,
    name: { en: 'Earth', hi: 'पृथ्वी (Earth)' },
    sanskritName: 'भू-मण्डल · धरा',
    classification: { en: 'Terrestrial Ocean World', hi: 'जीवनयुक्त जलीय ग्रह' },
    colorHex: '#4F9EFF',
    sceneRadius: 1.0,
    orbitRadius: 16.4,
    eccentricity: 0.017,
    inclinationDeg: 0,
    axialTiltDeg: 23.44,
    selfRotationSpeed: 0.48,
    initialAngle: 4.15,
    distanceFromSun: { en: '1.00 AU (149.6 million km)', hi: '१.०० AU (१४.९६ करोड़ किमी)' },
    orbitalPeriod: { en: '365.25 Earth days', hi: '३६५.२५ पृथ्वी दिवस' },
    orbitalPeriodDays: 365.25,
    rotationPeriod: { en: '23h 56m 04s', hi: '२३ घंटे ५६ मिनट ०४ सेकंड' },
    equatorialRadiusKm: '6,371 km',
    moonsCount: 1,
    surfaceTemp: '+15°C (Mean)',
    description: {
      en: 'Our living home world shielded by a nitrogen-oxygen atmosphere and magnetosphere. Over 71% of its surface is liquid water oceans alongside verdant continents, shifting cloud systems, and illuminated cities on the night hemisphere.',
      hi: 'सौरमंडल का एकमात्र ज्ञात जीवनयुक्त ग्रह, जिसके ७१% भाग पर नीले महासागर, हरित महाद्वीप, गतिशील बादल, वायुमंडलीय प्रकीर्णन तथा रात्रि पक्ष में नगरों की चमक दिखाई देती है।',
    },
    keyFeatures: [
      { en: 'Liquid oceans, continents & moving cloud layer', hi: 'नीले समुद्र, महाद्वीप व गतिशील बादल' },
      { en: 'Atmospheric Rayleigh glow & night city lights', hi: 'वायुमंडलीय प्रकीर्णन व रात्रि प्रकाश' },
    ],
  },
  {
    id: 'mars',
    orderIndex: 4,
    name: { en: 'Mars', hi: 'मंगल (Mars)' },
    sanskritName: 'मंगल · भौम',
    classification: { en: 'Terrestrial Planet', hi: 'स्थलीय ग्रह' },
    colorHex: '#D8633C',
    sceneRadius: 0.72,
    orbitRadius: 21.0,
    eccentricity: 0.093,
    inclinationDeg: 1.85,
    axialTiltDeg: 25.19,
    selfRotationSpeed: 0.46,
    initialAngle: 5.5,
    distanceFromSun: { en: '1.52 AU (227.9 million km)', hi: '१.५२ AU (२२.७९ करोड़ किमी)' },
    orbitalPeriod: { en: '686.98 Earth days', hi: '६८६.९८ पृथ्वी दिवस' },
    orbitalPeriodDays: 686.98,
    rotationPeriod: { en: '24h 37m 22s', hi: '२४ घंटे ३७ मिनट २२ सेकंड' },
    equatorialRadiusKm: '3,389.5 km',
    moonsCount: 2,
    surfaceTemp: '−65°C (Mean)',
    description: {
      en: 'Known as the Red Planet due to iron-oxide dust blanketing its basaltic crust. Mars hosts Olympus Mons, the largest shield volcano in the Solar System, and the 4,000-km Valles Marineris canyon system.',
      hi: 'लौह ऑक्साइड की लाल धूल, विशाल ज्वालामुखी ओलंपस मॉन्स, गहरी घाटियों (Valles Marineris) और ध्रुवीय हिम टोपियों वाला लाल चट्टानी ग्रह।',
    },
    keyFeatures: [
      { en: 'Iron-oxide craters, dusty highlands & canyon', hi: 'लाल चट्टानी क्रेटर व धूल भरा धरातल' },
      { en: 'Polar CO₂ & water-ice caps', hi: 'ध्रुवीय बर्फ़ीली चोटियाँ' },
    ],
  },
  {
    id: 'jupiter',
    orderIndex: 5,
    name: { en: 'Jupiter', hi: 'बृहस्पति / गुरु (Jupiter)' },
    sanskritName: 'बृहस्पति · देवगुरु',
    classification: { en: 'Gas Giant', hi: 'विशाल गैस ग्रह' },
    colorHex: '#D8AC7B',
    sceneRadius: 2.35,
    orbitRadius: 28.5,
    eccentricity: 0.049,
    inclinationDeg: 1.3,
    axialTiltDeg: 3.13,
    selfRotationSpeed: 0.92,
    initialAngle: 1.45,
    distanceFromSun: { en: '5.20 AU (778.5 million km)', hi: '५.२० AU (७७.८५ करोड़ किमी)' },
    orbitalPeriod: { en: '11.86 Earth years', hi: '११.८६ पृथ्वी वर्ष' },
    orbitalPeriodDays: 4332.59,
    rotationPeriod: { en: '9h 55m 30s (Fastest)', hi: '९ घंटे ५५ मिनट (सबसे तेज़ घूर्णन)' },
    equatorialRadiusKm: '69,911 km',
    moonsCount: 95,
    surfaceTemp: '−110°C (Cloud tops)',
    description: {
      en: 'The largest planet in the Solar System, more massive than all other planets combined twice over. Rapid 10-hour rotation stretches ammonia clouds into vivid zonal bands and the centuries-old Great Red Spot anticyclone.',
      hi: 'सौरमंडल का सबसे विशाल ग्रह, जिसकी तेज़ घूर्णन गति अमोनिया बादलों की रंग-बिरंगी पट्टियाँ और सदियों पुराना विशाल लाल तूफ़ान (Great Red Spot) बनाती है।',
    },
    keyFeatures: [
      { en: 'Turbulent cloud bands & belts', hi: 'बहु-स्तरीय बादलों की पट्टियाँ' },
      { en: 'Great Red Spot storm system', hi: 'विशाल लाल तूफ़ान (Great Red Spot)' },
    ],
  },
  {
    id: 'saturn',
    orderIndex: 6,
    name: { en: 'Saturn', hi: 'शनि (Saturn)' },
    sanskritName: 'शनैश्चर · शनि ग्रह',
    classification: { en: 'Ringed Gas Giant', hi: 'वलययुक्त गैस ग्रह' },
    colorHex: '#E5CA94',
    sceneRadius: 1.98,
    orbitRadius: 37.5,
    eccentricity: 0.056,
    inclinationDeg: 2.48,
    axialTiltDeg: 26.73,
    selfRotationSpeed: 0.84,
    initialAngle: 3.3,
    distanceFromSun: { en: '9.58 AU (1.43 billion km)', hi: '९.५८ AU (१.४३ अरब किमी)' },
    orbitalPeriod: { en: '29.45 Earth years', hi: '२९.४५ पृथ्वी वर्ष' },
    orbitalPeriodDays: 10759.22,
    rotationPeriod: { en: '10h 33m 38s', hi: '१० घंटे ३३ मिनट ३८ सेकंड' },
    equatorialRadiusKm: '58,232 km',
    moonsCount: 146,
    surfaceTemp: '−140°C (Cloud tops)',
    description: {
      en: 'Renowned for its expansive ring system spanning over 282,000 km—composed of billions of ice and rocky particles separated by the Cassini and Encke gaps, tilted at 26.73°.',
      hi: 'बर्फ़ व चट्टानी कणों से बने अद्भुत वलयों (Rings) के लिए प्रसिद्ध ग्रह, जिसमें कैसिनी और एन्के अंतराल (Gaps) स्पष्ट दिखते हैं।',
    },
    keyFeatures: [
      { en: 'Multi-band rings with Cassini & Encke gaps', hi: 'कैसिनी विभाजन सहित चमकदार वलय' },
      { en: 'Pale gold ammonia cloud bands', hi: 'सुनहरे अमोनिया बादल व छाया प्रभाव' },
    ],
  },
  {
    id: 'uranus',
    orderIndex: 7,
    name: { en: 'Uranus', hi: 'अरुण (Uranus)' },
    sanskritName: 'वरुण / अरुण',
    classification: { en: 'Ice Giant', hi: 'हिम महाकाय (Ice Giant)' },
    colorHex: '#84DAE5',
    sceneRadius: 1.42,
    orbitRadius: 46.0,
    eccentricity: 0.047,
    inclinationDeg: 0.77,
    axialTiltDeg: 97.77,
    selfRotationSpeed: -0.62,
    initialAngle: 5.05,
    distanceFromSun: { en: '19.19 AU (2.87 billion km)', hi: '१९.१९ AU (२.८७ अरब किमी)' },
    orbitalPeriod: { en: '84.02 Earth years', hi: '८४.०२ पृथ्वी वर्ष' },
    orbitalPeriodDays: 30688.5,
    rotationPeriod: { en: '17h 14m (Retrograde)', hi: '१७ घंटे १४ मिनट (झुकाव ९७.७°)' },
    equatorialRadiusKm: '25,362 km',
    moonsCount: 28,
    surfaceTemp: '−195°C (Mean)',
    description: {
      en: 'A serene cyan-aquamarine ice giant rich in water, ammonia, and methane ices. Uniquely tipped onto its side at a 97.77° axial tilt, it rolls along its orbit surrounded by faint vertical rings.',
      hi: 'मीथेन गैस के कारण हल्के आसमानी-सियान रंग का यह हिम ग्रह ९७.७७° अक्षीय झुकाव के कारण अपनी धुरी पर लुढ़कता हुआ प्रतीत होता है और सूक्ष्म वलयों से घिरा है।',
    },
    keyFeatures: [
      { en: 'Extreme 97.77° sideways axial tilt', hi: '९७.७७° का अद्वितीय अक्षीय झुकाव' },
      { en: 'Pale cyan methane haze & subtle vertical rings', hi: 'सियान वातावरण व सूक्ष्म वलय' },
    ],
  },
  {
    id: 'neptune',
    orderIndex: 8,
    name: { en: 'Neptune', hi: 'वरुण (Neptune)' },
    sanskritName: 'वरुण ग्रह',
    classification: { en: 'Ice Giant', hi: 'हिम महाकाय (Ice Giant)' },
    colorHex: '#3A74FF',
    sceneRadius: 1.36,
    orbitRadius: 54.0,
    eccentricity: 0.009,
    inclinationDeg: 1.77,
    axialTiltDeg: 28.32,
    selfRotationSpeed: 0.66,
    initialAngle: 0.25,
    distanceFromSun: { en: '30.07 AU (4.50 billion km)', hi: '३०.०७ AU (४.५० अरब किमी)' },
    orbitalPeriod: { en: '164.8 Earth years', hi: '१६४.८ पृथ्वी वर्ष' },
    orbitalPeriodDays: 60195,
    rotationPeriod: { en: '16h 06m 36s', hi: '१६ घंटे ०६ मिनट ३६ सेकंड' },
    equatorialRadiusKm: '24,622 km',
    moonsCount: 16,
    surfaceTemp: '−200°C (Cloud tops)',
    description: {
      en: 'The outermost major planet—a deep azure ice giant whipped by supersonic winds exceeding 2,100 km/h, dramatic high-altitude methane cirrus streaks, and dark anticyclonic storms.',
      hi: 'सौरमंडल का सबसे दूरस्थ मुख्य ग्रह—गहरे नीले रंग के वायुमंडल में २१०० किमी/घंटा तक की पवनें और उच्च-ऊँचाई के सफेद मीथेन बादल प्रवाहित होते हैं।',
    },
    keyFeatures: [
      { en: 'Deep cobalt-blue methane atmosphere', hi: 'गहरा नीला मीथेन वायुमंडल' },
      { en: 'High-altitude white cirrus cloud streaks', hi: 'सफेद सीरस बादलों की धारियाँ' },
    ],
  },
];

export const PLANETS_ONLY = SOLAR_SYSTEM_BODIES.filter((b) => b.id !== 'sun');

/**
 * Scientifically inspired relative angular speed (rad/sec at 1x)
 * Strictly preserves Keplerian order: Mercury fastest -> Neptune slowest,
 * compressed slightly with a power exponent (0.62) so outer giants still visibly move.
 */
export function getRelativeOrbitalSpeed(orbitalPeriodDays: number): number {
  if (orbitalPeriodDays <= 0) return 0;
  const earthYears = orbitalPeriodDays / 365.25;
  return 0.16 / Math.pow(earthYears, 0.62);
}
