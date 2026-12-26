import type { LocalizedText } from '@/src/types/i18n';

export type ChandraMoodId = 'love' | 'healing' | 'career' | 'peace';

export interface ChandraCardItem {
  id: string;
  symbol: string;
  sanskrit: string;
  title: LocalizedText;
  message: LocalizedText;
  reflection: LocalizedText;
}

export interface ChandraMoodGroup {
  id: ChandraMoodId;
  label: LocalizedText;
  shortHint: LocalizedText;
  cards: readonly [ChandraCardItem, ChandraCardItem, ChandraCardItem];
}

export const CHANDRA_MOODS: readonly ChandraMoodGroup[] = [
  {
    id: 'love',
    label: { en: 'Love & Marriage', hi: 'प्रेम व विवाह' },
    shortHint: { en: 'Clarity on commitment & timing', hi: 'रिश्ते व परिवार सहमति की स्पष्टता' },
    cards: [
      {
        id: 'love-patience',
        symbol: '☽',
        sanskrit: 'धैर्यम्',
        title: { en: 'Patience & Timing', hi: 'धैर्य और सही समय' },
        message: {
          en: 'A slow answer does not always mean a closed door. Right now, calm honesty speaks louder than anxious persuasion—let your feelings settle before forcing a decision.',
          hi: 'देरी का अर्थ हमेशा मना करना नहीं होता। अभी घबराहट में समझाने से बेहतर है कि शांत मन और स्पष्टता के साथ सही समय आने दें।',
        },
        reflection: {
          en: 'Today: Write one honest sentence about what respect looks like for you in marriage.',
          hi: 'आज का चिंतन: विवाह में आप अपने लिए किस सम्मान को सबसे ज़रूरी मानती हैं, एक पंक्ति लिखें।',
        },
      },
      {
        id: 'love-bridge',
        symbol: '✧',
        sanskrit: 'संवादः',
        title: { en: 'Gentle Bridge', hi: 'मधुर संवाद सेतु' },
        message: {
          en: 'When families hesitate, they are often protecting you out of fear—not cruelty. Calm, steady warmth over time softens resistance far better than heated arguments.',
          hi: 'कई बार परिवार का विरोध क्रोध नहीं बल्कि चिंता से उपजता है। बहस के बजाय शांत, धैर्यपूर्ण संवाद धीरे-धीरे दिल की दूरी कम करता है।',
        },
        reflection: {
          en: 'Today: Speak gently to yourself first before trying to convince someone else.',
          hi: 'आज का चिंतन: किसी और को समझाने से पहले आज अपने मन से कोमलता से बात करें।',
        },
      },
      {
        id: 'love-alignment',
        symbol: '❀',
        sanskrit: 'समरसता',
        title: { en: 'Mutual Effort', hi: 'आपसी समर्पण' },
        message: {
          en: 'Notice who listens when you are quiet, not just when everything is easy. Love meant for your lifetime feels safe, steady, and never asks you to shrink yourself.',
          hi: 'यह देखें कि मौन के समय कौन आपको समझता है। सच्चा जीवनसाथी आपको शांत, सुरक्षित और सम्मानजनक महसूस कराता है।',
        },
        reflection: {
          en: 'Today: Release one silent worry you have been carrying alone all week.',
          hi: 'आज का चिंतन: किसी एक मौन चिंता को आज मन से थोड़ा हल्का होने दें।',
        },
      },
    ],
  },
  {
    id: 'healing',
    label: { en: 'Healing / Breakup', hi: 'ब्रेकअप शांति' },
    shortHint: { en: 'Softness after heartbreak', hi: 'टूटे मन को सुकून व आत्मसम्मान' },
    cards: [
      {
        id: 'heal-release',
        symbol: '☾',
        sanskrit: 'विश्रामः',
        title: { en: 'Quiet Release', hi: 'शांत विराम' },
        message: {
          en: 'You do not have to solve your entire future tonight. Rest is also healing—step back from checking old messages and give your heart permission to breathe again.',
          hi: 'आज रात ही हर सवाल का उत्तर ढूँढना ज़रूरी नहीं। पुराने संदेशों से दूरी बनाएं और अपने दिल को थोड़ा साँस लेने का अवसर दें।',
        },
        reflection: {
          en: 'Today: Sip warm water slowly and take five unhurried breaths away from your phone.',
          hi: 'आज का चिंतन: फ़ोन को कुछ मिनट दूर रखकर पाँच गहरी, शांत साँसें लें।',
        },
      },
      {
        id: 'heal-dignity',
        symbol: '✦',
        sanskrit: 'स्वाभिमानः',
        title: { en: 'Your Quiet Dignity', hi: 'आपका आत्मसम्मान' },
        message: {
          en: 'Silence from someone else is painful, yet chasing clarity that hurts your dignity drains your light. Choose answers that leave you steadier, not smaller.',
          hi: 'किसी की खामोशी दुखती है, पर बार-बार अपनी गरिमा खोकर जवाब माँगना मन को थकाता है। वही राह चुनें जो आपको भीतर से मज़बूत करे।',
        },
        reflection: {
          en: 'Today: Do one small kindness purely for yourself without explaining it to anyone.',
          hi: 'आज का चिंतन: बिना किसी कारण के केवल अपनी ख़ुशी के लिए एक छोटा-सा अच्छा काम करें।',
        },
      },
      {
        id: 'heal-dawn',
        symbol: '✿',
        sanskrit: 'नवोदयः',
        title: { en: 'New Dawn Ahead', hi: 'नया सवेरा' },
        message: {
          en: 'Every ending quietly clears space for a calmer chapter. This heavy phase is a passing transit—not the permanent story of your heart.',
          hi: 'हर कठिन अध्याय अंत में एक अधिक शांत जीवन के लिए जगह बनाता है। यह भारी समय एक अस्थायी पड़ाव है, आपकी पूरी कहानी नहीं।',
        },
        reflection: {
          en: 'Today: Step into morning sunlight for five minutes and let one hope return.',
          hi: 'आज का चिंतन: सुबह की हल्की धूप में कुछ मिनट खड़े होकर मन को हल्का महसूस करें।',
        },
      },
    ],
  },
  {
    id: 'career',
    label: { en: 'Career & Abroad', hi: 'करियर व विदेश' },
    shortHint: { en: 'Direction for work & moves', hi: 'नौकरी, पढ़ाई व नए अवसर' },
    cards: [
      {
        id: 'career-steady',
        symbol: '☼',
        sanskrit: 'संकल्पः',
        title: { en: 'Steady Momentum', hi: 'स्थिर प्रगति' },
        message: {
          en: 'Not every breakthrough arrives loudly. Quiet preparation you complete right now is building the foundation for your next strong opportunity.',
          hi: 'हर बड़ी सफलता शोर के साथ नहीं आती। आज की आपकी शांत मेहनत आने वाले मज़बूत अवसर की नींव रख रही है।',
        },
        reflection: {
          en: 'Today: Finish one delayed task before comparing your timeline with anyone else.',
          hi: 'आज का चिंतन: दूसरों से तुलना करने के बजाय अपना एक रुका हुआ छोटा काम पूरा करें।',
        },
      },
      {
        id: 'career-horizon',
        symbol: '✧',
        sanskrit: 'दिशा',
        title: { en: 'Open Horizon', hi: 'खुला आकाश' },
        message: {
          en: 'If you feel pulled toward a new city, role, or independent dream, gather practical facts calmly instead of rushing out of frustration.',
          hi: 'यदि मन नए शहर, नई नौकरी या अपने स्वतंत्र काम की ओर झुक रहा है, तो जल्दबाज़ी नहीं बल्कि शांत तैयारी से आगे बढ़ें।',
        },
        reflection: {
          en: 'Today: Note three small skills or strengths that already travel with you anywhere.',
          hi: 'आज का चिंतन: अपनी वे तीन ताक़तें लिखें जो हर शहर व हर मोड़ पर आपका साथ देंगी।',
        },
      },
      {
        id: 'career-trust',
        symbol: '☽',
        sanskrit: 'विश्वासः',
        title: { en: 'Trust Your Pace', hi: 'अपनी गति पर विश्वास' },
        message: {
          en: 'Your path does not need to match someone else’s clock. A thoughtful pause now often protects you from the wrong door later.',
          hi: 'आपकी यात्रा किसी और की घड़ी से नहीं चलती। आज का सही ठहराव कई बार भविष्य के गलत मोड़ से रक्षा करता है।',
        },
        reflection: {
          en: 'Today: Acknowledge one milestone you reached this past year that you forgot to celebrate.',
          hi: 'आज का चिंतन: पिछले साल की अपनी किसी एक उपलब्धि के लिए खुद को धन्यवाद दें।',
        },
      },
    ],
  },
  {
    id: 'peace',
    label: { en: 'Peace of Mind', hi: 'मानसिक शांति' },
    shortHint: { en: 'Grounding when mind feels full', hi: 'उलझे मन के लिए कोमल सहारा' },
    cards: [
      {
        id: 'peace-anchor',
        symbol: '❀',
        sanskrit: 'शान्तिः',
        title: { en: 'Inner Anchor', hi: 'भीतरी ठहराव' },
        message: {
          en: 'When everyone around you has an opinion, quiet intuition gets drowned out. Return gently to what feels steady in your chest rather than loud in your head.',
          hi: 'जब आसपास बहुत सारी राय हों, तो मन की अपनी शांत आवाज़ दब जाती है। शोर के बजाय अपने भीतरी सुकून को सुनें।',
        },
        reflection: {
          en: 'Today: Give yourself twenty quiet minutes with zero advice videos or social scrolling.',
          hi: 'आज का चिंतन: आज २० मिनट बिना किसी सलाह या सोशल मीडिया के शांत बैठें।',
        },
      },
      {
        id: 'peace-soft',
        symbol: '☾',
        sanskrit: 'करुणा',
        title: { en: 'Softness Over Guilt', hi: 'अपराधबोध से मुक्ति' },
        message: {
          en: 'You are allowed to care deeply for your family while still honoring your own well-being. Choosing calm boundaries is self-respect, not selfishness.',
          hi: 'परिवार की परवाह करते हुए अपना ख़याल रखना स्वार्थ नहीं है। शांत सीमाएँ बनाना आत्मसम्मान का सबसे सुंदर रूप है।',
        },
        reflection: {
          en: 'Today: Say “I will think calmly and reply tomorrow” to one stressful conversation.',
          hi: 'आज का चिंतन: किसी तनावपूर्ण बात पर कहें—“मैं शांत मन से सोचकर कल बताऊँगी।”',
        },
      },
      {
        id: 'peace-light',
        symbol: '✦',
        sanskrit: 'प्रकाशः',
        title: { en: 'One Lamp Enough', hi: 'एक छोटा दीपक काफ़ी है' },
        message: {
          en: 'You do not need to see the whole staircase—only the next safe step. Tonight, lay down perfection and let “enough for today” bring rest.',
          hi: 'पूरा रास्ता एक साथ देखने की ज़रूरत नहीं—केवल अगला सुरक्षित कदम काफ़ी है। आज के लिए जितना किया, वह पर्याप्त है।',
        },
        reflection: {
          en: 'Today: Light a simple diya or candle (or sit quietly) in gratitude before sleep.',
          hi: 'आज का चिंतन: सोने से पहले मन में एक छोटी-सी कृतज्ञता के साथ दिन समाप्त करें।',
        },
      },
    ],
  },
] as const;
