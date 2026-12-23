import type { MainServiceCategory, SubServiceItem } from '@/src/data/serviceCategoriesData';
import type { SupportedLanguage } from '@/src/types/i18n';

interface BulletPair {
  en: readonly [string, string];
  hi: readonly [string, string];
}

const SUB_SERVICE_BULLETS: Record<string, BulletPair> = {
  // 1. Love & Relationship (9)
  'love-problems': {
    en: ['Understand repeating emotional blocks', 'Calm timing for clearer conversations'],
    hi: ['बार-बार आने वाली उलझनों की समझ', 'बेहतर बातचीत का शांत व सही समय'],
  },
  'breakup-separation': {
    en: ['Why separation feels heavy right now', 'Peaceful healing & next emotional phase'],
    hi: ['अलगाव का वर्तमान भावनात्मक चक्र', 'मन की शांति व आगे बढ़ने की दिशा'],
  },
  'ex-partner-reading': {
    en: ['Honest reconnection timing overview', 'Clarity before reaching out again'],
    hi: ['दोबारा जुड़ने के सच्चे योग व समय', 'पहल करने से पहले स्पष्ट समझ'],
  },
  'one-sided-love': {
    en: ['Read mutual attraction & effort cues', 'Protect your heart & self-worth'],
    hi: ['आपसी भावनाओं व झुकाव की परख', 'अपने आत्मसम्मान व मन की सुरक्षा'],
  },
  'cheating-trust-issues': {
    en: ['Spot honesty patterns in the chart', 'Steady guidance to rebuild peace'],
    hi: ['कुंडली में विश्वास व पारदर्शिता संकेत', 'मन की शांति वापस पाने की दिशा'],
  },
  'relationship-compatibility': {
    en: ['Emotional pace & communication match', 'Strengths vs. everyday friction areas'],
    hi: ['भावनात्मक तालमेल व संवाद मिलान', 'रिश्ते की मजबूती व संवेदनशील पहलू'],
  },
  'soulmate-reading': {
    en: ['Partner traits from your D9 chart', 'Likely window to meet meaningful love'],
    hi: ['नवांश अनुसार भावी साथी के गुण', 'सच्चे संबंध से जुड़ने का संभावित समय'],
  },
  'twin-flame-reading': {
    en: ['Karmic bond & Rahu–Ketu insights', 'Emotional balance over intense cycles'],
    hi: ['गहरे कार्मिक व राहु-केतु संकेत', 'तीव्र भावनाओं में संतुलन की सलाह'],
  },
  'long-distance-relationship': {
    en: ['Bridge distance & reunion timing', 'Trust habits for different time zones'],
    hi: ['दूरी कम होने व मिलन का समय', 'अलग समय-क्षेत्र में विश्वास की आदतें'],
  },

  // 2. Marriage Astrology (8)
  'marriage-prediction': {
    en: ['Favourable dasha windows for marriage', 'Natural readiness & commitment signs'],
    hi: ['विवाह हेतु सबसे अनुकूल दशा समय', 'सही संबंध व प्रतिबद्धता के योग'],
  },
  'marriage-delay': {
    en: ['Identify Saturn or transit slowdowns', 'Gentle, fear-free timing remedies'],
    hi: ['शनि या गोचर से देरी का कारण', 'बिना डर के सरल व शांत उपाय'],
  },
  'love-marriage': {
    en: ['Chances of family warmth & approval', 'Right timing to introduce your partner'],
    hi: ['परिवार की सहमति व शुभ समय', 'साथी से परिचित कराने का सही अवसर'],
  },
  'arranged-marriage': {
    en: ['Spot genuine family alliance timing', 'Checklist for calm alliance talks'],
    hi: ['अच्छे रिश्ते जुड़ने का अनुकूल समय', 'बातचीत के लिए शांत व सटीक बिंदु'],
  },
  'future-life-partner': {
    en: ['Nature, values & career overview', 'First-meeting & emotional harmony clues'],
    hi: ['भावी साथी का स्वभाव व जीवनमूल्य', 'पहली भेंट व आपसी समझ के संकेत'],
  },
  'kundli-matching': {
    en: ['Honest Ashtakoot & Navamsha check', 'Calm view beyond scary Manglik myths'],
    hi: ['अष्टकूट व नवांश का सच्चा मिलान', 'मांगलिक भ्रम से परे शांत व्याख्या'],
  },
  'second-marriage': {
    en: ['Compassionate review of a fresh start', 'Stability & emotional safety timing'],
    hi: ['नई शुरुआत हेतु संवेदनशील विश्लेषण', 'स्थिरता व भावनात्मक सुख का समय'],
  },
  'marriage-compatibility': {
    en: ['Long-term home & values alignment', 'Balance expectations with both families'],
    hi: ['दीर्घकालिक सुख व मूल्यों का तालमेल', 'दोनों परिवारों में सहज संतुलन'],
  },

  // 3. Husband & Married Life (6)
  'husband-wife-problems': {
    en: ['Spot root triggers behind daily tension', 'Calm phrasing for harder talks'],
    hi: ['रोज़ के तनाव के मूल कारण की समझ', 'कठिन बातचीत में शांत संवाद तरीका'],
  },
  'marital-conflicts': {
    en: ['Check heated transit windows ahead', 'Steps to cool misunderstandings early'],
    hi: ['तनावपूर्ण गोचर समय की पहचान', 'गलतफ़हमी जल्दी शांत करने के उपाय'],
  },
  'emotional-distance': {
    en: ['Rebuild warmth & shared quiet time', 'Understand unspoken emotional needs'],
    hi: ['आपसी अपनापन व संवाद फिर जगाना', 'अनकही भावनात्मक ज़रूरतों की समझ'],
  },
  'trust-understanding': {
    en: ['Strengthen mutual respect & patience', 'Restore calm safety after doubts'],
    hi: ['आपसी सम्मान व धैर्य को बढ़ाना', 'शंकाओं के बाद फिर विश्वास जोड़ना'],
  },
  'in-laws-problems': {
    en: ['Healthy boundaries with family warmth', 'Timing when home tensions ease down'],
    hi: ['सम्मान के साथ शांत सीमाएँ बनाना', 'पारिवारिक तनाव कम होने का समय'],
  },
  'married-life-guidance': {
    en: ['Balance career, home & personal peace', 'Yearly harmony plan for both partners'],
    hi: ['करियर, घर व निजी शांति का संतुलन', 'दांपत्य सुख हेतु वार्षिक दिशा'],
  },

  // 4. Career & Finance (6)
  'career-prediction': {
    en: ['10th house strengths & best-fit roles', 'Strongest growth cycles this year'],
    hi: ['दशम भाव की शक्ति व उपयुक्त क्षेत्र', 'इस वर्ष प्रगति के प्रमुख चरण'],
  },
  'job-promotion': {
    en: ['Peak appraisal & recognition months', 'Best timing for interviews or switches'],
    hi: ['पदोन्नति व सम्मान के शुभ माह', 'इंटरव्यू या बदलाव का सही समय'],
  },
  'business-astrology': {
    en: ['Launch, expansion & partner fit check', 'Cash-flow stability & cautious months'],
    hi: ['नया काम, विस्तार व साझेदारी परख', 'स्थिर आय व सावधानी वाले माह'],
  },
  'financial-stability': {
    en: ['Savings flow & wealth yoga review', 'Simple habits for steadier money peace'],
    hi: ['धन योग व बचत स्थिरता का विश्लेषण', 'आर्थिक शांति हेतु सरल आदतें'],
  },
  'career-change': {
    en: ['When a fresh pivot feels supported', 'Compare stability vs. new direction'],
    hi: ['करियर बदलाव के लिए अनुकूल समय', 'स्थिरता व नई दिशा की स्पष्ट तुलना'],
  },
  'foreign-career-opportunities': {
    en: ['Overseas study & work transit check', 'Balanced view of relocation timing'],
    hi: ['विदेश शिक्षा व नौकरी के योग समय', 'शहर या देश बदलने का शांत विचार'],
  },

  // 5. Family & Children (5)
  'family-problems': {
    en: ['Calm recurring disagreements at home', 'Gentle timing for family discussions'],
    hi: ['घर के बार-बार उठते विवादों पर सलाह', 'पारिवारिक संवाद हेतु शांत समय'],
  },
  'family-harmony': {
    en: ['Lift heaviness in your living space', 'No-demolition home energy balance'],
    hi: ['घर के वातावरण में सकारात्मकता', 'बिना तोड़-फोड़ सरल ऊर्जा संतुलन'],
  },
  'children-parenting': {
    en: ['Nurture confidence & emotional security', 'Understand your child’s Moon temperament'],
    hi: ['आत्मविश्वास व भावनात्मक सुरक्षा', 'बच्चे के स्वभाव व चंद्र की समझ'],
  },
  'child-education': {
    en: ['Focus cycles & natural study strengths', 'Best stream or exam-prep windows'],
    hi: ['एकाग्रता व स्वाभाविक विषय रुचि', 'पढ़ाई व परीक्षा तैयारी के शुभ समय'],
  },
  'family-relationship-guidance': {
    en: ['Support elders, siblings & home peace', 'Kind boundaries without guilt'],
    hi: ['बड़ों व भाई-बहनों संग सहज संबंध', 'बिना अपराधबोध स्वस्थ सीमाएँ'],
  },

  // 6. Personal & Spiritual Growth (6)
  'life-path-reading': {
    en: ['Core strengths & long-term life themes', 'Align choices with your true pace'],
    hi: ['मूल शक्तियाँ व जीवन की प्रमुख दिशा', 'सच्ची प्राथमिकताओं के साथ निर्णय'],
  },
  'self-confidence': {
    en: ['Spot phases of self-doubt & hesitation', 'Simple routines to feel grounded again'],
    hi: ['संकोच व आत्म-संदेह के चक्र की समझ', 'आत्मविश्वास लौटाने की सरल आदतें'],
  },
  'personal-growth': {
    en: ['Habits & decisions that lift momentum', 'Let go of draining emotional patterns'],
    hi: ['उन्नति बढ़ाने वाली सरल आदतें', 'थकाने वाले विचारों से शांत दूरी'],
  },
  'spiritual-guidance': {
    en: ['Gentle mantra, breath & stillness path', 'Easy practices for home or hostel'],
    hi: ['सौम्य मंत्र, ध्यान व शांति मार्ग', 'घर या हॉस्टल में सहज अभ्यास'],
  },
  'future-prediction': {
    en: ['Month-by-month next-chapter highlights', 'Clear opportunities vs. patience phases'],
    hi: ['माहवार आने वाले समय की झलक', 'अवसर व धैर्य के चरणों की पहचान'],
  },
  'birth-chart-reading': {
    en: ['Full Lagna, Moon & Navamsha walkthrough', 'Plain-language answers with no jargon'],
    hi: ['लग्न, चंद्र व नवांश का सरल अध्ययन', 'बिना कठिन शब्दों के स्पष्ट उत्तर'],
  },

  // 7. Special Astrology Readings (6)
  'tarot-card-reading': {
    en: ['Fast clarity when birth time is missing', 'Focused spread for love or choices'],
    hi: ['जन्म समय न होने पर तुरंत स्पष्टता', 'प्रेम या निर्णय हेतु सरल कार्ड रीडिंग'],
  },
  'numerology-reading': {
    en: ['Name, birth & personal-year alignment', 'Lucky patterns for key milestones'],
    hi: ['नाम, मूलांक व व्यक्तिगत वर्ष मिलान', 'महत्वपूर्ण कार्यों हेतु शुभ अंक'],
  },
  'vedic-astrology': {
    en: ['Traditional Parashari dasha framework', 'Calm, practical modern-life answers'],
    hi: ['प्रामाणिक पाराशरी दशा विश्लेषण', 'आधुनिक जीवन हेतु शांत समाधान'],
  },
  'horoscope-reading': {
    en: ['Key transit shifts affecting your sign', 'Best days for talks, rest & planning'],
    hi: ['आपकी राशि पर प्रमुख गोचर प्रभाव', 'बातचीत, विश्राम व योजना के शुभ दिन'],
  },
  'planetary-remedies': {
    en: ['No scary rituals or costly gemstones', 'Everyday habits suited to your routine'],
    hi: ['कोई डरावना या महंगा अनुष्ठान नहीं', 'दिनचर्या में सहज सरल उपाय'],
  },
  'annual-prediction': {
    en: ['12-month love, career & health overview', 'Quarterly green-light planning guide'],
    hi: ['१२ माह का प्रेम, करियर व सुख सार', 'तिमाही अनुसार आगे बढ़ने की योजना'],
  },
};

export function buildSubServiceBullets(
  _category: MainServiceCategory,
  sub: SubServiceItem,
  language: SupportedLanguage
): string[] {
  const custom = SUB_SERVICE_BULLETS[sub.id];
  if (language === 'hi') {
    return [
      custom ? custom.hi[0] : 'आपकी स्थिति हेतु व्यक्तिगत विश्लेषण',
      custom ? custom.hi[1] : 'सरल व व्यावहारिक मार्गदर्शन',
      '1-on-1 गोपनीय महिला कॉल',
      'सरल दैनिक उपाय शामिल',
    ];
  }

  return [
    custom ? custom.en[0] : 'Tailored guidance for your question',
    custom ? custom.en[1] : 'Honest timing without false promises',
    'Private 1-on-1 video, phone or chat',
    'Gentle, practical everyday remedies',
  ];
}
