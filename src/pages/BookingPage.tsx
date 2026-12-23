import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  MessageCircle,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ASTROLOGY_BANNER_IMAGE } from '@/src/data/sanatanPoojaData';
import {
  findSubServiceById,
  MAIN_SERVICE_CATEGORIES,
  TOTAL_SUB_SERVICES,
} from '@/src/data/serviceCategoriesData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_PHONE } from '@/src/lib/whatsapp';

const CONSULT_MODES = [
  { id: 'whatsapp-video', en: 'WhatsApp Video Call', hi: 'WhatsApp वीडियो कॉल' },
  { id: 'phone-call', en: 'Phone Consultation', hi: 'फ़ोन कॉल परामर्श' },
  { id: 'whatsapp-chat', en: 'WhatsApp Chat Report', hi: 'WhatsApp चैट रिपोर्ट' },
  { id: 'voice-note', en: 'Private Voice Note', hi: 'गोपनीय वॉइस नोट मार्गदर्शन' },
] as const;

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function resolveInitialTopicId(topicParam: string | null, serviceParam: string | null): string {
  if (topicParam && findSubServiceById(topicParam)) {
    return topicParam;
  }
  if (serviceParam) {
    for (const cat of MAIN_SERVICE_CATEGORIES) {
      const match = cat.services.find((s) => s.bookingServiceId === serviceParam);
      if (match) return match.id;
    }
  }
  return MAIN_SERVICE_CATEGORIES[0].services[0].id;
}

