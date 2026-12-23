import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Globe2,
  HeartHandshake,
  Lock,
  MessageCircle,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

const BENTO_CARDS = [
  {
    id: 'breakup-healing',
    serviceId: 'breakup-healing',
    image: '/src/assets/images/breakup_healing_emotional_1797834507977.webp',
    sanskrit: 'वियोग शांति · स्पष्टता',
    eyebrow: { en: 'Heart & Healing', hi: 'मन की शांति' },
    title: {
      en: 'Breakup, Silence & Ex-Back Clarity',
      hi: 'ब्रेकअप, दूरी व पुनर्मिलन स्पष्टता',
    },
    hook: {
      en: 'Honest timing—never false hopes. Heal with calm strength.',
      hi: 'झूठी उम्मीद नहीं—सच्चा समय और मानसिक शांति।',
    },
  },
  {
    id: 'married-life-inlaws',
    serviceId: 'married-life-inlaws',
    image: '/src/assets/images/married_life_harmony_1797834507383.webp',
    sanskrit: 'दांपत्य सुख · विश्वास',
    eyebrow: { en: 'Marriage Peace', hi: 'दांपत्य व परिवार' },
    title: {
      en: 'Husband Trust & In-Laws Harmony',
      hi: 'विवाहित जीवन, विश्वास व गृह सुख',
    },
    hook: {
      en: 'Quiet, judgment-free guidance to bring warmth back home.',
      hi: 'बिना किसी झिझक के रिश्तों में फिर से मिठास व शांति लाएँ।',
    },
  },
  {
    id: 'abroad-visa-career',
    serviceId: 'abroad-visa-career',
    image: '/src/assets/images/abroad_career_woman_1797834509747.webp',
    sanskrit: 'विदेश योग · स्वावलंबन',
    eyebrow: { en: 'Future & Dreams', hi: 'करियर व विदेश' },
    title: {
      en: 'Abroad Study, Visa & Career Growth',
      hi: 'विदेश पढ़ाई, वीज़ा व आत्मनिर्भरता',
    },
    hook: {
      en: 'Clear windows for UK, Canada, USA, Dubai & independent goals.',
      hi: 'पढ़ाई, नौकरी और विदेश अवसरों का सही शुभ समय जानें।',
    },
  },
  {
    id: 'vivah-milan',
    serviceId: 'vivah-milan',
    image: '/src/assets/images/vivah_milan_emotional_1797834508556.webp',
    sanskrit: 'विवाह मिलान · मुहूर्त',
    eyebrow: { en: 'Auspicious Union', hi: 'शुभ विवाह' },
    title: {
      en: 'Zero-Fear Kundli Match & Muhurta',
      hi: 'भय-मुक्त गुण मिलान व विवाह योग',
    },
    hook: {
      en: 'Real Navamsha checks so Manglik labels never stall good love.',
      hi: 'सटीक नवांश जांच जिससे डरावने दोष विवाह में बाधा न बनें।',
    },
  },
] as const;

const MICRO_TRUST_ITEMS = [
  {
    icon: HeartHandshake,
    title: { en: 'Woman-to-Woman Only', hi: 'केवल महिला-से-महिला' },
    desc: { en: 'Read personally by Bulbul Joshi', hi: 'स्वयं बुलबुल जोशी जी से संवाद' },
  },
  {
    icon: PhoneCall,
    title: { en: 'Discussed on Call', hi: 'विवरण कॉल पर तय' },
    desc: { en: 'No fixed fees shown online', hi: 'वेबसाइट पर कोई शुल्क नहीं' },
  },
  {
    icon: Lock,
    title: { en: '100% Confidential', hi: 'पूर्णतः गोपनीय मंच' },
    desc: { en: 'Zero spam · Never shared', hi: 'कोई स्पैम नहीं · पूरी सुरक्षा' },
  },
  {
    icon: Globe2,
    title: { en: 'India & 18+ Countries', hi: 'भारत व १८+ देश' },
    desc: { en: 'English, Hindi & Hinglish', hi: 'अंग्रेज़ी व हिन्दी में सुविधा' },
  },
] as const;

