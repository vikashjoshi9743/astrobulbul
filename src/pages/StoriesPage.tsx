import { ArrowRight, HeartHandshake, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { ClientReviewsSection } from '@/src/components/common/ClientReviewsSection';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { FestivalOfferBanner } from '@/src/components/common/FestivalOfferBanner';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { WomenSafeSpaceSection } from '@/src/components/common/WomenSafeSpaceSection';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { IMPACT_STATS } from '@/src/data/astrologerShowcaseData';
import {
  TOTAL_GLOBAL_CITIES,
  TOTAL_GLOBAL_COUNTRIES,
} from '@/src/data/globalLocationsData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

const GUIDANCE_TOPICS = [
  {
    id: 'love-marriage',
    tag: { en: 'Love Marriage', hi: 'प्रेम विवाह' },
    title: {
      en: 'Calm Clarity Around Love Marriage & Family Talks',
      hi: 'प्रेम विवाह और पारिवारिक संवाद में शांत स्पष्टता',
    },
    concern: {
      en: 'Feeling worried about partner commitment, delays, caste/cultural hesitation, or when to speak with parents.',
      hi: 'साथी की प्रतिबद्धता, देरी, या माता-पिता से प्रेम विवाह की बात करने के सही समय की चिंता।',
    },
    approach: {
      en: 'We review Venus, Jupiter, the 5th/7th houses, and D9 Navamsha calmly—without scary Dosha labels—so you choose the right timing with confidence.',
      hi: 'शुक्र, गुरु, पंचम-सप्तम भाव व नवांश का शांत विश्लेषण—ताकि बिना डर के सही समय पर परिवार से बात हो सके।',
    },
    outcome: {
      en: 'Clear timeline + gentle communication guidance + zero pressure for expensive rituals.',
      hi: 'स्पष्ट समय सीमा + सरल संवाद मार्गदर्शन + महंगे अनुष्ठानों का कोई दबाव नहीं।',
    },
  },
  {
    id: 'breakup-healing',
    tag: { en: 'Breakup & Healing', hi: 'ब्रेकअप शांति' },
    title: {
      en: 'Honest Answers After Silence, Distance, or Heartbreak',
      hi: 'दूरी, चुप्पी या ब्रेकअप के बाद सच्ची स्पष्टता',
    },
    concern: {
      en: 'Overthinking late at night about whether to wait, reconnect, or gently close a painful chapter and protect your peace.',
      hi: 'रातों को यह सोचते रहना कि इंतज़ार करें, दोबारा बात करें या आत्म-सम्मान के साथ आगे बढ़ें।',
    },
    approach: {
      en: 'We read Moon–Venus transits alongside intuitive Tarot cards for honest emotional grounding—never false promises.',
      hi: 'चंद्र-शुक्र गोचर और टैरो मार्गदर्शन से ईमानदार भावनात्मक स्पष्टता—कोई झूठे वादे नहीं।',
    },
    outcome: {
      en: 'A lighter mind, steady self-worth, and gentle daily habits to rebuild peace.',
      hi: 'हल्का मन, बढ़ा आत्मविश्वास और मानसिक शांति के लिए सरल दैनिक आदतें।',
    },
  },
  {
    id: 'married-life',
    tag: { en: 'Family & In-Laws', hi: 'परिवार व दांपत्य' },
    title: {
      en: 'Supportive Space for Married Women & Joint Families',
      hi: 'विवाहित महिलाओं व पारिवारिक तालमेल हेतु सुरक्षित संवाद',
    },
    concern: {
      en: 'Emotional distance, trust worries, recurring misunderstandings with your husband, or quiet tension inside a joint family.',
      hi: 'पति से भावनात्मक दूरी, विश्वास की चिंता, गलतफहमियाँ या ससुराल में मानसिक तनाव।',
    },
    approach: {
      en: '100% private woman-to-woman listening paired with practical planetary timing and soft home Vastu harmony tips.',
      hi: 'पूर्णतः गोपनीय महिला-से-महिला संवाद, ग्रह समय विश्लेषण और सरल गृह वास्तु सुझाव।',
    },
    outcome: {
      en: 'Practical perspective to calm tension without judgment or family interference.',
      hi: 'बिना किसी जजमेंट के तनाव कम करने की व्यावहारिक व शांत दिशा।',
    },
  },
  {
    id: 'career-abroad',
    tag: { en: 'Career & Abroad', hi: 'करियर व विदेश' },
    title: {
      en: 'Career Growth, Study Abroad & Financial Independence',
      hi: 'करियर उन्नति, विदेश पढ़ाई व आर्थिक आत्मनिर्भरता',
    },
    concern: {
      en: 'Planning a job switch, higher studies, visa/PR move, or independent work while balancing family expectations.',
      hi: 'नौकरी बदलाव, उच्च शिक्षा, वीज़ा/पीआर या स्वतंत्र कार्य की योजना और पारिवारिक अपेक्षाएँ।',
    },
    approach: {
      en: 'We study your 10th house, Dashamsha (D10), and 9th/12th house abroad yogas to highlight strong application windows.',
      hi: 'दशम भाव, दशमांश (D10) व नवम-द्वादश भाव के विदेश योगों से शुभ समय की पहचान।',
    },
    outcome: {
      en: 'A practical roadmap covering favorable months and calm focus habits.',
      hi: 'अनुकूल महीनों और आत्मविश्वास के साथ आगे बढ़ने की स्पष्ट योजना।',
    },
  },
] as const;

export function StoriesPage() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  useDocumentTitle(
    isHi
      ? 'महिलाओं का विश्वास व अनुभव | भारत व विदेश — एस्ट्रो आराध्या'
      : 'Women’s Trust & Consultation Experience | Astro Aaradhya',
    isHi
      ? `भारत व ${TOTAL_GLOBAL_COUNTRIES} देशों के ${TOTAL_GLOBAL_CITIES} शहरों की महिलाओं हेतु एस्ट्रो आराध्या का शांत, गोपनीय व भय-मुक्त वैदिक मार्गदर्शन।`
      : `Private, fear-free woman-to-woman Vedic astrology guidance for women & girls across India and ${TOTAL_GLOBAL_COUNTRIES} countries (${TOTAL_GLOBAL_CITIES} cities).`,
    { lang: language }
  );

  const shareExperienceUrl = buildWhatsAppUrl(
    isHi
      ? 'नमस्ते आराध्या जी, मैं अपना वास्तविक परामर्श अनुभव साझा करना चाहती हूँ।'
      : 'Namaste Aaradhya Ji, I would like to share my genuine consultation experience with you.'
  );

  return (
    <div className="bg-[#FCF7ED]">
      {/* 0. Full-Width Uncropped Top Brand Banner */}
      <section
        aria-label={
          isHi
            ? 'एस्ट्रो आराध्या — वास्तविक अनुभव और सार्थक यात्राएँ बैनर'
            : 'Astro Aaradhya — Real Stories, Meaningful Journeys Banner'
        }
        className="relative w-full overflow-hidden border-b border-[#C89535]/25 bg-gradient-to-r from-[#FBF4E4] via-[#F2E9F7] to-[#EDE0C9]"
      >
        <button
          type="button"
          onClick={() => {
            document.getElementById('stories-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label={
            isHi
              ? 'अनुभव व मार्गदर्शन कहानियाँ देखें'
              : 'Explore Stories — Jump to Guidance Experiences'
          }
          className="group block relative w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C89535]"
        >
          <img
            src="/images/banner-stories-aaradhya.webp"
            alt={
              isHi
                ? 'एस्ट्रो आराध्या — वास्तविक अनुभव, प्रेरणा और जीवन की सार्थक यात्राएँ'
                : 'Astro Aaradhya — Real Stories, Meaningful Journeys'
            }
            width={1600}
            height={600}
            decoding="async"
            fetchPriority="high"
            className="block w-full h-auto aspect-[8/3] select-none transition-transform duration-500 ease-out group-hover:scale-[1.01]"
          />
        </button>
      </section>

      <EditorialBanner
        breadcrumbs={[
          { label: isHi ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: isHi ? 'विश्वास व अनुभव' : 'Stories' },
        ]}
        kicker={
          isHi
            ? `विश्वास एवं संवाद · ${TOTAL_GLOBAL_COUNTRIES} देश व ${TOTAL_GLOBAL_CITIES} शहर`
            : `WOMEN’S TRUST · ${TOTAL_GLOBAL_COUNTRIES} COUNTRIES & ${TOTAL_GLOBAL_CITIES} CITIES`
        }
        sanskrit="अनुभव एवं विश्वास · नारी संवाद"
        title={
          isHi
            ? 'महिलाएँ एस्ट्रो आराध्या से गोपनीय मार्गदर्शन क्यों लेती हैं'
            : 'Why Women Choose Astro Aaradhya Privately'
        }
        description={
          isHi
            ? 'कोई डरावने दावे नहीं, कोई बनावटी रिव्यू नहीं। देखिए कि भारत व विदेश की महिलाओं के लिए एक शांत, गोपनीय महिला-से-महिला परामर्श कैसे मदद करता है।'
            : 'No fear tactics and no fabricated reviews—only real, private woman-to-woman guidance for love marriage, healing, married life, and career clarity across the world.'
        }
        imageSrc="/src/assets/images/astrology_tarot_numerology_1797829811116.webp"
        imageAlt={
          isHi
            ? 'टैरो कार्ड, अंकज्योतिष और शांत मोमबत्ती'
            : 'Editorial tarot cards, journal and brass candle on warm cream linen'
        }
        imageAspect="fourThree"
        imageCaption={
          isHi
            ? `१००% गोपनीय · ${TOTAL_GLOBAL_COUNTRIES} देश · ${TOTAL_GLOBAL_CITIES} शहर`
            : `100% Private · ${TOTAL_GLOBAL_COUNTRIES} Countries · ${TOTAL_GLOBAL_CITIES} Cities`
        }
        isHindi={isHi}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <Button to={ROUTES.booking} variant="primary" size="lg">
              <span>{isHi ? 'अपना स्लॉट बुक करें' : 'Book Your Private Call'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
            <Button to={ROUTES.privacyFaq} variant="secondary" size="lg">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'गोपनीयता वादा पढ़ें' : 'Read Privacy Promise'}</span>
            </Button>
          </div>
        }
      />

      <EmotionalMessageBanner variant="stories" />

      {/* Honest Metrics Strip (100% Private, EN & HI, 28 Countries, 113 Cities) */}
      <section className="py-10 sm:py-14 bg-[#F7EFE1] border-b border-[#C89535]/25">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.id}
                className="editorial-card rounded-2xl p-5 sm:p-6 flex flex-col justify-center text-center space-y-1"
              >
                <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#231936] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-[#9A6E1C]">{t(stat.label)}</p>
                <p className="text-xs text-[#6E6178]">{t(stat.sublabel)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FestivalOfferBanner
        placement="stories"
        variant="strip"
        withContainer
        sectionClassName="py-5 sm:py-6 bg-[#FCF7ED] border-b border-[#C89535]/20"
      />

      {/* How Guidance Helps Across 4 Core Concerns */}
      <section
        id="stories-section"
        className="scroll-mt-24 py-9 sm:py-12 lg:py-20 bg-[#FCF7ED] border-b border-[#C89535]/25"
      >
        <Container className="space-y-10">
          <SectionHeading
            sanskritLabel="समस्या से स्पष्टता तक"
            kicker={isHi ? 'वास्तविक परामर्श अनुभव' : 'HOW A PRIVATE READING HELPS'}
            title={
              isHi
                ? 'उलझन भरे पलों में शांत, व्यावहारिक और गोपनीय साथ'
                : 'Calm Guidance for the Questions Women Carry Quietly'
            }
            subtitle={
              isHi
                ? 'हर महिला की गोपनीयता हमारे लिए सर्वोपरि है, इसलिए हम किसी की निजी कहानी बिना अनुमति प्रकाशित नहीं करते।'
                : 'Because privacy comes first, we never publish personal chats or fabricate testimonials—only real ways our sessions support you.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {GUIDANCE_TOPICS.map((item) => (
              <article
                key={item.id}
                className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B85A14]">
                      <HeartHandshake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t(item.tag)}</span>
                    </span>
                    <Sparkles className="w-4 h-4 text-[#C89535] shrink-0" aria-hidden="true" />
                  </div>

                  <h3
                    className={`text-xl sm:text-2xl font-semibold text-[#231936] leading-snug ${
                      isHi ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {t(item.title)}
                  </h3>

                  <div className="space-y-3 pt-1 text-xs sm:text-sm leading-[1.68]">
                    <div className="rounded-xl bg-[#F7EFE1] p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9A6E1C] mb-1">
                        {isHi ? 'सामान्य चिंता' : 'What Brings Women In'}
                      </p>
                      <p className="text-[#433A4B]">{t(item.concern)}</p>
                    </div>
                    <div className="rounded-xl bg-[#FCF7ED] border border-[#C89535]/20 p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B85A14] mb-1">
                        {isHi ? 'आराध्या का तरीका' : 'Aaradhya’s Approach'}
                      </p>
                      <p className="text-[#352C40]">{t(item.approach)}</p>
                    </div>
                    <div className="rounded-xl bg-[#F3F8F5] border border-[#1B6B46]/20 p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1B6B46] mb-1">
                        {isHi ? 'आप क्या लेकर लौटती हैं' : 'What You Walk Away With'}
                      </p>
                      <p className="text-[#231936] font-medium">{t(item.outcome)}</p>
                    </div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    isHi
                      ? `नमस्ते आराध्या जी, मुझे ${item.tag.hi} विषय पर गोपनीय मार्गदर्शन चाहिए।`
                      : `Namaste Aaradhya Ji, I would like private guidance on ${item.tag.en}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors self-start"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'इस विषय पर बात करें' : 'Discuss This Privately'}</span>
                </a>
              </article>
            ))}
          </div>

          {/* Share Verified Experience Callout */}
          <div className="editorial-card rounded-2xl p-6 sm:p-8 bg-[#F7EFE1]/90 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#9A6E1C]">
                {isHi ? 'केवल वास्तविक अनुभव' : 'REAL EXPERIENCES ONLY'}
              </p>
              <h3
                className={`text-xl sm:text-2xl font-semibold text-[#231936] ${
                  isHi ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {isHi
                  ? 'क्या आप पहले आराध्या से परामर्श ले चुकी हैं?'
                  : 'Have You Already Spoken With Astro Aaradhya?'}
              </h3>
              <p className="text-sm text-[#433A4B] leading-[1.65]">
                {isHi
                  ? 'आपका सच्चा अनुभव अन्य महिलाओं को सही और सुरक्षित मार्गदर्शन चुनने में मदद करता है। आप अपनी पहचान गोपनीय रखकर भी WhatsApp पर साझा कर सकती हैं।'
                  : 'Verified feedback is published only with your explicit permission—and always with your privacy respected.'}
              </p>
            </div>
            <a
              href={shareExperienceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'अपना अनुभव भेजें' : 'Share Your Experience'}</span>
            </a>
          </div>
        </Container>
      </section>

      <FestivalOfferBanner
        placement="stories"
        withContainer
        compact
        sectionClassName="py-8 sm:py-10 bg-[#FCF7ED] border-t border-[#C89535]/20"
      />

      <WomenSafeSpaceSection />
      <ClientReviewsSection background="cream" id="all-stories-reviews" />
    </div>
  );
}
