import { useState } from 'react';
import { ArrowRight, Globe2, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { ClientReviewsSection } from '@/src/components/common/ClientReviewsSection';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { WomenSafeSpaceSection } from '@/src/components/common/WomenSafeSpaceSection';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { IMPACT_STATS } from '@/src/data/astrologerShowcaseData';
import { TRANSFORMATION_STORIES } from '@/src/data/womenSanctuaryData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

const TOPIC_FILTERS = [
  { id: 'all', en: 'All Stories', hi: 'सभी अनुभव' },
  { id: 'love', en: 'Love Marriage', hi: 'प्रेम विवाह' },
  { id: 'breakup', en: 'Breakup & Healing', hi: 'ब्रेकअप शांति' },
  { id: 'family', en: 'Family & In-Laws', hi: 'परिवार व दांपत्य' },
  { id: 'career', en: 'Career & Boutique', hi: 'करियर व व्यापार' },
] as const;

const REGION_FILTERS = [
  { id: 'all', en: 'All Countries', hi: 'सभी देश' },
  { id: 'india', en: 'India', hi: 'भारत' },
  { id: 'global', en: 'UK · USA · UAE · Canada', hi: 'विदेश (NRI)' },
] as const;

const RATING_BARS = [
  { stars: 5, pct: 92 },
  { stars: 4, pct: 7 },
  { stars: 3, pct: 1 },
] as const;

export function StoriesPage() {
  const { language, t } = useLanguage();
  const [topic, setTopic] = useState<string>('all');
  const [region, setRegion] = useState<string>('all');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useDocumentTitle(
    language === 'hi'
      ? 'महिलाओं के अनुभव व समीक्षाएँ | भारत व विदेश — एस्ट्रो बुलबुल जोशी'
      : 'Women’s Stories & NRI Client Reviews | Astro Bulbul Joshi',
    language === 'hi'
      ? 'भारत, UK, USA, दुबई व कनाडा की महिलाओं ने प्रेम विवाह, ब्रेकअप व करियर पर एस्ट्रो बुलबुल जोशी से परामर्श लेकर कैसा महसूस किया, पढ़ें।'
      : 'Read heartfelt reflections from women across India, UK, USA, Canada, UAE & Australia on love marriage, healing, married life & career guidance.',
    { lang: language }
  );

  const filteredStories = TRANSFORMATION_STORIES.filter((item) => {
    const matchTopic = topic === 'all' || item.topic === topic;
    const matchRegion = region === 'all' || item.region === region;
    return matchTopic && matchRegion;
  });

  return (
    <div className="bg-[#FCF7ED]">
      <EditorialBanner
        breadcrumbs={[
          { label: language === 'hi' ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: language === 'hi' ? 'अनुभव व समीक्षाएँ' : 'Stories' },
        ]}
        kicker={language === 'hi' ? 'विश्वास एवं अनुभव · भारत व १८+ देश' : 'WOMEN’S STORIES · INDIA & GLOBAL'}
        sanskrit="अनुभव एवं विश्वास · नारी संवाद"
        title={
          language === 'hi'
            ? 'क्यों ४,८००+ महिलाएँ एस्ट्रो बुलबुल जोशी पर भरोसा करती हैं'
            : 'Real Transformations From Women Across India & Worldwide'
        }
        description={
          language === 'hi'
            ? 'मुंबई व पुणे से लेकर लंदन, दुबई और टोरंटो तक—पढ़िए कैसे शांत, ईमानदार ज्योतिष मार्गदर्शन ने उलझन को स्पष्टता में बदला (डेमो प्रदर्शन कहानियाँ)।'
            : 'From Mumbai and Pune to London, Dubai, and Toronto—explore how calm, fear-free readings helped women reclaim clarity and peace (showcase demo stories).'
        }
        imageSrc="/src/assets/images/astrology_tarot_numerology_1797829811116.webp"
        imageAlt={
          language === 'hi'
            ? 'टैरो कार्ड, अंकज्योतिष और क्रिस्टल'
            : 'Editorial tarot cards, journal and brass candle on warm cream linen'
        }
        imageAspect="fourThree"
        imageCaption={
          language === 'hi'
            ? '४.९ / ५ औसत रेटिंग · नाम गोपनीयता सहित'
            : '4.9 / 5 Average Rating · Names Shortened for Privacy'
        }
        isHindi={language === 'hi'}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <Button to={ROUTES.booking} variant="primary" size="lg">
              <span>{language === 'hi' ? 'अपना स्लॉट बुक करें' : 'Book Your Private Call'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
            <Button to={ROUTES.privacyFaq} variant="secondary" size="lg">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'गोपनीयता वादा पढ़ें' : 'Read Privacy Promise'}</span>
            </Button>
          </div>
        }
      />

      <EmotionalMessageBanner variant="stories" />

      {/* Rating Breakdown + Trust Metrics */}
      <section className="py-10 sm:py-14 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 editorial-card rounded-2xl p-6 flex flex-col justify-center gap-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#9A6E1C]">
                    {language === 'hi' ? 'समग्र विश्वास स्कोर' : 'OVERALL TRUST RATING'}
                  </p>
                  <p className="mt-1 font-editorial text-4xl sm:text-5xl font-semibold text-[#231936] tabular-nums leading-none">
                    4.9<span className="text-xl text-[#9A6E1C]"> / 5</span>
                  </p>
                </div>
                <div className="flex items-center gap-0.5 pb-1" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D39321] text-[#D39321]" aria-hidden="true" />
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#C89535]/20">
                {RATING_BARS.map((bar) => (
                  <div key={bar.stars} className="flex items-center gap-3 text-xs font-medium text-[#433A4B]">
                    <span className="w-10 tabular-nums shrink-0">{bar.stars} ★</span>
                    <div className="flex-1 h-2 rounded-full bg-[#E8DCC5] overflow-hidden">
                      <div className="h-full rounded-full bg-[#C89535]" style={{ width: `${bar.pct}%` }} />
                    </div>
                    <span className="w-9 text-right tabular-nums text-[#9A6E1C]">{bar.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {IMPACT_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="editorial-card rounded-2xl p-5 flex flex-col justify-center text-center space-y-1"
                >
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#231936] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-sm font-semibold text-[#9A6E1C]">{t(stat.label)}</p>
                  <p className="text-xs text-[#6E6178]">{t(stat.sublabel)}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-[#6E6178]">
            {language === 'hi'
              ? 'नोट: सभी कहानियाँ व आँकड़े इस डेमो पोर्टफोलियो के प्रदर्शन हेतु हैं और नाम गोपनीयता के लिए संक्षिप्त रखे गए हैं।'
              : 'Demo preview: Stories, initials, and ratings are illustrative showcase data presented with shortened names.'}
          </p>
        </Container>
      </section>

      {/* Before -> Guidance -> Outcome Transformation Stories */}
      <section className="py-9 sm:py-12 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25">
        <Container className="space-y-10">
          <div className="space-y-5">
            <SectionHeading
              sanskritLabel="समस्या से शांति तक की यात्रा"
              kicker={language === 'hi' ? 'विस्तृत अनुभव' : 'BEFORE & AFTER JOURNEYS'}
              title={
                language === 'hi'
                  ? 'उलझन, स्पष्ट मार्गदर्शन और शांतिपूर्ण परिणाम'
                  : 'How Honest Guidance Changes Heavy Moments'
              }
            />

            {/* Topic + Region Filter Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#C89535]/25">
              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter stories by topic">
                {TOPIC_FILTERS.map((item) => {
                  const active = topic === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTopic(item.id)}
                      className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#241937] text-[#FCF7ED]'
                          : 'bg-[#FFFDF9] text-[#433A4B] border border-[#C89535]/35 hover:text-[#231936]'
                      }`}
                    >
                      {t(item)}
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-1 rounded-full border border-[#C89535]/40 bg-[#F5ECDA] p-0.5 self-start lg:self-auto">
                <Globe2 className="w-3.5 h-3.5 text-[#9A6E1C] ml-2.5 shrink-0" aria-hidden="true" />
                {REGION_FILTERS.map((reg) => {
                  const active = region === reg.id;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => setRegion(reg.id)}
                      aria-pressed={active}
                      className={`min-h-[34px] px-3 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                        active ? 'bg-[#241937] text-[#FCF7ED]' : 'text-[#433A4B] hover:text-[#231936]'
                      }`}
                    >
                      {t(reg)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredStories.length === 0 ? (
            <div className="editorial-card rounded-2xl p-8 text-center space-y-3">
              <p className="text-sm text-[#433A4B]">
                {language === 'hi'
                  ? 'इस फ़िल्टर के लिए अभी कोई कहानी नहीं है—सभी कहानियाँ देखें।'
                  : 'No stories match that exact filter yet—reset to view all stories.'}
              </p>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setTopic('all');
                  setRegion('all');
                }}
              >
                {language === 'hi' ? 'सभी दिखाएँ' : 'Show All Stories'}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredStories.map((story) => (
                <article
                  key={story.id}
                  className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {story.avatar && !imgErrors[story.id] ? (
                          <img
                            src={story.avatar}
                            alt={story.name}
                            width={384}
                            height={384}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setImgErrors((prev) => ({ ...prev, [story.id]: true }))
                            }
                            className="w-11 h-11 rounded-full object-cover ring-2 ring-[#C89535]/35 shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-[#F5ECDA] border border-[#C89535]/35 flex items-center justify-center text-xs font-semibold text-[#231936] shrink-0">
                            {story.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#231936] truncate">{story.name}</p>
                          <p className="text-xs text-[#6E6178] truncate">{t(story.city)}</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B85A14] shrink-0">
                        {t(story.topicLabel)}
                      </span>
                    </div>

                    <h3
                      className={`text-xl font-semibold text-[#231936] leading-snug ${
                        language === 'hi' ? 'font-hindi' : 'font-editorial'
                      }`}
                    >
                      {t(story.headline)}
                    </h3>

                    <div className="space-y-3 pt-2 text-xs sm:text-sm leading-[1.68]">
                      <div className="rounded-xl bg-[#F7EFE1] p-3.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A6E1C] mb-1">
                          {language === 'hi' ? 'पहले की स्थिति' : 'The Struggle'}
                        </p>
                        <p className="text-[#433A4B]">{t(story.before)}</p>
                      </div>
                      <div className="rounded-xl bg-[#FCF7ED] border border-[#C89535]/20 p-3.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B85A14] mb-1">
                          {language === 'hi' ? 'बुलबुल जोशी का मार्गदर्शन' : 'Bulbul Joshi’s Reading'}
                        </p>
                        <p className="text-[#352C40]">{t(story.guidance)}</p>
                      </div>
                      <div className="rounded-xl bg-[#F3F8F5] border border-[#1B6B46]/20 p-3.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1B6B46] mb-1">
                          {language === 'hi' ? 'परिणाम' : 'Peaceful Outcome'}
                        </p>
                        <p className="text-[#231936] font-medium">{t(story.outcome)}</p>
                      </div>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      `Namaste Bulbul Joshi Ji, I read ${story.name}'s story (${story.topicLabel.en}) and would like private guidance too.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors self-start"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {language === 'hi' ? 'ऐसा ही मार्गदर्शन पाएँ' : 'Ask for Similar Guidance'}
                    </span>
                  </a>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>

      <WomenSafeSpaceSection />
      <ClientReviewsSection background="cream" id="all-stories-reviews" />
    </div>
  );
}