export function SacredDarshanSection() {
  const { language, t } = useLanguage();

  const loveWaUrl = buildWhatsAppUrl(
    language === 'hi'
      ? 'नमस्ते बुलबुल जोशी जी, मुझे प्रेम विवाह / रिश्ते के विषय में एक गोपनीय बात करनी है।'
      : 'Namaste Bulbul Joshi Ji, I would like a private consultation regarding love, relationship, or marriage.'
  );

  return (
    <section
      id="astrology-specialties"
      aria-labelledby="astrology-specialties-heading"
      className="relative scroll-mt-20 py-9 sm:py-12 lg:py-20 border-b border-[#C89535]/25 bg-[#FCF7ED]"
    >
      <Container className="space-y-10">
        {/* Top Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div id="astrology-specialties-heading">
            <SectionHeading
              sanskritLabel={
                language === 'hi' ? 'नारी हृदय · प्रेम · परिवार एवं भविष्य' : undefined
              }
              kicker={
                language === 'hi'
                  ? 'प्रमुख महिला परामर्श विषय'
                  : 'SIGNATURE WOMEN’S READINGS'
              }
              title={
                language === 'hi'
                  ? 'जहाँ हर उलझन को शांति, सम्मान और सही दिशा मिलती है'
                  : 'Guidance Crafted for the Moments Your Heart Feels Heavy'
              }
              subtitle={
                language === 'hi'
                  ? 'प्रेम विवाह, ब्रेकअप दर्द, दांपत्य शांति और विदेश करियर—अपनी स्थिति से जुड़ा कार्ड चुनकर गोपनीय संवाद शुरू करें।'
                  : 'Choose the chapter closest to your heart right now. Every reading is private, woman-to-woman, and details are discussed calmly on call.'
              }
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button to={ROUTES.services} variant="secondary" size="md">
              <Sparkles className="w-4 h-4 text-[#9A6E1C]" aria-hidden="true" />
              <span>
                {language === 'hi' ? 'सभी 46 सेवाएँ देखें' : 'Explore All 46 Readings'}
              </span>
            </Button>
          </div>
        </div>

        {/* Luxury Magazine Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Hero Feature Card — Deeply Emotional Love & Marriage Story */}
          <article className="group lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#C89535]/45 bg-[#231936] shadow-[0_20px_48px_-24px_rgba(35,25,54,0.34)] flex flex-col">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[340px] w-full overflow-hidden bg-[#231936]">
              <img
                src="/src/assets/images/love_marriage_emotional_1797834508760.webp"
                alt={
                  language === 'hi'
                    ? 'स्नेह और विश्वास के साथ एक-दूसरे का हाथ थामे खुशहाल भारतीय जोड़ा'
                    : 'Young Indian couple gently holding hands in warm golden-hour sunlight'
                }
                width={1200}
                height={896}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#231936] via-[#231936]/45 to-transparent"
              />
            </div>

            <div className="relative z-10 bg-[#231936] px-6 pb-7 pt-3 sm:px-8 sm:pb-8 sm:pt-4 space-y-4">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="h-px w-6 bg-[#E8C988]" />
                <p className={`text-xs font-medium text-[#F5C66D] ${language === 'hi' ? 'font-hindi' : 'uppercase tracking-[0.08em]'}`}>
                  {language === 'hi'
                    ? 'प्रेम विवाह · सबसे अधिक पूछा जाने वाला विषय'
                    : 'Love Marriage · Most Requested Reading'}
                </p>
              </div>

              <h3
                className={`text-2xl sm:text-[28px] font-semibold text-[#FCF7ED] leading-[1.2] ${
                  language === 'hi' ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {language === 'hi'
                  ? 'प्रेम विवाह, परिवार सहमति एवं रिश्ते में सच्चा विश्वास'
                  : 'Love Marriage, Family Approval & Deep Emotional Clarity'}
              </h3>

              <p className="text-sm text-[#EFE5D5] leading-[1.68] max-w-md">
                {language === 'hi'
                  ? 'क्या परिवार नहीं मान रहा, या रिश्ते में अचानक दूरी आ गई है? बिना किसी डर के सही समय और सरल समाधान जानें।'
                  : 'Whether parents are hesitating or silence has grown between you two, read the real Jupiter–Venus timing calmly with Bulbul Joshi.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to={`${ROUTES.booking}?service=love-marriage`}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#FCF7ED] text-[#241937] hover:bg-[#F5EAD5] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'hi' ? 'निजी कॉल बुक करें' : 'Book Private Call'}</span>
                </Link>

                <a
                  href={loveWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'hi' ? 'WhatsApp करें' : 'WhatsApp Now'}</span>
                </a>
              </div>
            </div>
          </article>

          {/* Right 2x2 Rich Emotional Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
            {BENTO_CARDS.map((card) => (
              <article
                key={card.id}
                className="group editorial-card rounded-2xl overflow-hidden bg-[#FFFDF9] flex flex-col justify-between hover:border-[#C89535]/80 hover:shadow-[0_18px_38px_-22px_rgba(35,25,54,0.28)] transition-all duration-200"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5ECDA]">
                  <img
                    src={card.image}
                    alt={t(card.title)}
                    width={1200}
                    height={896}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#231936]/72 via-[#231936]/12 to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                    {language === 'hi' ? (
                      <p className="font-sanskrit text-[11px] font-medium text-[#F5C66D]">
                        {card.sanskrit}
                      </p>
                    ) : (
                      <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#F5C66D]">
                        {t(card.eyebrow)}
                      </span>
                    )}
                    {language === 'hi' && (
                      <span className="text-[11px] font-medium text-[#FCF7ED]/95">
                        {t(card.eyebrow)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3
                      className={`text-lg font-semibold text-[#231936] leading-snug ${
                        language === 'hi' ? 'font-hindi' : 'font-editorial'
                      }`}
                    >
                      {t(card.title)}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-[#433A4B] leading-[1.6]">
                      {t(card.hook)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#C89535]/20 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#1B6B46]">
                      {language === 'hi' ? '१००% गोपनीय कॉल' : 'Private on call'}
                    </span>
                    <Link
                      to={`${ROUTES.booking}?service=${card.serviceId}`}
                      className="inline-flex items-center gap-1 min-h-[34px] text-xs font-semibold text-[#241937] hover:text-[#9A6E1C] transition-colors whitespace-nowrap"
                    >
                      <span>{language === 'hi' ? 'बात करें' : 'Talk Privately'}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Sleek Editorial Hairline Trust Strip (Zero Fees · Pure Reassurance) */}
        <div className="rounded-2xl border border-[#C89535]/35 bg-[#F7EFE1] px-6 py-5 sm:px-8 sm:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 lg:divide-x lg:divide-[#C89535]/30">
            {MICRO_TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title.en}
                  className={`flex items-start gap-3 ${idx > 0 ? 'lg:pl-6' : ''}`}
                >
                  <div className="w-9 h-9 rounded-full bg-[#FFFDF9] border border-[#C89535]/35 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#9A6E1C]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#231936] leading-snug">
                      {t(item.title)}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6E6178] leading-snug">
                      {t(item.desc)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
