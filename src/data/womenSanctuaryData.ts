import type { LocalizedText } from '@/src/types/i18n';

export interface LoveScenarioItem {
  id: string;
  serviceId: string;
  tag: LocalizedText;
  title: LocalizedText;
  question: LocalizedText;
  insight: LocalizedText;
  ctaLabel: LocalizedText;
}

export interface TransformationStoryItem {
  id: string;
  name: string;
  city: LocalizedText;
  region: 'india' | 'global';
  topic: 'love' | 'breakup' | 'family' | 'career';
  topicLabel: LocalizedText;
  avatar?: string;
  headline: LocalizedText;
  before: LocalizedText;
  guidance: LocalizedText;
  outcome: LocalizedText;
}

export interface SafetyCharterItem {
  id: string;
  number: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface CategorizedFaqItem {
  id: string;
  category: 'privacy' | 'love' | 'global' | 'remedies';
  question: LocalizedText;
  answer: LocalizedText;
}

export const MOOLANK_TRAITS: Record<
  number,
  { planet: LocalizedText; vibe: LocalizedText; strength: LocalizedText }
> = {
  1: {
    planet: { en: 'Sun (Surya)', hi: 'सूर्य' },
    vibe: { en: 'Warm leader & loyal protector', hi: 'आत्मविश्वासी व विश्वसनीय' },
    strength: { en: 'Respect & honesty keep love bright', hi: 'सम्मान और सच्चाई से प्रेम मजबूत रहता है' },
  },
  2: {
    planet: { en: 'Moon (Chandra)', hi: 'चंद्र' },
    vibe: { en: 'Deeply caring, intuitive & romantic', hi: 'संवेदनशील, कोमल व प्रेममयी' },
    strength: { en: 'Emotional safety makes you bloom', hi: 'भावनात्मक सुरक्षा में आपका प्रेम खिलता है' },
  },
  3: {
    planet: { en: 'Jupiter (Guru)', hi: 'गुरु' },
    vibe: { en: 'Optimistic, wise & growth-focused', hi: 'सकारात्मक, समझदार व मार्गदर्शक' },
    strength: { en: 'Shared dreams create lasting marriage', hi: 'साझा सपने विवाह को स्थिर बनाते हैं' },
  },
  4: {
    planet: { en: 'Rahu', hi: 'राहु' },
    vibe: { en: 'Unique thinker with fierce loyalty', hi: 'अनोखी सोच व गहरी निष्ठा' },
    strength: { en: 'Patience & transparency soften doubts', hi: 'धैर्य व पारदर्शिता से गलतफहमियाँ मिटती हैं' },
  },
  5: {
    planet: { en: 'Mercury (Budha)', hi: 'बुध' },
    vibe: { en: 'Playful communicator & adaptable soul', hi: 'चंचल संवाद व सहज स्वभाव' },
    strength: { en: 'Open talks heal any distance fast', hi: 'खुलकर संवाद से दूरी तुरंत घटती है' },
  },
  6: {
    planet: { en: 'Venus (Shukra)', hi: 'शुक्र' },
    vibe: { en: 'Devoted, graceful & harmony-loving', hi: 'प्रेमपूर्ण, सौम्य व संतुलित' },
    strength: { en: 'Affection & peace are your core gift', hi: 'स्नेह और शांति आपकी सबसे बड़ी शक्ति हैं' },
  },
  7: {
    planet: { en: 'Ketu', hi: 'केतु' },
    vibe: { en: 'Spiritual, soulful & deeply perceptive', hi: 'आध्यात्मिक, गहन व अंतर्ज्ञानी' },
    strength: { en: 'Give quiet space to rebuild closeness', hi: 'शांत समय देने से आत्मीयता गहरी होती है' },
  },
  8: {
    planet: { en: 'Saturn (Shani)', hi: 'शनि' },
    vibe: { en: 'Steady, committed & protective partner', hi: 'स्थिर, जिम्मेदार व समर्पित' },
    strength: { en: 'Time strengthens your bond like gold', hi: 'समय के साथ आपका रिश्ता और मजबूत होता है' },
  },
  9: {
    planet: { en: 'Mars (Mangala)', hi: 'मंगल' },
    vibe: { en: 'Passionate, brave & big-hearted', hi: 'साहसी, ऊर्जावान व उदार' },
    strength: { en: 'Kind words channel passion into warmth', hi: 'कोमल शब्द ऊर्जा को प्रेम में बदलते हैं' },
  },
};

export const LOVE_SCENARIOS: readonly LoveScenarioItem[] = [
  {
    id: 'ex-no-contact',
    serviceId: 'breakup-healing',
    tag: { en: 'Breakup & Silence', hi: 'ब्रेकअप व दूरी' },
    title: { en: 'No-Contact, Blocked or Suddenly Cold', hi: 'बातचीत बंद, ब्लॉक या अचानक दूरी' },
    question: {
      en: '“Should I keep waiting or protect my heart and move on?”',
      hi: '“क्या मुझे इंतज़ार करना चाहिए या अपने मन को संभालकर आगे बढ़ना चाहिए?”',
    },
    insight: {
      en: 'We read Venus, Moon, and your active Dasha to give honest closure—no false promises, just real timing and gentle healing.',
      hi: 'शुक्र, चंद्र और वर्तमान दशा से बिना झूठी उम्मीद दिए सही समय और शांति का मार्ग दिखाया जाता है।',
    },
    ctaLabel: { en: 'Get Breakup Clarity', hi: 'स्पष्टता परामर्श लें' },
  },
  {
    id: 'intercaste-family',
    serviceId: 'love-marriage',
    tag: { en: 'Family Approval', hi: 'परिवार की सहमति' },
    title: { en: 'Love Marriage & Convincing Parents Calmly', hi: 'प्रेम विवाह व माता-पिता को मनाना' },
    question: {
      en: '“How do I speak to my family without hurting anyone?”',
      hi: '“बिना किसी का दिल दुखाए परिवार से प्रेम विवाह की बात कैसे करूँ?”',
    },
    insight: {
      en: 'Timing the conversation during supportive Jupiter–Moon transits shifts resistance into calmer family openness.',
      hi: 'गुरु-चंद्र के शुभ समय में संवाद करने से पारिवारिक हिचकिचाहट शांत और सकारात्मक होती है।',
    },
    ctaLabel: { en: 'Plan Marriage Talk', hi: 'विवाह समय जानें' },
  },
  {
    id: 'manglik-delay',
    serviceId: 'vivah-milan',
    tag: { en: 'Marriage Timing', hi: 'विवाह योग व देरी' },
    title: { en: 'Delay in Marriage or Manglik Fear', hi: 'विवाह में देरी या मांगलिक चिंता' },
    question: {
      en: '“Are proposals breaking because of my chart?”',
      hi: '“क्या रिश्ते अंतिम समय पर किसी ग्रह दोष के कारण टूट रहे हैं?”',
    },
    insight: {
      en: 'Over 60% of scary Manglik labels soften once Navamsha (D9) cancellation rules are checked properly.',
      hi: 'सही नवांश (D9) जांच के बाद अधिकतर डरावने मांगलिक दोष वास्तव में शांत पाए जाते हैं।',
    },
    ctaLabel: { en: 'Check Real Kundli Match', hi: 'सही मिलान जाँचें' },
  },
  {
    id: 'nri-long-distance',
    serviceId: 'love-marriage',
    tag: { en: 'Long Distance & NRI', hi: 'विदेश व लॉन्ग डिस्टेंस' },
    title: { en: 'Long-Distance & Cross-Country Love', hi: 'अलग देशों में रहकर रिश्ता निभाना' },
    question: {
      en: '“Will distance fade his feelings or bring us closer?”',
      hi: '“क्या देश व समय की दूरी से हमारा रिश्ता कमजोर हो जाएगा?”',
    },
    insight: {
      en: 'Compare both charts for 9th/12th house settlement alignment and the next reunion or visa milestone.',
      hi: 'नवम-द्वादश भाव से विदेश में साथ बसने और पुनर्मिलन के सही समय का विश्लेषण करें।',
    },
    ctaLabel: { en: 'Check Distance Alignment', hi: 'विदेश सामंजस्य देखें' },
  },
  {
    id: 'trust-doubts',
    serviceId: 'married-life-inlaws',
    tag: { en: 'Married Life & Trust', hi: 'दांपत्य व विश्वास' },
    title: { en: 'Husband Distance, Doubts & Third-Party Stress', hi: 'पति से दूरी, अविश्वास व मानसिक तनाव' },
    question: {
      en: '“How do I rebuild respect and peace inside my marriage?”',
      hi: '“अपने वैवाहिक जीवन में सम्मान और शांति कैसे वापस लाऊँ?”',
    },
    insight: {
      en: 'A confidential woman-to-woman call helps untangle emotional triggers, planetary friction, and calm daily boundaries.',
      hi: 'पूर्ण गोपनीय संवाद में ग्रह तनाव, भावनात्मक उलझन और शांति के सरल घरेलू उपाय पाएँ।',
    },
    ctaLabel: { en: 'Book Private Call', hi: 'गोपनीय कॉल बुक करें' },
  },
  {
    id: 'soulmate-future',
    serviceId: 'kundli-vishleshan',
    tag: { en: 'Future Partner', hi: 'भावी जीवनसाथी' },
    title: { en: 'When & Who Will I Truly Marry?', hi: 'मेरा जीवनसाथी कैसा होगा और कब मिलेगा?' },
    question: {
      en: '“Am I meant for love marriage or an arranged blessing?”',
      hi: '“मेरी कुंडली में प्रेम विवाह लिखा है या अरेंज्ड मैरिज का सुख?”',
    },
    insight: {
      en: 'Read 7th house lord, Darakaraka, and D9 traits to spot the nature, profession direction, and marriage year of your partner.',
      hi: 'सप्तमेश, दारकारक और नवांश से जीवनसाथी का स्वभाव, दिशा और शुभ विवाह वर्ष जानें।',
    },
    ctaLabel: { en: 'Explore My Marriage Chart', hi: 'मेरा विवाह योग देखें' },
  },
] as const;

export const TRANSFORMATION_STORIES: readonly TransformationStoryItem[] = [
  {
    id: 'story-1',
    name: 'Priya M.',
    city: { en: 'London, UK', hi: 'लंदन, यूके' },
    region: 'global',
    topic: 'love',
    topicLabel: { en: 'Love Marriage', hi: 'प्रेम विवाह' },
    avatar: '/src/assets/images/client_avatar_ananya_1797591110627.webp',
    headline: {
      en: '“From two years of family hesitation to a joyful engagement.”',
      hi: '“दो साल की पारिवारिक हिचकिचाहट से सुखद सगाई तक।”',
    },
    before: {
      en: 'Living in London while my parents in Delhi resisted our intercaste relationship—I cried every weekend feeling trapped between love and family.',
      hi: 'मैं लंदन में थी और दिल्ली में माता-पिता हमारे अंतरजातीय रिश्ते के लिए तैयार नहीं थे—मन बेहद टूट रहा था।',
    },
    guidance: {
      en: 'Bulbul Joshi checked both charts calmly, found zero real Dosha, and advised the exact Jupiter transit month to introduce him gently.',
      hi: 'बुलबुल जोशी जी ने शांत भाव से दोनों कुंडलियाँ देखीं और गुरु गोचर के सबसे शुभ माह में बात करने का सुझाव दिया।',
    },
    outcome: {
      en: 'Both families spoke warmly within four months and fixed our engagement date without bitterness.',
      hi: 'चार महीने में दोनों परिवारों ने प्रेमपूर्वक स्वीकार किया और सगाई तय हो गई।',
    },
  },
  {
    id: 'story-2',
    name: 'Sakshi T.',
    city: { en: 'Pune, India', hi: 'पुणे, भारत' },
    region: 'india',
    topic: 'breakup',
    topicLabel: { en: 'Breakup & Healing', hi: 'ब्रेकअप शांति' },
    avatar: '/src/assets/images/client_avatar_meera_1797591114331.webp',
    headline: {
      en: '“She gave me honest closure instead of selling fake hopes.”',
      hi: '“झूठी उम्मीद बेचने के बजाय उन्होंने मुझे सच्ची स्पष्टता दी।”',
    },
    before: {
      en: 'After a painful 3-year breakup and being blocked everywhere, I couldn’t sleep or focus on my job. Other astrologers demanded huge money for “reunion rituals.”',
      hi: '३ साल के रिश्ते के टूटने और ब्लॉक होने के बाद नींद उड़ गई थी। दूसरों ने महंगे टोटकों के नाम पर डराया।',
    },
    guidance: {
      en: 'Like an elder sister, Bulbul Joshi gently explained my Moon–Ketu phase, helped me stop chasing silence, and gave simple calming habits.',
      hi: 'बड़ी बहन की तरह बुलबुल जोशी जी ने चंद्र-केतु दशा समझाई और बिना किसी डर के आत्मसम्मान व शांति के उपाय दिए।',
    },
    outcome: {
      en: 'Six months later I feel emotionally strong, got promoted at work, and stopped fearing love.',
      hi: 'छह महीने बाद आज मैं मानसिक रूप से मजबूत हूँ और करियर में भी आगे बढ़ चुकी हूँ।',
    },
  },
  {
    id: 'story-3',
    name: 'Aisha K.',
    city: { en: 'Dubai, UAE', hi: 'दुबई, यूएई' },
    region: 'global',
    topic: 'career',
    topicLabel: { en: 'Career & Boutique', hi: 'करियर व बुटीक' },
    avatar: '/src/assets/images/client_avatar_priya_1797591114774.webp',
    headline: {
      en: '“My stalled boutique started attracting steady, warm clients.”',
      hi: '“रुके हुए बुटीक में फिर से नियमित व अच्छे ग्राहक लौटने लगे।”',
    },
    before: {
      en: 'Despite pouring my savings into my fashion studio in Dubai, sales dipped sharply and I felt exhausted every single evening.',
      hi: 'दुबई में अपनी सारी बचत बुटीक में लगाने के बाद भी बिक्री अचानक घट गई और हर शाम थकान रहती थी।',
    },
    guidance: {
      en: 'She reviewed my floor plan via WhatsApp photos, suggested simple lighting shifts, entrance clarity, and traditional cleansing.',
      hi: 'उन्होंने WhatsApp फ़ोटो से नक्शा देखा और बिना तोड़-फोड़ के हल्के वास्तु व साप्ताहिक शुद्धि उपाय बताए।',
    },
    outcome: {
      en: 'Within two months the space felt lighter and my repeat orders began growing week after week.',
      hi: 'दो महीने के भीतर माहौल हल्का हुआ और नियमित ऑर्डर लगातार बढ़ने लगे।',
    },
  },
  {
    id: 'story-4',
    name: 'Riya J.',
    city: { en: 'Toronto, Canada', hi: 'टोरंटो, कनाडा' },
    region: 'global',
    topic: 'family',
    topicLabel: { en: 'Family & In-Laws', hi: 'दांपत्य व परिवार' },
    avatar: '/src/assets/images/client_avatar_kavya_1797591115237.webp',
    headline: {
      en: '“Calm English clarity removed my parents’ Manglik fear.”',
      hi: '“स्पष्ट समझाने से माता-पिता का मांगलिक दोष का डर खत्म हुआ।”',
    },
    before: {
      en: 'An earlier reading terrified my family about Manglik Dosha and almost called off a wonderful match in Toronto.',
      hi: 'पहले के एक परामर्श ने मांगलिक दोष कहकर मेरे माता-पिता को बेहद डरा दिया था।',
    },
    guidance: {
      en: 'Bulbul Joshi prepared a crystal-clear 36-Guna and Navamsha PDF in English showing how both charts naturally balanced each other.',
      hi: 'बुलबुल जोशी जी ने नवांश सहित स्पष्ट मिलान रिपोर्ट बनाई जिसने दिखाया कि दोनों कुंडलियाँ संतुलित हैं।',
    },
    outcome: {
      en: 'My parents felt completely reassured and Bulbul Joshi even guided our auspicious wedding Muhurta.',
      hi: 'पूरा परिवार निश्चिंत हुआ और हमारे विवाह का शुभ मुहूर्त भी उन्होंने ही निकाला।',
    },
  },
];

export const SAFETY_CHARTER: readonly SafetyCharterItem[] = [
  {
    id: 'female-only',
    number: '01',
    title: { en: 'Read Only by Astro Bulbul Joshi', hi: 'केवल एस्ट्रो बुलबुल जोशी द्वारा पाठन' },
    desc: {
      en: 'No male assistants, interns, or outsourced call centers ever see your messages, photos, or birth chart.',
      hi: 'कोई पुरुष स्टाफ, सहायक या कॉल-सेंटर कभी आपके संदेश, फ़ोटो या जन्म कुंडली नहीं देखता।',
    },
  },
  {
    id: 'no-family-leak',
    number: '02',
    title: { en: 'Never Shared With Family or Third Parties', hi: 'परिवार या किसी अन्य से साझा नहीं' },
    desc: {
      en: 'Your private feelings, relationship details, and phone number remain strictly between you and Bulbul Joshi.',
      hi: 'आपके निजी संबंध, चैट और फ़ोन नंबर हमेशा पूरी तरह गुप्त रहते हैं।',
    },
  },
  {
    id: 'zero-spam',
    number: '03',
    title: { en: 'Zero Promotional or Spam Calls', hi: 'कोई स्पैम या अवांछित कॉल नहीं' },
    desc: {
      en: 'We never cold-call you or sell your contact to third parties. Messages happen only when you reach out or book.',
      hi: 'आपको कभी बिना पूछे कॉल नहीं किया जाता। केवल आपके बुक किए गए समय पर ही संवाद होता है।',
    },
  },
  {
    id: 'zero-fear',
    number: '04',
    title: { en: 'Zero Fear Tactics or Ritual Pressure', hi: 'कोई डर या महंगे अनुष्ठान का दबाव नहीं' },
    desc: {
      en: 'We never threaten you with curses, black-magic scares, or expensive pujas—only calm, empowering clarity.',
      hi: 'डरावने दोष या महंगे पूजा-पाठ का दबाव कभी नहीं बनाया जाता—केवल सकारात्मक व सरल मार्गदर्शन।',
    },
  },
  {
    id: 'delete-anytime',
    number: '05',
    title: { en: 'Instant Delete-on-Request Guarantee', hi: 'अनुरोध पर तुरंत डेटा हटाने की गारंटी' },
    desc: {
      en: 'Send a one-line WhatsApp message anytime to delete your birth details and chat history permanently.',
      hi: 'आप कभी भी WhatsApp पर एक संदेश भेजकर अपनी जन्म जानकारी व चैट तुरंत हटवा सकती हैं।',
    },
  },
  {
    id: 'global-respect',
    number: '06',
    title: { en: 'Respectful India & Global NRI Support', hi: 'भारत व विदेश की महिलाओं के लिए सहज' },
    desc: {
      en: 'Consultation details are shared privately during your call—with flexible timezones (IST/GMT/GST/EST/PST/AEST) and English/Hindi comfort.',
      hi: 'सभी परामर्श विवरण कॉल के दौरान निजी रूप से तय होते हैं—सभी समय क्षेत्रों में स्लॉट और अंग्रेज़ी व हिन्दी दोनों में सहज संवाद।',
    },
  },
] as const;

export const CATEGORIZED_FAQS: readonly CategorizedFaqItem[] = [
  {
    id: 'p-1',
    category: 'privacy',
    question: {
      en: 'Will anyone in my family find out I consulted an astrologer?',
      hi: 'क्या मेरे परिवार को पता चल सकता है कि मैंने ज्योतिष परामर्श लिया?',
    },
    answer: {
      en: 'No. We never send physical mail, SMS blasts, or surprise calls. You control when and how you message on WhatsApp, and you may use a nickname during your initial inquiry.',
      hi: 'बिल्कुल नहीं। हम कोई डाक, अनावश्यक SMS या अचानक कॉल नहीं करते। आप अपनी सुविधा से संदेश भेज सकती हैं और चाहें तो शुरुआत में केवल पहला नाम लिख सकती हैं।',
    },
  },
  {
    id: 'p-2',
    category: 'privacy',
    question: {
      en: 'Is this truly run by a woman only? Will a man ever answer my call?',
      hi: 'क्या वास्तव में केवल बुलबुल जोशी जी ही कॉल उठाती हैं? कोई पुरुष तो नहीं?',
    },
    answer: {
      en: 'Yes—100% female-led. Every birth chart study, WhatsApp reply, and video/audio session is handled personally by Astro Bulbul Joshi.',
      hi: 'जी हाँ—१००% महिला-संचालित। प्रत्येक कुंडली, WhatsApp संदेश और कॉल स्वयं एस्ट्रो बुलबुल जोशी द्वारा लिया जाता है।',
    },
  },
  {
    id: 'p-3',
    category: 'privacy',
    question: {
      en: 'Can I request audio call or WhatsApp voice notes instead of video?',
      hi: 'क्या वीडियो के बजाय केवल ऑडियो कॉल या वॉइस नोट पर बात हो सकती है?',
    },
    answer: {
      en: 'Of course! Many girls living with family or roommates prefer quiet WhatsApp voice notes or audio-only calls. Just pick your comfort option while booking.',
      hi: 'बिल्कुल! परिवार या हॉस्टल में रहने वाली कई युवतियाँ वॉइस नोट या ऑडियो कॉल पसंद करती हैं। बुकिंग के समय अपनी सुविधा चुनें।',
    },
  },
  {
    id: 'l-1',
    category: 'love',
    question: {
      en: 'Will you tell me the truth about my breakup—even if reconciliation isn’t aligned?',
      hi: 'क्या आप मेरे ब्रेकअप के बारे में सच्ची बात बताएँगी, चाहे पुनर्मिलन का योग न हो?',
    },
    answer: {
      en: 'Always. Honest, kind clarity protects your heart and time far better than false hope. If reconnection looks supportive, we show the timing; if moving forward is healthier, we help you heal with strength.',
      hi: 'हमेशा। झूठी उम्मीद से कहीं बेहतर सच्ची स्पष्टता है। यदि मिलन का योग है तो समय बताएँगे, और यदि आगे बढ़ना हितकर है तो शांति से संभलने की राह।',
    },
  },
  {
    id: 'l-2',
    category: 'love',
    question: {
      en: 'I do not know my partner’s exact birth time. Can I still check compatibility?',
      hi: 'मुझे साथी का सही जन्म समय नहीं पता, फिर भी क्या मिलान संभव है?',
    },
    answer: {
      en: 'Yes! Using birth dates (Numerology), Moon chart tendencies, and intuitive Tarot spreads, Bulbul Joshi still gives clear relationship guidance without requiring an exact minute.',
      hi: 'जी हाँ! जन्म तिथि (अंकज्योतिष), चंद्र भाव और टैरो कार्ड की सहायता से बिना सही समय के भी स्पष्ट मार्गदर्शन मिलता है।',
    },
  },
  {
    id: 'g-1',
    category: 'global',
    question: {
      en: 'How do consultations work for women in UK, USA, UAE, Canada & Australia?',
      hi: 'ब्रिटेन, अमेरिका, दुबई, कनाडा या ऑस्ट्रेलिया से परामर्श कैसे होता है?',
    },
    answer: {
      en: 'It is effortless. Message on WhatsApp or reserve a slot with your city/timezone—Bulbul Joshi offers morning and late-evening IST slots that align neatly with GMT, GST, EST, PST, and AEST.',
      hi: 'बहुत सरल है। अपने शहर के समय के साथ WhatsApp पर संदेश भेजें—सुबह व देर शाम के स्लॉट विदेश के समय से आसानी से मेल खाते हैं।',
    },
  },
  {
    id: 'g-2',
    category: 'global',
    question: {
      en: 'Why are consultation charges not displayed on the website?',
      hi: 'वेबसाइट पर परामर्श राशि क्यों नहीं दिखाई गई है?',
    },
    answer: {
      en: 'Every woman’s situation is unique—whether it is one quick Tarot question or a detailed Kundli & marriage review. So we discuss consultation details calmly and privately with you on call or WhatsApp before beginning.',
      hi: 'हर महिला की स्थिति अलग होती है—कभी केवल एक टैरो प्रश्न तो कभी संपूर्ण कुंडली व विवाह मार्गदर्शन। इसलिए परामर्श की सभी बातें शुरू करने से पहले कॉल या WhatsApp पर निजी रूप से तय की जाती हैं।',
    },
  },
  {
    id: 'r-1',
    category: 'remedies',
    question: {
      en: 'Can I follow remedies while living in a hostel, PG, or shared flat abroad?',
      hi: 'क्या हॉस्टल, पीजी या विदेश के फ्लैट में रहकर भी उपाय किए जा सकते हैं?',
    },
    answer: {
      en: 'Yes! Every remedy is kept practical, discreet, and affordable—like gentle morning affirmations, simple colors, mindful habits, charity, or a short mantra you can do privately.',
      hi: 'जी हाँ! हर उपाय सरल व शांत होता है—जैसे छोटा मंत्र, शुभ रंग, ध्यान और सकारात्मक दिनचर्या जिसे आप कहीं भी चुपचाप अपना सकती हैं।',
    },
  },
  {
    id: 'r-2',
    category: 'remedies',
    question: {
      en: 'Do you force clients to buy gemstones or expensive pujas?',
      hi: 'क्या आप महंगे रत्न या पूजा खरीदने के लिए कहती हैं?',
    },
    answer: {
      en: 'Never. We do not sell forced rituals or pressure anyone into costly stones. Guidance always respects your budget and personal comfort.',
      hi: 'कभी नहीं। हम किसी पर महंगे रत्न या अनुष्ठान का दबाव नहीं डालते। सभी सुझाव आपकी सुविधा व बजट के अनुकूल होते हैं।',
    },
  },
] as const;

export const GLOBAL_TIMEZONE_GUIDE = [
  { region: { en: 'India', hi: 'भारत' }, tz: 'IST (UTC +5:30)', slot: '08:30 AM – 09:30 PM' },
  { region: { en: 'UK & Europe', hi: 'ब्रिटेन व यूरोप' }, tz: 'GMT / BST', slot: '07:00 AM – 04:30 PM' },
  { region: { en: 'UAE & Gulf', hi: 'दुबई व खाड़ी' }, tz: 'GST (UTC +4)', slot: '07:30 AM – 08:00 PM' },
  { region: { en: 'USA & Canada', hi: 'अमेरिका व कनाडा' }, tz: 'EST / PST', slot: '07:00 AM – 11:30 AM' },
  { region: { en: 'Australia & SG', hi: 'ऑस्ट्रेलिया व सिंगापुर' }, tz: 'AEST / SGT', slot: '01:00 PM – 09:30 PM' },
] as const;
