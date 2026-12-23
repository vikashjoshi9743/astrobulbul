import { useState } from 'react';
import { ArrowRight, Calendar, FileText, Lock, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';
import type { LocalizedText } from '@/src/types/i18n';

interface RoadmapTab {
  id: 'love' | 'healing' | 'career';
  label: LocalizedText;
  letterTitle: LocalizedText;
  metaLine: LocalizedText;
  sections: {
    heading: LocalizedText;
    visibleIntro: LocalizedText;
    blurredLines: readonly [LocalizedText, LocalizedText];
  }[];
  habitsHeading: LocalizedText;
  habits: readonly [LocalizedText, LocalizedText, LocalizedText];
}

const ROADMAP_TABS: readonly RoadmapTab[] = [
  {
    id: 'love',
    label: { en: 'Love Marriage Timeline', hi: 'प्रेम विवाह मार्गदर्शिका' },
    letterTitle: {
      en: 'Private Love & Family Conversation Patrika',
      hi: 'गोपनीय प्रेम व परिवार संवाद पत्रिका',
    },
    metaLine: {
      en: 'Prepared after your 1-on-1 call · English or Hindi PDF / WhatsApp Summary',
      hi: 'कॉल के बाद तैयार · अंग्रेज़ी या हिन्दी PDF / WhatsApp सारांश',
    },
    sections: [
      {
        heading: { en: '01 · Your Next Calm Window', hi: '०१ · आपका अगला सकारात्मक समय' },
        visibleIntro: {
          en: 'Clear dasha & transit window showing when emotional warmth and family openness flow naturally.',
          hi: 'दशा व गोचर का स्पष्ट समय, जब रिश्ते व परिवार में सहज बातचीत की संभावना बढ़ती है।',
        },
        blurredLines: [
          {
            en: 'Favourable Venus–Jupiter alignment opens between [month] and [month] for calm family talks.',
            hi: '[माह] से [माह] के बीच शुक्र-गुरु की शुभ स्थिति परिवार में शांत बातचीत के लिए अनुकूल रहेगी।',
          },
          {
            en: 'Avoid emotionally charged debates during [short transit window]; focus on warmth and patience.',
            hi: '[गोचर अवधि] में भावनात्मक बहस से बचें; धैर्य और स्नेह बनाए रखें।',
          },
        ],
      },
      {
        heading: { en: '02 · Compatibility Balance Summary', hi: '०२ · आपसी समझ व नवांश संतुलन' },
        visibleIntro: {
          en: 'Honest look at emotional pace, communication style, and Manglik myths—never fear-driven labels.',
          hi: 'भावनात्मक तालमेल, संवाद शैली और मांगलिक भ्रम की शांत व सच्ची व्याख्या।',
        },
        blurredLines: [
          {
            en: 'Emotional core (Moon) shows strong mutual care; communication differences soften with [approach].',
            hi: 'चंद्र संतुलन गहरा आपसी अपनापन दर्शाता है; संवाद की दूरियाँ [सही पहल] से शांत होंगी।',
          },
          {
            en: 'Navamsha (D9) cancels surface-level worry — no scary or expensive rituals required.',
            hi: 'नवांश कुंडली ऊपरी चिंता को शांत करती है — कोई डरावना या महंगा अनुष्ठान आवश्यक नहीं।',
          },
        ],
      },
    ],
    habitsHeading: {
      en: '03 · Gentle Daily Habits (Zero Costly Rituals)',
      hi: '०३ · ३ सरल दैनिक आदतें (कोई महंगा अनुष्ठान नहीं)',
    },
    habits: [
      { en: 'Short Friday gratitude or calming breath habit', hi: 'शुक्रवार को सरल शांत ध्यान व कृतज्ञता' },
      { en: 'Best tone & timing cues before family talks', hi: 'परिवार से बात करने का सही स्वर व समय' },
      { en: '7-day private WhatsApp follow-up check-in', hi: '७ दिनों तक १ गोपनीय फ़ॉलो-अप प्रश्न' },
    ],
  },
  {
    id: 'healing',
    label: { en: 'Breakup Closure & Healing', hi: 'ब्रेकअप शांति व स्पष्टता' },
    letterTitle: {
      en: 'Private Heart Clarity & Recovery Letter',
      hi: 'गोपनीय मन की स्पष्टता व शांति पत्रिका',
    },
    metaLine: {
      en: 'Compassionate, honest summary · Zero false hopes or fear tactics',
      hi: 'संवेदनशील व सच्चा सारांश · कोई झूठी उम्मीद या डर नहीं',
    },
    sections: [
      {
        heading: { en: '01 · Why This Phase Feels So Heavy', hi: '०१ · यह समय इतना भारी क्यों लग रहा है' },
        visibleIntro: {
          en: 'Understand your current Moon / Ketu / Saturn emotional cycle so you stop blaming yourself.',
          hi: 'अपनी वर्तमान चंद्र/केतु/शनि दशा को समझकर स्वयं को दोष देना बंद करें।',
        },
        blurredLines: [
          {
            en: 'Current emotional cycle naturally invites detachment and honest self-reflection until [window].',
            hi: '[समय अवधि] तक यह दशा स्वाभाविक रूप से आत्म-चिंतन और भावनात्मक विश्राम चाहती है।',
          },
          {
            en: 'Mental fog eases steadily once [next transit] brings grounded clarity back into focus.',
            hi: '[अगले गोचर] के साथ मन की उलझन धीरे-धीरे छँटती है और स्पष्टता लौटती है।',
          },
        ],
      },
      {
        heading: { en: '02 · Realistic Relationship Direction', hi: '०२ · रिश्ते की सच्ची दिशा' },
        visibleIntro: {
          en: 'Clear distinction between healthy space to reconnect versus when moving forward protects your dignity.',
          hi: 'स्पष्ट मार्गदर्शन कि कब शांत प्रतीक्षा उचित है और कब आगे बढ़ना आपके आत्मसम्मान के लिए बेहतर है।',
        },
        blurredLines: [
          {
            en: 'Communication window indicates [calm check-in or peaceful closure] rather than anxious waiting.',
            hi: 'संवाद योग बेचैन प्रतीक्षा के बजाय [शांत बातचीत या सम्मानजनक विराम] का संकेत देता है।',
          },
          {
            en: 'New emotional harmony opens gently after you reclaim daily rest and boundaries.',
            hi: 'नियमित विश्राम और आत्म-सम्मान के साथ नया भावनात्मक सुख धीरे-धीरे खुलता है।',
          },
        ],
      },
    ],
    habitsHeading: {
      en: '03 · Grounding Practices You Can Do Anywhere',
      hi: '०३ · कहीं भी करने योग्य शांत अभ्यास',
    },
    habits: [
      { en: '5-minute evening journaling prompt for calm sleep', hi: 'शांत नींद हेतु ५-मिनट लेखन अभ्यास' },
      { en: 'Discreet mantra suited for hostel, PG, or flat abroad', hi: 'हॉस्टल या विदेश के फ्लैट में सहज मंत्र' },
      { en: '7-day private check-in whenever waves feel heavy', hi: '७ दिनों तक गोपनीय फ़ॉलो-अप सहारा' },
    ],
  },
  {
    id: 'career',
    label: { en: 'Career & Abroad Window', hi: 'करियर व विदेश समय' },
    letterTitle: {
      en: '12-Month Career & Relocation Roadmap',
      hi: '१२-माह करियर व विदेश मार्गदर्शन पत्रिका',
    },
    metaLine: {
      en: 'Structured month-by-month outlook · Practical & reflective guidance',
      hi: 'मासिक योजना अनुसार साफ़ मार्गदर्शन · व्यावहारिक व स्पष्ट',
    },
    sections: [
      {
        heading: { en: '01 · Strongest Growth & Switch Months', hi: '०१ · प्रगति व नौकरी बदलाव के शुभ माह' },
        visibleIntro: {
          en: '10th & 11th house dasha windows highlighted cleanly so you plan interviews, exams, or moves calmly.',
          hi: 'दशम व एकादश भाव की दशा अनुसार इंटरव्यू, परीक्षा व बदलाव के लिए अनुकूल समय।',
        },
        blurredLines: [
          {
            en: 'Strong momentum for applications and negotiations rises between [quarter] and [month].',
            hi: '[तिमाही] से [माह] के बीच आवेदन, इंटरव्यू और पदोन्नति के लिए मजबूत गति बनेगी।',
          },
          {
            en: 'Focus on steady skill-building during [slower transit] before locking long-term shifts.',
            hi: '[धीमे गोचर] के दौरान बड़े बदलाव से पहले अपने कौशल और योजना को सुदृढ़ करें।',
          },
        ],
      },
      {
        heading: { en: '02 · Abroad & Relocation Indicators', hi: '०२ · विदेश व शहर बदलाव संकेत' },
        visibleIntro: {
          en: 'Thoughtful reflection on 12th house & Rahu/Jupiter cycles (not legal or immigration advice).',
          hi: 'द्वादश भाव व राहु/गुरु चक्र पर आध्यात्मिक चिंतन (यह कानूनी सलाह नहीं है)।',
        },
        blurredLines: [
          {
            en: 'Travel and overseas study/work energy strengthens gently around [target window].',
            hi: '[लक्षित अवधि] के आसपास यात्रा और विदेश अध्ययन/कार्य के योग अनुकूल होते हैं।',
          },
          {
            en: 'Balance homesickness with simple grounding routines and supportive weekly calls.',
            hi: 'सरल दिनचर्या और परिवार से नियमित संवाद के साथ नए शहर में संतुलन बना रहेगा।',
          },
        ],
      },
    ],
    habitsHeading: {
      en: '03 · Action Rhythm & Follow-Up',
      hi: '०३ · सरल कार्ययोजना व फ़ॉलो-अप',
    },
    habits: [
      { en: 'Monthly green-light vs. pause dates at a glance', hi: 'हर माह आगे बढ़ने व रुकने के शांत संकेत' },
      { en: 'Simple workspace direction tips (no demolition)', hi: 'बिना तोड़-फोड़ सरल कार्यस्थल वास्तु सुझाव' },
      { en: 'Written PDF kept private on your WhatsApp', hi: 'आपके WhatsApp पर निजी PDF सारांश' },
    ],
  },
] as const;

export function KeepsakeRoadmapPreview() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';
  const [activeTabId, setActiveTabId] = useState<RoadmapTab['id']>('love');

  const activeTab = ROADMAP_TABS.find((tab) => tab.id === activeTabId) ?? ROADMAP_TABS[0];

  return (
    <section
      id="keepsake-roadmap"
      aria-labelledby="keepsake-roadmap-heading"
      className="py-9 sm:py-12 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25"
    >
      <Container className="space-y-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div id="keepsake-roadmap-heading">
            <SectionHeading
              sanskritLabel={isHi ? 'कॉल के बाद लिखित मार्गदर्शन' : undefined}
              kicker={isHi ? 'परामर्श के बाद क्या मिलता है' : 'AFTER YOUR CALL · SAMPLE PREVIEW'}
              title={
                isHi
                  ? 'कोई डरावनी रिपोर्ट नहीं — एक शांत मार्गदर्शन पत्रिका'
                  : 'See What You Receive After Your Private Reading'
              }
              subtitle={
                isHi
                  ? 'नीचे नमूना झलक देखें—हर महिला को कॉल के बाद उसकी परिस्थिति के अनुसार निजी लिखित सारांश व सरल दैनिक आदतें मिलती हैं।'
                  : 'No scary computer printouts or red dosha warnings. Preview the calm, personal guidance letter you receive on WhatsApp or PDF after speaking with Bulbul Joshi.'
              }
            />
          </div>

          <div
            role="tablist"
            aria-label={isHi ? 'मार्गदर्शिका प्रकार चुनें' : 'Select roadmap sample'}
            className="flex flex-wrap items-center gap-2 shrink-0"
          >
            {ROADMAP_TABS.map((tab) => {
              const selected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    selected
                      ? 'bg-[#241937] text-[#FCF7ED]'
                      : 'bg-[#FFFDF9] text-[#433A4B] border border-[#C89535]/35 hover:text-[#231936]'
                  } ${isHi ? 'font-hindi' : ''}`}
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Frosted Keepsake Letter Preview */}
        <div className="relative rounded-3xl border border-[#C89535]/45 bg-[#FFFDF9] shadow-[0_24px_54px_-32px_rgba(35,25,54,0.28)] overflow-hidden">
          {/* Top Royal Plum Letterhead Strip */}
          <div className="bg-[#241937] text-[#FCF7ED] px-6 sm:px-9 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E6C272]">
                <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isHi ? 'नमूना मार्गदर्शन पत्रिका' : 'Sample Keepsake Guidance Letter'}</span>
              </p>
              <h3
                className={`text-lg sm:text-2xl font-semibold text-[#FCF7ED] ${
                  isHi ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {t(activeTab.letterTitle)}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start sm:self-center px-3.5 py-1.5 rounded-full border border-[#E6C272]/45 bg-[#352650] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#E6C272] shrink-0">
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'नमूना झलक' : 'Sample Preview'}</span>
            </span>
          </div>

          <div className="p-6 sm:p-9 space-y-7">
            <p className={`text-xs sm:text-sm font-medium text-[#6E6178] pb-4 border-b border-[#C89535]/20 ${isHi ? 'font-hindi' : ''}`}>
              {t(activeTab.metaLine)}
            </p>

            {/* Clear Headings + Artfully Frosted Private Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {activeTab.sections.map((sec) => (
                <div
                  key={sec.heading.en}
                  className="rounded-2xl border border-[#C89535]/25 bg-[#FCF7ED] p-5 space-y-3"
                >
                  <h4
                    className={`text-base sm:text-lg font-semibold text-[#231936] ${
                      isHi ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(sec.heading)}
                  </h4>
                  <p className={`text-xs sm:text-sm text-[#433A4B] leading-[1.65] ${isHi ? 'font-hindi' : ''}`}>
                    {t(sec.visibleIntro)}
                  </p>

                  {/* Artfully Blurred Personal Chart Details */}
                  <div
                    aria-label={
                      isHi
                        ? 'निजी कुंडली विवरण कॉल के बाद अनलॉक होते हैं'
                        : 'Personal chart notes are written specifically for you after your call'
                    }
                    className="relative rounded-xl border border-[#C89535]/25 bg-[#FFFDF9] p-4 overflow-hidden"
                  >
                    <div className={`space-y-2 text-xs sm:text-sm text-[#352C40] select-none blur-[4px] opacity-75 ${isHi ? 'font-hindi' : ''}`}>
                      <p>{t(sec.blurredLines[0])}</p>
                      <p>{t(sec.blurredLines[1])}</p>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-[#FCF7ED]/35">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#241937]/90 text-[#FCF7ED] text-[11px] font-medium shadow-sm ${isHi ? 'font-hindi' : ''}`}>
                        <Lock className="w-3 h-3 text-[#E6C272] shrink-0" aria-hidden="true" />
                        <span>
                          {isHi ? 'आपकी जन्म कुंडली के अनुसार लिखा जाएगा' : 'Personalized to your birth chart'}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Habits + CTA Bar */}
            <div className="rounded-2xl border border-[#C89535]/30 bg-[#F7EFE1] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3">
                <p className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C] ${isHi ? 'font-hindi' : ''}`}>
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t(activeTab.habitsHeading)}</span>
                </p>
                <ul className={`grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm text-[#231936] ${isHi ? 'font-hindi' : ''}`}>
                  {activeTab.habits.map((habit) => (
                    <li
                      key={habit.en}
                      className="rounded-xl bg-[#FFFDF9] border border-[#C89535]/20 px-3.5 py-2.5 font-medium"
                    >
                      {t(habit)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    isHi
                      ? `नमस्ते बुलबुल जोशी जी, मैंने "${t(activeTab.label)}" नमूना पत्रिका देखी है और निजी परामर्श लेना चाहती हूँ।`
                      : `Namaste Bulbul Joshi Ji, I saw the sample ${activeTab.label.en} letter and would love a private reading.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] max-w-full px-4 sm:px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold text-center transition-colors whitespace-normal sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'अपनी पत्रिका बनवाएँ' : 'Request Mine on WhatsApp'}</span>
                </a>
                <Button to={ROUTES.booking} variant="primary" size="md">
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'स्लॉट बुक करें' : 'Book Private Call'}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