export function BookingPage() {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';
  const [searchParams] = useSearchParams();
  const initialTopicId = resolveInitialTopicId(
    searchParams.get('topic'),
    searchParams.get('service')
  );

  const [topicId, setTopicId] = useState<string>(initialTopicId);
  const [modeId, setModeId] = useState<string>(CONSULT_MODES[0].id);
  const [date, setDate] = useState<string>(getDefaultDate);
  const [city, setCity] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDetails, setBirthDetails] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [bookedRef, setBookedRef] = useState<string | null>(null);

  useDocumentTitle(
    isHi
      ? 'निजी ज्योतिष परामर्श बुक करें — एस्ट्रो बुलबुल जोशी'
      : 'Book Private Astrology Reading — Astro Bulbul Joshi',
    isHi
      ? 'प्रेम विवाह, ब्रेकअप स्पष्टता, कुंडली मिलान, करियर व विदेश मार्गदर्शन हेतु एस्ट्रो बुलबुल जोशी से गोपनीय कॉल या WhatsApp परामर्श बुक करें।'
      : 'Reserve a 100% confidential video, phone, or WhatsApp consultation with Astro Bulbul Joshi across 7 categories and 46 readings.',
    { lang: language }
  );

  const selectedEntry =
    findSubServiceById(topicId) ?? {
      category: MAIN_SERVICE_CATEGORIES[0],
      service: MAIN_SERVICE_CATEGORIES[0].services[0],
    };
  const selectedMode = CONSULT_MODES.find((m) => m.id === modeId) ?? CONSULT_MODES[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !city.trim()) {
      setError(
        isHi
          ? 'कृपया अपना नाम, WhatsApp मोबाइल नंबर और शहर / देश लिखें।'
          : 'Please enter your full name, WhatsApp/phone number, and your city.'
      );
      return;
    }
    setError(null);
    const refId = `DU-${String(Date.now()).slice(-5)}`;
    setBookedRef(refId);
  };

  const whatsappSummaryUrl = buildWhatsAppUrl(
    [
      isHi
        ? 'नमस्ते बुलबुल जोशी जी, मैं एस्ट्रो बुलबुल जोशी वेबसाइट पर महिला-विशेष गोपनीय परामर्श बुक करना चाहती हूँ:'
        : 'Namaste Bulbul Joshi Ji, I would like to book a private women-only appointment with Astro Bulbul Joshi:',
      bookedRef ? (isHi ? `बुकिंग संदर्भ: ${bookedRef}` : `Booking Ref: ${bookedRef}`) : null,
      `${isHi ? 'नाम' : 'Name'}: ${fullName || (isHi ? 'परामर्शार्थी' : 'Seeker')}`,
      `${isHi ? 'फ़ोन' : 'Phone'}: ${phone || (isHi ? 'नहीं दिया गया' : 'Not provided')}`,
      `${isHi ? 'शहर / देश' : 'City / Country'}: ${city || (isHi ? 'नहीं दिया गया' : 'Not provided')}`,
      `${isHi ? 'श्रेणी' : 'Category'}: ${t(selectedEntry.category.title)}`,
      `${isHi ? 'विषय' : 'Reading'}: ${t(selectedEntry.service.title)}`,
      `${isHi ? 'माध्यम' : 'Mode'}: ${t(selectedMode)}`,
      date ? `${isHi ? 'पसंदीदा तिथि' : 'Preferred Date'}: ${date}` : null,
      birthDetails ? `${isHi ? 'जन्म विवरण' : 'Birth Details'}: ${birthDetails}` : null,
      notes ? `${isHi ? 'प्रश्न' : 'Notes'}: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <div className="bg-[#FCF7ED]">
      {/* 0. Compact Top Brand Banner (matches About & Contact page sizing & seamless blend) */}
      <section
        aria-label={
          isHi
            ? 'एस्ट्रो बुलबुल जोशी — दैनिक ज्योतिष मार्गदर्शन बैनर'
            : 'Astro Bulbul Joshi — Start Each Day With Your Sky Banner'
        }
        className="relative w-full overflow-hidden border-b border-[#C89535]/25 bg-gradient-to-r from-[#FBF4E4] via-[#F2E9F7] to-[#EDE0C9]"
      >
        <Link
          to={ROUTES.panchang}
          aria-label={
            isHi
              ? 'आज का मार्गदर्शन व पंचांग देखें'
              : "See Today's Guidance — Open Daily Panchang"
          }
          className="group block relative w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C89535]"
        >
          <div className="relative flex w-full items-center justify-center max-h-[160px] sm:max-h-[220px] md:max-h-[260px] lg:max-h-[300px] overflow-hidden">
            <img
              src="/assets/aistudio/Cosmic_Astrology_Sunrise_Guidance_a73db808.png"
              alt=""
              aria-hidden="true"
              width={2048}
              height={768}
              decoding="async"
              className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-60 select-none"
            />
            <img
              src="/assets/aistudio/Cosmic_Astrology_Sunrise_Guidance_a73db808.png"
              alt={
                isHi
                  ? 'एस्ट्रो बुलबुल जोशी — अपने दिन की शुरुआत अपने सितारों के मार्गदर्शन के साथ करें'
                  : 'Astro Bulbul Joshi — Start Each Day With Your Sky'
              }
              width={2048}
              height={768}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="relative z-10 w-auto max-w-full h-auto max-h-[160px] sm:h-[220px] sm:max-h-[220px] md:h-[260px] md:max-h-[260px] lg:h-[300px] lg:max-h-[300px] object-contain object-center select-none transition-transform duration-500 ease-out group-hover:scale-[1.01] sm:[mask-image:linear-gradient(90deg,transparent_0%,black_9%,black_91%,transparent_100%)] sm:[-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_9%,black_91%,transparent_100%)]"
            />
          </div>
        </Link>
      </section>

      <EditorialBanner
        breadcrumbs={[
          { label: isHi ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: isHi ? 'बुकिंग' : 'Booking' },
        ]}
        kicker={isHi ? 'ऑनलाइन अपॉइंटमेंट बुकिंग' : 'APPOINTMENT BOOKING'}
        sanskrit={isHi ? 'शुभ संकल्प · व्यक्तिगत ज्योतिष परामर्श' : undefined}
        title={
          isHi
            ? 'एस्ट्रो बुलबुल जोशी के साथ परामर्श बुक करें'
            : 'Book Your Personal Astrology Reading With Bulbul Joshi'
        }
        description={
          isHi
            ? 'सभी 7 श्रेणियों व 46 निजी सेवाओं में से अपना विषय चुनें, अपना शहर लिखें और सीधे WhatsApp पर बुलबुल जोशी जी से पुष्टि करें।'
            : 'Choose from 7 categories and 46 private readings, add your city, and confirm directly with Bulbul Joshi on WhatsApp.'
        }
        imageSrc={ASTROLOGY_BANNER_IMAGE}
        imageAlt={
          isHi
            ? 'जन्म कुंडली चार्ट, पीतल कंपास और क्रिस्टल'
            : 'Vedic Kundli birth chart flat-lay with brass compass and Rudraksha mala'
        }
        imageCaption={
          isHi
            ? 'सरल बुकिंग · कॉल, वीडियो या WhatsApp परामर्श'
            : 'Easy Reservation · Phone, Video & WhatsApp Reading'
        }
        isHindi={isHi}
        actions={
          <a
            href={whatsappSummaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 max-w-full min-h-[48px] px-4 sm:px-7 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold text-center shadow-sm transition-colors whitespace-normal sm:whitespace-nowrap shrink"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isHi ? 'सीधे WhatsApp से बुक करें' : 'Quick Book via WhatsApp'}</span>
          </a>
        }
      />

      <EmotionalMessageBanner variant="booking" />

      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Main Booking Form Card */}
            <div className="lg:col-span-8 editorial-card rounded-2xl p-6 sm:p-8 lg:p-10">
              {bookedRef ? (
                <div className="py-6 text-center space-y-5">
                  <CheckCircle2 className="w-14 h-14 text-[#1B6B46] mx-auto" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6E1C] tabular-nums">
                    {isHi ? `बुकिंग संदर्भ: ${bookedRef}` : `Booking Reference: ${bookedRef}`}
                  </p>
                  <h2
                    className={`text-2xl sm:text-3xl font-semibold text-[#231936] ${
                      isHi ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {isHi
                      ? 'आपका परामर्श अनुरोध सफलतापूर्वक दर्ज हुआ'
                      : 'Your Consultation Request Is Received'}
                  </h2>

                  <div className="max-w-lg mx-auto rounded-xl border border-[#C89535]/35 bg-[#F7EFE1] p-5 text-left space-y-2 text-sm text-[#231936]">
                    <p className={isHi ? 'font-hindi' : ''}>
                      <strong className="text-[#9A6E1C]">
                        {isHi ? 'श्रेणी: ' : 'Category: '}
                      </strong>
                      {t(selectedEntry.category.title)}
                    </p>
                    <p className={isHi ? 'font-hindi' : ''}>
                      <strong className="text-[#9A6E1C]">
                        {isHi ? 'सेवा: ' : 'Reading: '}
                      </strong>
                      {t(selectedEntry.service.title)}
                    </p>
                    <p className={isHi ? 'font-hindi' : ''}>
                      <strong className="text-[#9A6E1C]">
                        {isHi ? 'माध्यम: ' : 'Mode: '}
                      </strong>
                      {t(selectedMode)}
                    </p>
                    <p className={isHi ? 'font-hindi' : ''}>
                      <strong className="text-[#9A6E1C]">
                        {isHi ? 'शहर / देश: ' : 'City / Country: '}
                      </strong>
                      {city}
                    </p>
                    {date && (
                      <p>
                        <strong className="text-[#9A6E1C]">
                          {isHi ? 'पसंदीदा तिथि: ' : 'Preferred Date: '}
                        </strong>
                        <span className="tabular-nums">{date}</span>
                      </p>
                    )}
                    <p>
                      <strong className="text-[#9A6E1C]">
                        {isHi ? 'संपर्क: ' : 'Contact: '}
                      </strong>
                      {fullName} ({phone})
                    </p>
                  </div>

                  <p
                    className={`max-w-md mx-auto text-xs sm:text-sm text-[#433A4B] ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    {isHi
                      ? 'बुलबुल जोशी जी आपके शहर के अनुसार आरामदायक समय तय करने के लिए WhatsApp पर संपर्क करेंगी।'
                      : 'Bulbul Joshi Ji will message you on WhatsApp to confirm a comfortable time for your city.'}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isHi
                          ? 'WhatsApp पर विवरण भेजकर पुष्टि करें'
                          : 'Confirm & Send on WhatsApp'}
                      </span>
                    </a>

                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => setBookedRef(null)}
                    >
                      {isHi ? 'नई बुकिंग करें' : 'Book Another Session'}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.1em] text-[#B85A14] ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      {isHi ? 'सरल व गोपनीय बुकिंग फ़ॉर्म' : 'Simple & Private Booking Form'}
                    </p>
                    <h2
                      className={`mt-1 text-2xl font-semibold text-[#231936] ${
                        isHi ? 'font-hindi' : 'font-editorial'
                      }`}
                    >
                      {isHi ? 'अपना परामर्श अनुरोध भेजें' : 'Request Your Personal Reading'}
                    </h2>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#B85A14]/45 bg-[#F5ECDA] px-4 py-3 text-sm font-medium text-[#231936]"
                    >
                      {error}
                    </div>
                  )}

                  {/* Grouped Service Dropdown (7 Categories × 46 Sub-Services) */}
                  <div className="space-y-2">
                    <label
                      htmlFor="booking-service"
                      className={`block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      {isHi
                        ? `1. परामर्श श्रेणी व विषय चुनें (${MAIN_SERVICE_CATEGORIES.length} श्रेणियाँ · ${TOTAL_SUB_SERVICES} सेवाएँ)`
                        : `1. Select Your Reading (${MAIN_SERVICE_CATEGORIES.length} Categories · ${TOTAL_SUB_SERVICES} Topics)`}
                    </label>
                    <select
                      id="booking-service"
                      value={topicId}
                      onChange={(e) => setTopicId(e.target.value)}
                      className={`w-full min-h-[46px] rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm font-medium text-[#231936] focus:border-[#241937] focus:outline-none ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      {MAIN_SERVICE_CATEGORIES.map((category) => (
                        <optgroup key={category.id} label={t(category.title)}>
                          {category.services.map((sub) => (
                            <option key={sub.id} value={sub.id}>
                              {t(sub.title)}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <p className={`text-xs text-[#6E6178] ${isHi ? 'font-hindi' : ''}`}>
                      <strong className="font-medium text-[#9A6E1C]">
                        {isHi ? 'चुनी गई श्रेणी: ' : 'Selected category: '}
                      </strong>
                      {t(selectedEntry.category.title)} · {t(selectedEntry.service.chartFocus)}
                    </p>
                  </div>

                  {/* Consultation Mode Pills */}
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2 ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      {isHi ? '2. परामर्श का माध्यम' : '2. Preferred Mode'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {CONSULT_MODES.map((m) => {
                        const active = modeId === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setModeId(m.id)}
                            aria-pressed={active}
                            className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#241937] text-[#FCF7ED] border-[#241937]'
                                : 'bg-[#FFFDF9] text-[#231936] border-[#C89535]/35 hover:bg-[#F5EAD5]'
                            } ${isHi ? 'font-hindi' : ''}`}
                          >
                            {t(m)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Simple City Input + Optional Preferred Date (No confusing timezone/time slots) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-city"
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2 ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {isHi ? '3. आपका शहर / देश *' : '3. Your City / Country *'}
                        </span>
                      </label>
                      <input
                        id="booking-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder={
                          isHi
                            ? 'जैसे: हरिद्वार, भारत या लंदन, UK'
                            : 'e.g., Haridwar, India or London, UK'
                        }
                        className="w-full min-h-[44px] rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className={`block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2 ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        {isHi ? '4. पसंदीदा तिथि (वैकल्पिक)' : '4. Preferred Date (Optional)'}
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full min-h-[44px] rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Seeker Contact Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className={`block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2 ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        {isHi ? 'आपका पूरा नाम *' : 'Full Name *'}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isHi ? 'जैसे: प्रिया शर्मा' : 'e.g., Priya Sharma'}
                        className="w-full min-h-[44px] rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className={`block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2 ${
                          isHi ? 'font-hindi' : ''
                        }`}
                      >
                        {isHi ? 'WhatsApp / फ़ोन नंबर *' : 'WhatsApp / Phone Number *'}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98..."
                        className="w-full min-h-[44px] rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-birth"
                      className={`block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2 ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      {isHi
                        ? 'जन्म तिथि, समय व स्थान (वैकल्पिक)'
                        : 'Birth Date, Time & Place (Optional)'}
                    </label>
                    <input
                      id="booking-birth"
                      type="text"
                      value={birthDetails}
                      onChange={(e) => setBirthDetails(e.target.value)}
                      placeholder={
                        isHi
                          ? 'उदा. 18 जून 1996, सुबह 07:10, हरिद्वार'
                          : 'e.g., 18 June 1996, 07:10 AM, Haridwar'
                      }
                      className="w-full min-h-[44px] rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className={`block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2 ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      {isHi ? 'अपना प्रश्न साझा करें' : 'Your Question or Situation'}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isHi
                          ? 'प्रेम, विवाह, वैवाहिक शांति, परिवार या करियर से जुड़े अपने प्रश्न लिखें...'
                          : 'Share your question about love, marriage, family harmony, career, or personal growth...'
                      }
                      className="w-full rounded-xl border border-[#C89535]/40 bg-[#FCF7ED] p-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3.5">
                    <Button type="submit" variant="primary" size="lg">
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isHi ? 'परामर्श अनुरोध भेजें' : 'Confirm Appointment Request'}
                      </span>
                    </Button>

                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 max-w-full min-h-[48px] px-4 sm:px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold text-center transition-colors whitespace-normal sm:whitespace-nowrap shrink"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{isHi ? 'WhatsApp पर भेजें' : 'Send Directly on WhatsApp'}</span>
                    </a>
                  </div>

                  <p className={`flex items-center gap-1.5 text-xs font-medium text-[#1B6B46] ${isHi ? 'font-hindi' : ''}`}>
                    <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {isHi
                        ? 'केवल महिलाओं हेतु · 100% गोपनीय · केवल एस्ट्रो बुलबुल जोशी पढ़ती हैं · समय WhatsApp पर आपकी सुविधा से तय होगा'
                        : 'Women-Only Sanctuary · 100% Private · Only Bulbul Joshi reads your form · Call time is arranged comfortably on WhatsApp'}
                    </span>
                  </p>
                </form>
              )}
            </div>

            {/* Right Sidebar Cards */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="editorial-card rounded-2xl p-6 bg-[#F7EFE1] space-y-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F5ECDA]">
                  <img
                    src="/src/assets/images/astrology_vastu_harmony_1797829810535.webp"
                    alt={
                      isHi
                        ? 'शांत और सकारात्मक परामर्श कक्ष का वातावरण'
                        : 'Calm sunlit sanctuary desk prepared for private consultation'
                    }
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.08em] text-[#B85A14] ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    {isHi ? 'तत्काल WhatsApp सहायता' : 'Direct Consultation Desk'}
                  </p>
                  <h3
                    className={`mt-1 text-xl font-semibold text-[#231936] ${
                      isHi ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {isHi ? 'सीधे WhatsApp पर जुड़ें' : 'Direct WhatsApp Support'}
                  </h3>
                  <p
                    className={`mt-2 text-xs sm:text-sm text-[#433A4B] leading-[1.65] ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    {isHi
                      ? 'तुरंत जन्म विवरण भेजने या अपने शहर के अनुसार आरामदायक समय पूछने के लिए सीधे बुलबुल जोशी जी को संदेश भेजें।'
                      : 'Send your birth details and city straight to Bulbul Joshi Ji to arrange a comfortable conversation time.'}
                  </p>
                </div>

                <div className="pt-2 space-y-2.5 text-xs sm:text-sm text-[#231936]">
                  <div className="flex items-center gap-2.5">
                    <PhoneCall className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                    <span className="font-semibold tabular-nums">{WHATSAPP_DISPLAY_PHONE}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                    <span className={isHi ? 'font-hindi' : ''}>
                      {isHi
                        ? 'समय WhatsApp पर आपसी सुविधा से तय किया जाता है'
                        : 'Session time arranged personally via WhatsApp'}
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappSummaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full min-h-[46px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'WhatsApp पर चैट करें' : 'Open WhatsApp Chat'}</span>
                </a>
              </div>

              <div className="editorial-card rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9A6E1C]">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'सभी सेवाएँ देखें' : 'Explore Offerings'}</span>
                </div>
                <p
                  className={`text-xs sm:text-sm text-[#433A4B] leading-[1.65] ${
                    isHi ? 'font-hindi' : ''
                  }`}
                >
                  {isHi
                    ? 'बुकिंग से पहले सभी 7 श्रेणियों व 46 निजी ज्योतिष सेवाओं का विवरण देखें।'
                    : 'Browse all 7 categories and 46 private readings for love, marriage, family, career, and personal clarity.'}
                </p>
                <Button to={ROUTES.services} variant="secondary" size="md">
                  {isHi ? 'सभी सेवाएँ देखें' : 'View All 46 Readings'}
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
