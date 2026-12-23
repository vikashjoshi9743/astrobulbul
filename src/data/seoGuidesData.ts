import type { LocalizedText } from '@/src/types/i18n';
import { ROUTES } from '@/src/lib/routes';

export interface GuideSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
}

export interface SeoGuideArticle {
  slug: string;
  path: string;
  cluster: 'love' | 'marriage' | 'abroad' | 'healing';
  clusterLabel: LocalizedText;
  readTime: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  targetMarkets: string;
  primaryKeyword: string;
  title: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  summary: LocalizedText;
  sections: GuideSection[];
  faq: {
    q: LocalizedText;
    a: LocalizedText;
  };
  relatedServicePath: string;
  relatedServiceLabel: LocalizedText;
}

export const SEO_GUIDES: SeoGuideArticle[] = [
  {
    slug: 'manglik-myth-vs-reality-for-women',
    path: `${ROUTES.guides}/manglik-myth-vs-reality-for-women`,
    cluster: 'marriage',
    clusterLabel: { en: 'Marriage & Compatibility', hi: 'विवाह व गुण मिलान' },
    readTime: { en: '5 min read', hi: '5 मिनट अध्ययन' },
    image: '/src/assets/images/vivah_milan_emotional_1797834508556.webp',
    imageAlt: {
      en: 'Fresh jasmine and rose petals representing calm, fear-free Kundli matching for women',
      hi: 'भय-मुक्त वैदिक गुण मिलान और मांगलिक सच्चाई दर्शाता चित्र',
    },
    targetMarkets: 'India, UK, Canada, USA',
    primaryKeyword: 'manglik dosha myth vs reality for girls',
    title: {
      en: 'Manglik Dosha: Calm Myth vs Reality for Women & Families',
      hi: 'मांगलिक दोष: भ्रम बनाम सच्चाई — बेटियों व परिवारों के लिए सरल मार्गदर्शन',
    },
    seoTitle: {
      en: 'Manglik Dosha Myth vs Reality for Women | Bulbul Joshi',
      hi: 'मांगलिक दोष: भ्रम बनाम सच्चाई | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Understand Manglik Dosha calmly without fear. Learn how classical Navamsha checks and cancellation rules protect good relationships for women.',
      hi: 'मांगलिक दोष से डरें नहीं—सटीक नवांश जांच व परिहार नियमों को सरल भाषा में समझें जिससे कोई अच्छा रिश्ता अधूरा न छूटे।',
    },
    summary: {
      en: 'For generations, a single software label—“Manglik”—has created unnecessary panic inside loving families. Here is what classical Jyotisha actually evaluates before drawing conclusions.',
      hi: 'अक्सर सिर्फ एक "मांगलिक" शब्द के कारण अच्छे और सच्चे रिश्ते टूट जाते हैं। जानें कि शास्त्रीय ज्योतिष वास्तव में क्या देखता है।',
    },
    sections: [
      {
        heading: {
          en: '1. Why One Placement Never Decides an Entire Marriage',
          hi: '1. केवल एक ग्रह स्थिति पूरा विवाह तय नहीं करती',
        },
        paragraphs: [
          {
            en: 'Mars (Mangal) represents energy, courage, honesty, and emotional drive. Checking only the Lagna chart without examining the Moon chart, Venus strength, Navamsha (D9), and Jupiter’s protective aspect produces incomplete, fear-driven conclusions.',
            hi: 'मंगल ऊर्जा, साहस और स्पष्टवादिता का ग्रह है। चंद्र कुंडली, शुक्र की स्थिति, नवांश (D9) और गुरु की शुभ दृष्टि देखे बिना केवल लग्न से निष्कर्ष निकालना अधूरा होता है।',
          },
          {
            en: 'In traditional Parashari principles, there are more than a dozen cancellation (Parihara) conditions where Mars operates peacefully and constructively—especially when both partners share mature communication.',
            hi: 'पाराशरी ज्योतिष में अनेक परिहार (निरस्तीकरण) नियम हैं जहाँ मंगल का प्रभाव अत्यंत संतुलित और सकारात्मक रूप से कार्य करता है।',
          },
        ],
      },
      {
        heading: {
          en: '2. Emotional Maturity Matters Alongside Planetary Timing',
          hi: '2. ग्रहों के साथ आपसी सम्मान और समझ भी उतनी ही ज़रूरी',
        },
        paragraphs: [
          {
            en: 'Whenever a family fears a mismatch, ask calmer questions: Do both partners listen respectfully during conflict? Are life values aligned across career, finances, and family boundaries? Good astrology supports wisdom—it never replaces human kindness.',
            hi: 'केवल गुणों की संख्या या लेबल देखने के बजाय यह देखें कि मतभेद के समय आपसी संवाद और सम्मान कैसा है। सही ज्योतिष भय नहीं, विवेक देता है।',
          },
        ],
      },
    ],
    faq: {
      q: {
        en: 'Should a happy relationship end solely because one partner is called Manglik?',
        hi: 'क्या केवल मांगलिक लेबल की वजह से एक खुशहाल रिश्ता तोड़ देना चाहिए?',
      },
      a: {
        en: 'No. Always review the complete Lagna, Moon, and Navamsha charts with a calm, experienced astrologer who evaluates cancellations honestly rather than creating panic.',
        hi: 'नहीं। किसी शांत और अनुभवी ज्योतिषी से लग्न, चंद्र और नवांश दोनों का पूर्ण विश्लेषण अवश्य करवाएँ।',
      },
    },
    relatedServicePath: ROUTES.loveMatch,
    relatedServiceLabel: {
      en: 'Check Calm Love Match & 36-Guna Tool',
      hi: 'भय-मुक्त गुण मिलान व मूलांक जांचें',
    },
  },
  {
    slug: 'love-marriage-delay-vedic-perspective',
    path: `${ROUTES.guides}/love-marriage-delay-vedic-perspective`,
    cluster: 'love',
    clusterLabel: { en: 'Love & Family Approval', hi: 'प्रेम विवाह व सहमति' },
    readTime: { en: '6 min read', hi: '6 मिनट अध्ययन' },
    image: '/src/assets/images/love_marriage_emotional_1797834508760.webp',
    imageAlt: {
      en: 'Young Indian couple smiling warmly holding hands representing patient love marriage clarity',
      hi: 'प्रेम विवाह में धैर्य और सकारात्मक पारिवारिक संवाद दर्शाता भारतीय जोड़ा',
    },
    targetMarkets: 'India, UAE, UK, Australia',
    primaryKeyword: 'love marriage delay vedic astrology timing',
    title: {
      en: 'Love Marriage Delay & Family Approval: Calm Vedic Timing',
      hi: 'प्रेम विवाह में देरी और परिवार की सहमति: शांत वैदिक दृष्टिकोण',
    },
    seoTitle: {
      en: 'Love Marriage Delay & Family Approval Timing Guide',
      hi: 'प्रेम विवाह में देरी व परिवार सहमति का समय | गाइड',
    },
    seoDescription: {
      en: 'Why do love marriage talks stall with parents? Discover how 5th, 7th, and 9th house dasha windows clarify timing without expensive rituals.',
      hi: 'जानें प्रेम विवाह में देरी और पारिवारिक हिचकिचाहट के पीछे दशा-गोचर की क्या भूमिका होती है—सरल और व्यावहारिक मार्गदर्शिका।',
    },
    summary: {
      en: 'Waiting while parents hesitate can drain both hope and emotional peace. Classical timing focuses on patience windows—not dramatic promises or costly remedies.',
      hi: 'जब परिवार सहमति देने में समय ले रहा हो तो मन अशांत हो जाना स्वाभाविक है। जानें सही समय और धैर्यपूर्ण संवाद का महत्व।',
    },
    sections: [
      {
        heading: {
          en: '1. Understanding the Three Relationship Houses',
          hi: '1. प्रेम विवाह से जुड़े तीन प्रमुख भाव',
        },
        paragraphs: [
          {
            en: 'In Vedic charts, the 5th house reflects affection and choice, the 7th house reflects marriage commitment, and the 9th house reflects family harmony and blessings. When Saturn or Rahu influences these temporarily, discussions feel slow even when affection is genuine.',
            hi: 'पंचम भाव स्नेह, सप्तम भाव विवाह और नवम भाव परिवार के आशीर्वाद से जुड़ा होता है। शनि या राहु के अस्थायी गोचर में बातें धीरे आगे बढ़ती हैं, भले ही भावनाएँ सच्ची हों।',
          },
        ],
      },
      {
        heading: {
          en: '2. Gentle Ways to Prepare Before Family Conversations',
          hi: '2. परिवार से बात करने से पहले शांत तैयारी',
        },
        paragraphs: [
          {
            en: 'Choose calm, unhurried times rather than debating during tense family gatherings. Let stability in career, respectful listening, and clear practical plans speak louder than urgency.',
            hi: 'तनावपूर्ण अवसरों के बजाय शांत समय में संवाद करें। करियर की स्थिरता, सम्मानजनक व्यवहार और स्पष्ट योजना परिवार का विश्वास धीरे-धीरे बढ़ाते हैं।',
          },
        ],
      },
    ],
    faq: {
      q: {
        en: 'Do expensive pujas guarantee parental approval?',
        hi: 'क्या महँगे उपायों से परिवार की सहमति पक्की हो जाती है?',
      },
      a: {
        en: 'No genuine astrologer can guarantee another person’s free will. Astrology helps clarify supportive timing and your own emotional composure.',
        hi: 'नहीं। कोई भी सच्चा ज्योतिषी किसी व्यक्ति की इच्छा की गारंटी नहीं दे सकता। ज्योतिष केवल सही समय और धैर्य समझने में सहायता करता है।',
      },
    },
    relatedServicePath: `${ROUTES.booking}?service=love-marriage`,
    relatedServiceLabel: {
      en: 'Book Private Love Marriage Guidance',
      hi: 'गोपनीय प्रेम विवाह परामर्श बुक करें',
    },
  },
  {
    slug: 'abroad-settlement-career-yoga-women',
    path: `${ROUTES.guides}/abroad-settlement-career-yoga-women`,
    cluster: 'abroad',
    clusterLabel: { en: 'Career & Global Settlement', hi: 'करियर व विदेश योग' },
    readTime: { en: '5 min read', hi: '5 मिनट अध्ययन' },
    image: '/src/assets/images/abroad_career_woman_1797834509747.webp',
    imageAlt: {
      en: 'Confident young Indian woman overlooking city skyline with journal representing abroad study and career yoga',
      hi: 'विदेश पढ़ाई, करियर और आत्मनिर्भरता के योग को दर्शाती भारतीय महिला',
    },
    targetMarkets: 'Canada, UK, Australia, USA, UAE',
    primaryKeyword: 'abroad settlement yoga astrology women',
    title: {
      en: 'Foreign Travel & Abroad Career Yoga for Ambitious Women',
      hi: 'महिलाओं हेतु विदेश यात्रा, पढ़ाई व करियर योग की सरल समझ',
    },
    seoTitle: {
      en: 'Abroad Settlement & Career Yoga Guide | Women NRI',
      hi: 'विदेश योग व करियर मार्गदर्शन | भारतीय महिलाएँ',
    },
    seoDescription: {
      en: 'Learn which Vedic houses—9th, 10th, and 12th—reflect study, career growth, and living abroad in the UK, Canada, USA, Australia, or UAE.',
      hi: 'UK, कनाडा, USA, ऑस्ट्रेलिया व UAE में पढ़ाई, नौकरी व विदेश बसने के संकेतों को वैदिक ज्योतिष के 9वें, 10वें व 12वें भाव से समझें।',
    },
    summary: {
      en: 'Moving abroad is both exciting and uncertain. Reading classical travel houses offers reflective clarity alongside practical career and visa planning.',
      hi: 'विदेश में पढ़ाई या करियर बनाना रोमांचक भी है और चुनौतीपूर्ण भी। जानें कि कुंडली में विदेश योग किस प्रकार देखा जाता है।',
    },
    sections: [
      {
        heading: {
          en: '1. The Role of the 9th, 10th, and 12th Houses',
          hi: '1. नवम, दशम और द्वादश भाव की भूमिका',
        },
        paragraphs: [
          {
            en: 'Long journeys and higher learning appear through the 9th house, career ambition through the 10th, and distant lands or international residences through the 12th. When active Vimshottari Dasha periods connect these houses, relocation opportunities tend to unfold more naturally.',
            hi: 'उच्च शिक्षा व लंबी यात्रा नवम भाव, करियर दशम भाव और विदेश निवास द्वादश भाव से देखा जाता है। जब महादशा इन भावों से जुड़ती है तब अवसर सहजता से बनते हैं।',
          },
        ],
      },
      {
        heading: {
          en: '2. Astrology Supports Planning—Not Immigration Law',
          hi: '2. ज्योतिष योजना में सहायक है—कानूनी सलाह का विकल्प नहीं',
        },
        paragraphs: [
          {
            en: 'Always rely on licensed consultants and official university/embassy channels for visa applications. Use planetary timing purely for personal reflection, pacing big transitions, and balancing homesickness.',
            hi: 'वीज़ा व आवेदन के लिए हमेशा आधिकारिक सलाहकार और सरकारी निर्देशों का पालन करें। ज्योतिष का उपयोग केवल आत्म-विश्वास और समय-नियोजन हेतु करें।',
          },
        ],
      },
    ],
    faq: {
      q: {
        en: 'Does everyone with Rahu in the 12th house move abroad?',
        hi: 'क्या द्वादश भाव में राहु होने से हर व्यक्ति विदेश जाता है?',
      },
      a: {
        en: 'Not automatically. Supporting dasha periods, Moon/Ascendant strength, and personal preparation must align together.',
        hi: 'नहीं। इसके साथ दशा, लग्न-चंद्र की स्थिति और आपके व्यक्तिगत प्रयासों का मेल आवश्यक होता है।',
      },
    },
    relatedServicePath: `${ROUTES.booking}?service=abroad-visa-career`,
    relatedServiceLabel: {
      en: 'Explore Abroad & Career Consultation',
      hi: 'विदेश व करियर परामर्श स्लॉट बुक करें',
    },
  },
  {
    slug: 'healing-after-breakup-dignity-clarity',
    path: `${ROUTES.guides}/healing-after-breakup-dignity-clarity`,
    cluster: 'healing',
    clusterLabel: { en: 'Emotional Healing', hi: 'मन की शांति व स्पष्टता' },
    readTime: { en: '4 min read', hi: '4 मिनट अध्ययन' },
    image: '/src/assets/images/breakup_healing_emotional_1797834507977.webp',
    imageAlt: {
      en: 'Thoughtful woman holding warm cup of tea by sunlight window reflecting calm healing after a breakup',
      hi: 'ब्रेकअप के बाद शांति और आत्म-सम्मान के साथ आगे बढ़ती युवती',
    },
    targetMarkets: 'India, USA, Canada, UK, Australia, UAE',
    primaryKeyword: 'healing after breakup astrology clarity women',
    title: {
      en: 'Healing After a Breakup: Finding Clarity Without False Hope',
      hi: 'ब्रेकअप के बाद संभलना: बिना झूठी उम्मीद के सच्ची स्पष्टता',
    },
    seoTitle: {
      en: 'Healing After Breakup: Honest Clarity | Bulbul Joshi',
      hi: 'ब्रेकअप के बाद मन की शांति व स्पष्टता | गाइड',
    },
    seoDescription: {
      en: 'A gentle, respectful guide for women navigating silence or heartbreak—why honest timing and self-worth heal deeper than false promises.',
      hi: 'ब्रेकअप, दूरी या अचानक चुप्पी से गुज़र रही महिलाओं के लिए एक संवेदनशील मार्गदर्शिका—सच्ची स्पष्टता और आत्म-सम्मान क्यों ज़रूरी है।',
    },
    summary: {
      en: 'Heartbreak feels heavier when you keep waiting in silence without honest answers. Here is how calm perspective helps you protect your peace and self-respect.',
      hi: 'अचानक चुप्पी या टूटते रिश्ते का दर्द तब और बढ़ जाता है जब कोई सच्चा उत्तर न मिले। जानें आत्म-सम्मान के साथ शांति कैसे पाएँ।',
    },
    sections: [
      {
        heading: {
          en: '1. Why Honest Timing Brings Deeper Relief Than False Hope',
          hi: '1. झूठी उम्मीद से कहीं बेहतर है सच्ची स्पष्टता',
        },
        paragraphs: [
          {
            en: 'Real peace begins when someone tells you the truth gently instead of keeping you emotionally suspended. Understanding whether a Moon or Saturn phase is inviting pause versus closure helps you breathe again.',
            hi: 'जब कोई संवेदनशीलता से सच्चाई बताता है तब मन का बोझ हल्का होता है। यह समझना कि वर्तमान चरण अस्थायी ठहराव है या आगे बढ़ने का संकेत, नई शक्ति देता है।',
          },
        ],
      },
      {
        heading: {
          en: '2. Gentle Grounding Steps While You Heal',
          hi: '2. भावनात्मक स्वास्थ्य हेतु सरल दैनिक कदम',
        },
        paragraphs: [
          {
            en: 'Step back from obsessive chart-checking, mute draining notifications, speak with trusted friends or qualified counselors when distress feels overwhelming, and give yourself quiet mornings with warmth and sunlight.',
            hi: 'बार-बार पुराने संदेश देखने से बचें, मन को शांत रखें, यदि दुख अधिक लगे तो किसी विश्वसनीय मित्र या प्रोफेशनल काउंसलर से बात करें, और स्वयं को समय दें।',
          },
        ],
      },
    ],
    faq: {
      q: {
        en: 'Should astrology replace professional mental-health support after severe distress?',
        hi: 'क्या गहरा तनाव होने पर ज्योतिष मानसिक स्वास्थ्य सहायता का विकल्प है?',
      },
      a: {
        en: 'Never. Spiritual reflection offers perspective, but if anxiety or sadness feels overwhelming, always reach out to a licensed therapist or doctor.',
        hi: 'बिल्कुल नहीं। गहरा तनाव या अवसाद महसूस होने पर सदैव योग्य चिकित्सक या काउंसलर से सहायता लें।',
      },
    },
    relatedServicePath: `${ROUTES.booking}?service=breakup-healing`,
    relatedServiceLabel: {
      en: 'Book Private Heart & Healing Talk',
      hi: 'गोपनीय ब्रेकअप स्पष्टता कॉल बुक करें',
    },
  },
  {
    slug: '36-guna-kundli-matching-guide-women',
    path: `${ROUTES.guides}/36-guna-kundli-matching-guide-women`,
    cluster: 'marriage',
    clusterLabel: { en: 'Marriage & Compatibility', hi: 'विवाह व गुण मिलान' },
    readTime: { en: '6 min read', hi: '6 मिनट अध्ययन' },
    image: '/src/assets/images/vivah_milan_emotional_1797834508556.webp',
    imageAlt: {
      en: 'Traditional 36-Guna Ashtakoota Kundli matching calm guide for Indian women and families',
      hi: '36 गुण अष्टकूट कुंडली मिलान और नवांश समझाने वाला चित्र',
    },
    targetMarkets: 'India, UK, Canada, USA, UAE',
    primaryKeyword: '36 guna kundli matching beyond score',
    title: {
      en: '36-Guna Kundli Matching: What Really Matters Beyond the Score',
      hi: '36 गुण मिलान: स्कोर के अलावा किन बातों पर ध्यान देना ज़रूरी है',
    },
    seoTitle: {
      en: '36-Guna Kundli Matching Guide for Women | Bulbul Joshi',
      hi: '36 गुण मिलान गाइड | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Learn what Ashtakoota 36-Guna matching measures—and why Navamsha, Venus, Moon emotional harmony, and real communication matter far more than one number.',
      hi: 'अष्टकूट 36 गुण मिलान क्या बताता है और केवल नंबर से अधिक नवांश, शुक्र, चंद्र सामंजस्य व आपसी संवाद क्यों मायने रखते हैं—सरल भाषा में समझें।',
    },
    summary: {
      en: 'Many couples panic over 18 vs 28 Gunas. Classical compatibility looks deeper—comparing Moon comfort, communication style, values, and Navamsha (D9) steadiness together.',
      hi: 'कई बार केवल 18 या 28 गुण के नंबर से परिवार चिंतित हो जाते हैं। सही मिलान में चंद्रमा, संवाद, नवांश (D9) और जीवन मूल्यों को साथ देखा जाता है।',
    },
    sections: [
      {
        heading: {
          en: '1. Ashtakoota Checks Moon-to-Moon Comfort Only',
          hi: '1. अष्टकूट मुख्यतः चंद्र-मन के सामंजस्य को देखता है',
        },
        paragraphs: [
          {
            en: 'The traditional 36-point Ashtakoota table evaluates temperament, mental flow, care, and mutual respect based primarily on Moon signs and Nakshatras. It is a helpful starting lens, never the entire marriage report.',
            hi: 'पारंपरिक 36 गुण अष्टकूट मिलान मुख्य रूप से चंद्र राशि व नक्षत्र से मानसिक तालमेल और स्वभाव की जाँच करता है। यह एक उपयोगी शुरुआत है, पूरा निर्णय नहीं।',
          },
          {
            en: 'A strong Navamsha (D9), balanced 7th-house lord, supportive Venus and Jupiter periods, and healthy Dasha alignment often create far deeper harmony than a high raw score alone.',
            hi: 'संतुलित नवांश (D9), मजबूत सप्तम भाव, शुभ शुक्र-गुरु की स्थिति और अनुकूल दशाएँ अक्सर केवल अधिक गुणों से कहीं ज़्यादा गहरा सामंजस्य देती हैं।',
          },
        ],
      },
      {
        heading: {
          en: '2. Questions to Pair With Any Kundli Reading',
          hi: '2. कुंडली मिलान के साथ पूछे जाने वाले व्यावहारिक प्रश्न',
        },
        paragraphs: [
          {
            en: 'How do both partners handle disagreement? Do family expectations, career ambitions, and city preferences align? Astrology supports clear conversations—never rushed pressure.',
            hi: 'मतभेद होने पर दोनों कैसे बात करते हैं? क्या करियर, शहर और पारिवारिक अपेक्षाएँ मेल खाती हैं? ज्योतिष सही संवाद का सहारा है, जल्दबाज़ी का दबाव नहीं।',
          },
        ],
      },
    ],
    faq: {
      q: {
        en: 'Is a lower Guna score like 17 or 19 always a bad sign for marriage?',
        hi: 'क्या 17 या 19 जैसे कम गुण हमेशा विवाह के लिए अशुभ होते हैं?',
      },
      a: {
        en: 'No. Many loving, steady marriages have moderate Guna scores paired with strong Navamsha charts, compatible Dashas, and mature everyday communication.',
        hi: 'नहीं। अनेक सुखद और स्थिर विवाह मध्यम गुणों के साथ भी मजबूत नवांश, अनुकूल दशा और आपसी समझ के कारण अत्यंत सफल रहते हैं।',
      },
    },
    relatedServicePath: ROUTES.loveMatch,
    relatedServiceLabel: {
      en: 'Open Calm Love Match & 36-Guna Tool',
      hi: 'प्रेम मिलान व गुण जाँच टूल खोलें',
    },
  },
  {
    slug: 'career-job-change-timing-vedic-astrology',
    path: `${ROUTES.guides}/career-job-change-timing-vedic-astrology`,
    cluster: 'abroad',
    clusterLabel: { en: 'Career & Finance Clarity', hi: 'करियर व वित्त स्पष्टता' },
    readTime: { en: '5 min read', hi: '5 मिनट अध्ययन' },
    image: '/src/assets/images/career_varshphal_woman_1797834508147.webp',
    imageAlt: {
      en: 'Focused Indian woman reviewing career goals and Vedic Dasha timing by a sunlit window',
      hi: 'करियर बदलाव और दशा समय की योजना बनाती आत्मनिर्भर महिला',
    },
    targetMarkets: 'India, UK, Canada, USA, Australia, UAE',
    primaryKeyword: 'career job change timing vedic astrology women',
    title: {
      en: 'Career Growth & Job Change Timing: Reading Your 10th House Calmly',
      hi: 'करियर उन्नति व जॉब बदलने का सही समय: दशम भाव को सरल भाषा में समझें',
    },
    seoTitle: {
      en: 'Career & Job Change Timing Astrology | Bulbul Joshi',
      hi: 'करियर व जॉब बदलने का सही समय | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Explore how Vimshottari Dasha, Saturn transits, and Jupiter support clarify job switches, promotions, business starts, and financial independence for women.',
      hi: 'विंशोत्तरी दशा, शनि गोचर और गुरु की शुभ स्थिति से जॉब स्विच, प्रमोशन, बिजनेस शुरुआत और आर्थिक आत्मनिर्भरता का समय समझें।',
    },
    summary: {
      en: 'Stuck in a draining role or unsure when to switch jobs? Vedic timing helps you recognize preparation seasons versus breakthrough windows without impulsive risk.',
      hi: 'यदि वर्तमान नौकरी में ठहराव लगे या बदलाव का समय तय न हो पाए, तो वैदिक दशा अध्ययन तैयारी और अवसर के सही चरण को समझने में मदद करता है।',
    },
    sections: [
      {
        heading: {
          en: '1. Notice the Difference Between Preparation & Shift Windows',
          hi: '1. तैयारी के समय और बदलाव के अवसर में अंतर पहचानें',
        },
        paragraphs: [
          {
            en: 'Saturn transits often encourage skill-building, stronger boundaries, and steady patience, while Jupiter transits and supportive 10th/11th house Dashas frequently open promotion, interview, and salary-growth windows.',
            hi: 'शनि गोचर अक्सर कौशल विकास और धैर्य सिखाता है, जबकि गुरु गोचर और अनुकूल दशम-एकादश दशाएँ प्रमोशन, नए अवसर और आय वृद्धि के द्वार खोलती हैं।',
          },
        ],
      },
      {
        heading: {
          en: '2. Pair Chart Insight With Practical Career Steps',
          hi: '2. ज्योतिषीय समझ को व्यावहारिक तैयारी से जोड़ें',
        },
        paragraphs: [
          {
            en: 'Use calm chart clarity to schedule portfolio updates, certifications, and salary discussions thoughtfully—never as a substitute for real interviews or financial savings.',
            hi: 'कुंडली मार्गदर्शन का उपयोग सही समय पर रिज्यूमे, स्किल कोर्स और बचत योजना बनाने के लिए करें—यह परिश्रम का विकल्प नहीं, बल्कि सही दिशा है।',
          },
        ],
      },
    ],
    faq: {
      q: {
        en: 'Can astrology tell whether I should leave a job immediately?',
        hi: 'क्या ज्योतिष बताता है कि मुझे अभी तुरंत नौकरी छोड़ देनी चाहिए?',
      },
      a: {
        en: 'Astrology highlights timing tendencies and energy patterns, while leaving a job should always align with savings, signed offers, and personal wellbeing.',
        hi: 'ज्योतिष समय के रुझान दिखाता है; नौकरी छोड़ने का अंतिम निर्णय हमेशा बचत, नए ऑफर और व्यक्तिगत सुरक्षा को देखकर ही लेना चाहिए।',
      },
    },
    relatedServicePath: `${ROUTES.booking}?service=kundli-vishleshan`,
    relatedServiceLabel: {
      en: 'Book Career & Kundli Clarity Session',
      hi: 'करियर व कुंडली स्पष्टता सत्र बुक करें',
    },
  },
  {
    slug: 'married-life-emotional-distance-clarity',
    path: `${ROUTES.guides}/married-life-emotional-distance-clarity`,
    cluster: 'healing',
    clusterLabel: { en: 'Married Life Harmony', hi: 'वैवाहिक जीवन सामंजस्य' },
    readTime: { en: '5 min read', hi: '5 मिनट अध्ययन' },
    image: '/src/assets/images/sub_emotional_distance_trust_1797851344974.webp',
    imageAlt: {
      en: 'Warm tea moment symbolizing calm married life communication and emotional clarity',
      hi: 'वैवाहिक जीवन में शांत संवाद और भावनात्मक समझ दर्शाता चित्र',
    },
    targetMarkets: 'India, UK, Canada, USA, Australia, UAE',
    primaryKeyword: 'married life emotional distance astrology guidance',
    title: {
      en: 'Feeling Distant in Marriage? Calm Vedic Perspective Before Reacting',
      hi: 'वैवाहिक जीवन में बढ़ती दूरी? प्रतिक्रिया से पहले शांत वैदिक दृष्टिकोण',
    },
    seoTitle: {
      en: 'Married Life Emotional Distance Guide | Bulbul Joshi',
      hi: 'वैवाहिक जीवन में भावनात्मक दूरी गाइड | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'A gentle, non-judgmental guide for women facing silence, misunderstandings, or emotional distance in marriage—blending calm Vedic timing with healthy boundaries.',
      hi: 'शादी में खामोशी, गलतफहमी या भावनात्मक दूरी झेल रही महिलाओं के लिए शांत, भय-मुक्त वैदिक दृष्टिकोण और सम्मानजनक संवाद मार्गदर्शन।',
    },
    summary: {
      en: 'Temporary planetary stress can amplify silence or miscommunication between spouses. Calm chart reflection helps you distinguish passing strain from deeper patterns.',
      hi: 'कई बार अस्थायी ग्रह तनाव पति-पत्नी के बीच खामोशी और गलतफहमियाँ बढ़ा देता है। शांत अध्ययन से क्षणिक तनाव और स्थायी स्थिति का अंतर समझ आता है।',
    },
    sections: [
      {
        heading: {
          en: '1. Passing Pressure vs Long-Term Patterns',
          hi: '1. अस्थायी दबाव बनाम लंबे समय के पैटर्न',
        },
        paragraphs: [
          {
            en: 'Reviewing Moon, Mercury (communication), Venus (warmth), and ongoing Saturn or Rahu-Ketu periods across both charts helps clarify whether a couple is moving through a tiring phase or a structural mismatch.',
            hi: 'दोनों कुंडलियों में चंद्र, बुध (संवाद), शुक्र (स्नेह) और शनि या राहु-केतु की दशाएँ देखने से यह स्पष्ट होता है कि समस्या अस्थायी दौर है या गहरी असमानता।',
          },
        ],
      },
      {
        heading: {
          en: '2. Protect Your Self-Respect and Safety First',
          hi: '2. आत्मसम्मान और सुरक्षा सदैव सर्वोपरि',
        },
        paragraphs: [
          {
            en: 'Gentle remedies and calmer timing support healthy relationships, but respect and safety are non-negotiable. Never feel pressured to stay silently in unsafe or abusive situations.',
            hi: 'सरल उपाय और शांत संवाद केवल सम्मानजनक रिश्तों में सहायक होते हैं; किसी भी असुरक्षित या अपमानजनक परिस्थिति में अपनी सुरक्षा व आत्मसम्मान को प्रथम रखें।',
          },
        ],
      },
    ],
    faq: {
      q: {
        en: 'Is my marriage consultation kept completely private from family?',
        hi: 'क्या मेरा वैवाहिक परामर्श परिवार से पूरी तरह गोपनीय रहता है?',
      },
      a: {
        en: 'Yes. Every consultation is conducted privately woman-to-woman with Astro Bulbul Joshi only. Notes are never shared with spouses or relatives.',
        hi: 'हाँ। प्रत्येक परामर्श पूरी तरह गोपनीय रूप से केवल एस्ट्रो बुलबुल जोशी के साथ महिला-से-महिला संवाद में होता है।',
      },
    },
    relatedServicePath: `${ROUTES.services}?category=married-life`,
    relatedServiceLabel: {
      en: 'Explore Married Life Readings',
      hi: 'वैवाहिक जीवन परामर्श देखें',
    },
  },
  {
    slug: 'love-marriage-family-approval-astrology',
    path: `${ROUTES.guides}/love-marriage-family-approval-astrology`,
    cluster: 'love',
    clusterLabel: { en: 'Love & Family Approval', hi: 'प्रेम विवाह व सहमति' },
    readTime: { en: '5 min read', hi: '5 मिनट अध्ययन' },
    image: '/src/assets/images/love_marriage_emotional_1797834508760.webp',
    imageAlt: {
      en: 'Loving Indian couple smiling gently representing respectful love marriage family approval',
      hi: 'प्रेम विवाह में पारिवारिक सहमति व शांत संवाद दर्शाता चित्र',
    },
    targetMarkets: 'India, UK, Canada, USA, Australia, UAE',
    primaryKeyword: 'love marriage family approval vedic astrology',
    title: {
      en: 'Love Marriage & Family Approval: Timing Calm Conversations',
      hi: 'प्रेम विवाह और परिवार की सहमति: सही समय पर शांत संवाद कैसे करें',
    },
    seoTitle: {
      en: 'Love Marriage Family Approval Astrology | Bulbul Joshi',
      hi: 'प्रेम विवाह व परिवार सहमति गाइड | एस्ट्रो बुलबुल जोशी',
    },
    seoDescription: {
      en: 'Learn how 4th, 5th, and 7th house periods help women choose calmer, more receptive windows to discuss love marriage respectfully with parents.',
      hi: 'चतुर्थ, पंचम व सप्तम भाव के समय से जानें कि माता-पिता के सामने प्रेम विवाह की बात शांति और सम्मान के साथ रखने का अनुकूल दौर कब है।',
    },
    summary: {
      en: 'Most family resistance softens when discussions happen patiently during receptive times rather than in the heat of arguments.',
      hi: 'अक्सर परिवार का विरोध बहस के बजाय सही समय, धैर्य और सम्मानजनक संवाद से धीरे-धीरे नरम पड़ता है।',
    },
    sections: [
      {
        heading: {
          en: '1. Why Timing the Conversation Changes Its Tone',
          hi: '1. सही समय पर बात रखने से संवाद का स्वर बदलता है',
        },
        paragraphs: [
          {
            en: 'In Vedic astrology, the 4th house reflects home harmony and parents’ comfort, the 5th house love, and the 7th house marriage commitment. Supportive Jupiter or Venus sub-periods often soften rigid viewpoints.',
            hi: 'वैदिक ज्योतिष में चतुर्थ भाव घर की शांति और माता-पिता की भावना, पंचम प्रेम, और सप्तम विवाह को दर्शाता है। गुरु या शुक्र की शुभ अंतर्दशा संवाद को सहज बनाती है।',
          },
        ],
      },
      {
        heading: {
          en: '2. Build Trust Through Stability, Not Ultimatums',
          hi: '2. ज़िद नहीं, स्थिरता और सम्मान से विश्वास जीतें',
        },
        paragraphs: [
          {
            en: 'Parents frequently worry about long-term security and respect. Showing calm career stability, honest communication, and patience alongside favorable chart timing builds lasting family warmth.',
            hi: 'अधिकतर माता-पिता भविष्य की सुरक्षा को लेकर चिंतित रहते हैं। अनुकूल समय के साथ स्थिर करियर, स्पष्ट संवाद और धैर्य परिवार का भरोसा मजबूत करते हैं।',
          },
        ],
      },
    ],
    faq: {
      q: {
        en: 'Can astrology guarantee that parents will agree to a love marriage?',
        hi: 'क्या ज्योतिष माता-पिता की सहमति की गारंटी दे सकता है?',
      },
      a: {
        en: 'No honest astrologer promises guarantees. What Jyotisha genuinely offers is calm timing insight so you approach family conversations with steadier patience and wisdom.',
        hi: 'कोई भी ईमानदार ज्योतिषी गारंटी नहीं देता। ज्योतिष आपको सही समय और धैर्य की समझ देता है जिससे पारिवारिक संवाद अधिक शांत व संतुलित रहे।',
      },
    },
    relatedServicePath: `${ROUTES.booking}?service=love-marriage`,
    relatedServiceLabel: {
      en: 'Book Private Love Marriage Reading',
      hi: 'गोपनीय प्रेम विवाह परामर्श बुक करें',
    },
  },
];

export function getGuideBySlug(slug: string): SeoGuideArticle | undefined {
  return SEO_GUIDES.find((g) => g.slug === slug);
}
