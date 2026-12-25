import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, Lock, Mail, MessageCircle, PhoneCall, Send } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { EmotionalMessageBanner } from '@/src/components/common/EmotionalMessageBanner';
import { FestivalOfferBanner } from '@/src/components/common/FestivalOfferBanner';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ASTROLOGER_SERVICES } from '@/src/data/panchangServicesData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { ROUTES } from '@/src/lib/routes';
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  SERVICE_REGION,
  WHATSAPP_DISPLAY_PHONE,
} from '@/src/lib/whatsapp';

export function ContactPage() {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? ASTROLOGER_SERVICES[0].id;

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [serviceId, setServiceId] = useState(initialService);
  const [birthDetails, setBirthDetails] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useDocumentTitle(
    language === 'hi'
      ? 'संपर्क करें — एस्ट्रो आराध्या | गोपनीय महिला ज्योतिष'
      : 'Contact Astro Aaradhya — Private Women’s Astrology',
    language === 'hi'
      ? 'प्रेम विवाह, ब्रेकअप, कुंडली मिलान या करियर परामर्श के लिए WhatsApp या निजी संपर्क फ़ॉर्म द्वारा एस्ट्रो आराध्या से जुड़ें।'
      : 'Reach Astro Aaradhya privately via WhatsApp or our confidential form for love marriage, breakup, Kundli match, and career consultations.',
    { lang: language }
  );

  const selectedService =
    ASTROLOGER_SERVICES.find((s) => s.id === serviceId) ?? ASTROLOGER_SERVICES[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedContact = contact.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const isValidEmail = emailPattern.test(cleanedContact);
    const digitsOnly = cleanedContact.replace(/\D/g, '');
    const isValidPhone =
      /^[+\d\s().-]+$/.test(cleanedContact) && digitsOnly.length >= 8 && digitsOnly.length <= 15;

    if (!name.trim() || !cleanedContact || !message.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया अपना नाम, ईमेल/फ़ोन और संदेश भरें।'
          : 'Please enter your name, email or phone number, and your inquiry message.'
      );
      return;
    }
    if (!isValidEmail && !isValidPhone) {
      setError(
        language === 'hi'
          ? 'कृपया सही ईमेल पता (जैसे name@example.com) या 8 से 15 अंकों का फ़ोन/WhatsApp नंबर लिखें।'
          : 'Please enter a valid email address (e.g. name@example.com) or phone/WhatsApp number (8 to 15 digits).'
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const inquiryLines = [
    `Namaste Aaradhya Ji, Inquiry from Astro Aaradhya Contact Page:`,
    name ? `Name: ${name}` : null,
    contact ? `Phone/Email: ${contact}` : null,
    `Topic: ${selectedService.title.en}`,
    birthDetails ? `Birth Details: ${birthDetails}` : null,
    message ? `Message: ${message}` : null,
  ].filter(Boolean) as string[];

  const whatsappInquiryUrl = buildWhatsAppUrl(inquiryLines.join('\n'));
  const emailDraftSubject = encodeURIComponent(
    `Consultation Inquiry — ${selectedService.title.en}${name ? ` (${name.trim()})` : ''}`
  );
  const emailDraftBody = encodeURIComponent(inquiryLines.join('\n'));
  const mailtoInquiryUrl = `mailto:${CONTACT_EMAIL}?subject=${emailDraftSubject}&body=${emailDraftBody}`;

  return (
    <div className="bg-[#FCF7ED]">
      {/* 0. Compact Top Brand Banner (matches About page sizing & seamless blend) */}
      <section
        aria-label={
          language === 'hi'
            ? 'एस्ट्रो आराध्या — वैदिक मार्गदर्शन बैनर'
            : 'Astro Aaradhya — Vedic Guidance Banner'
        }
        className="relative w-full overflow-hidden border-b border-[#C89535]/25 bg-gradient-to-r from-[#FBF4E4] via-[#F2E9F7] to-[#EDE0C9]"
      >
        <Link
          to={ROUTES.booking}
          aria-label={
            language === 'hi'
              ? 'अपना परामर्श शुरू करें — बुकिंग पृष्ठ खोलें'
              : 'Begin Your Journey — Open Booking Page'
          }
          className="group block relative w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C89535]"
        >
          <img
            src="/images/banner-contact-aaradhya.webp"
            alt={
              language === 'hi'
                ? 'एस्ट्रो आराध्या — अंग्रेज़ी और हिन्दी में वैदिक ज्योतिष एवं संबंध मार्गदर्शन'
                : 'Astro Aaradhya — Vedic Guidance in English & Hindi'
            }
            width={1600}
            height={600}
            decoding="async"
            fetchPriority="high"
            className="block w-full h-auto aspect-[8/3] select-none transition-transform duration-500 ease-out group-hover:scale-[1.01]"
          />
        </Link>
      </section>

      <EditorialBanner
        breadcrumbs={[
          { label: language === 'hi' ? 'मुख्य पृष्ठ' : 'Home', to: ROUTES.home },
          { label: language === 'hi' ? 'संपर्क' : 'Contact' },
        ]}
        kicker={language === 'hi' ? 'संपर्क केंद्र' : 'CONNECT & INQUIRE'}
        sanskrit="संवाद · व्यक्तिगत ज्योतिष परामर्श"
        title={
          language === 'hi'
            ? 'एस्ट्रो आराध्या से ज्योतिष परामर्श हेतु संपर्क करें'
            : 'Request a Kundli Reading or Love Guidance Session'
        }
        description={
          language === 'hi'
            ? 'जन्म कुंडली विश्लेषण, प्रेम विवाह, टैरो-अंकज्योतिष या सरल गृह वास्तु मार्गदर्शन के लिए अपना विवरण साझा करें अथवा सीधे WhatsApp करें।'
            : 'Share your birth details or question below, or message Astro Aaradhya directly via WhatsApp for a confidential consultation.'
        }
        imageSrc="/src/assets/images/astrology_tarot_numerology_1797829811116.webp"
        imageAlt={
          language === 'hi'
            ? 'टैरो कार्ड, नोटबुक और शांत पीतल दीपक'
            : 'Editorial tarot cards, journal and brass candle on warm cream linen'
        }
        imageAspect="fourThree"
        imageCaption={
          language === 'hi'
            ? 'गोपनीय परामर्श एवं सीधा WhatsApp संवाद'
            : 'Confidential Kundli Analysis & Instant WhatsApp Desk'
        }
        isHindi={language === 'hi'}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'WhatsApp संदेश भेजें' : 'Message on WhatsApp'}</span>
            </a>
            <Button to={ROUTES.booking} variant="secondary" size="lg">
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'स्लॉट बुक करें' : 'Book Appointment'}</span>
            </Button>
          </div>
        }
      />

      <EmotionalMessageBanner variant="contact" />

      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED]">
        <Container className="space-y-6 sm:space-y-8">
          <FestivalOfferBanner placement="contact" variant="strip" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 editorial-card rounded-2xl p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2
                    className="w-12 h-12 text-[#9A6E1C] mx-auto"
                    aria-hidden="true"
                  />
                  <h2
                    className={`text-2xl font-semibold text-[#231936] ${
                      language === 'hi' ? 'font-hindi' : 'font-editorial'
                    }`}
                  >
                    {language === 'hi'
                      ? 'आपका संदेश WhatsApp या ईमेल के लिए तैयार है'
                      : 'Your Inquiry Is Prepared to Send'}
                  </h2>
                  <p className="text-sm text-[#433A4B] max-w-lg mx-auto leading-[1.7]">
                    {language === 'hi'
                      ? `धन्यवाद ${name} जी। यह संदेश अभी वेबसाइट द्वारा भेजा या सहेजा नहीं गया है—कृपया नीचे WhatsApp या ईमेल बटन दबाकर इसे सीधे एस्ट्रो आराध्या को भेजें।`
                      : `Thank you, ${name}. Your inquiry has not been submitted yet—please tap WhatsApp or Email below to send your prepared message directly to Astro Aaradhya.`}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {language === 'hi' ? 'WhatsApp पर भेजें' : 'Send via WhatsApp Now'}
                      </span>
                    </a>
                    <a
                      href={mailtoInquiryUrl}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#C89535]/60 bg-[#FCF7ED] text-[#231936] hover:bg-[#F5EAD5] text-sm font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                      <span>
                        {language === 'hi' ? 'ईमेल ड्राफ़्ट खोलें' : 'Open Email Draft'}
                      </span>
                    </a>
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={() => {
                        setSubmitted(false);
                      }}
                    >
                      {language === 'hi' ? 'संदेश संपादित करें' : 'Edit Inquiry'}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#B85A14]/45 bg-[#B85A14]/10 px-4 py-3 text-sm font-medium text-[#231936]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2"
                      >
                        {language === 'hi' ? 'आपका पूरा नाम *' : 'Full Name *'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={language === 'hi' ? 'जैसे: अंजलि शर्मा' : 'e.g., Anjali Sharma'}
                        className="w-full min-h-[44px] rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone-email"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2"
                      >
                        {language === 'hi' ? 'ईमेल या व्हाट्सएप नंबर *' : 'Email or Phone *'}
                      </label>
                      <input
                        id="contact-phone-email"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={
                          language === 'hi' ? 'ईमेल या +91 मोबाइल नंबर' : 'Email or +91 phone number'
                        }
                        className="w-full min-h-[44px] rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2"
                      >
                        {language === 'hi' ? 'सेवा चुनें' : 'Select Service'}
                      </label>
                      <select
                        id="contact-service"
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                        className="w-full min-h-[44px] rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                      >
                        {ASTROLOGER_SERVICES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {t(s.title)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-birth"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2"
                      >
                        {language === 'hi'
                          ? 'जन्म तिथि, समय व स्थान (वैकल्पिक)'
                          : 'Birth Date, Time & Place (Optional)'}
                      </label>
                      <input
                        id="contact-birth"
                        type="text"
                        value={birthDetails}
                        onChange={(e) => setBirthDetails(e.target.value)}
                        placeholder={
                          language === 'hi'
                            ? 'उदा. 14 मई 1995, 06:30 AM, हरिद्वार'
                            : 'e.g., 14 May 1995, 06:30 AM, Haridwar'
                        }
                        className="w-full min-h-[44px] rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-2"
                    >
                      {language === 'hi' ? 'आपका प्रश्न या परामर्श विवरण *' : 'Your Question or Consultation Details *'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        language === 'hi'
                          ? 'प्रेम, विवाह, करियर, परिवार या कुंडली से जुड़ा अपना प्रश्न लिखें...'
                          : 'Share your love, marriage, career, family, or astrology question...'
                      }
                      className="w-full rounded-lg border border-[#C89535]/40 bg-[#FCF7ED] p-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178] focus:border-[#241937] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button type="submit" variant="primary" size="lg">
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {language === 'hi' ? 'संदेश तैयार करें' : 'Prepare Inquiry'}
                      </span>
                    </Button>

                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{language === 'hi' ? 'WhatsApp पर भेजें' : 'Send on WhatsApp'}</span>
                    </a>
                  </div>

                  <p className="flex items-center gap-1.5 text-xs font-medium text-[#1B6B46]">
                    <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {language === 'hi'
                        ? 'केवल महिलाओं हेतु · 100% गोपनीय · केवल एस्ट्रो आराध्या पढ़ती हैं · परिवार से साझा नहीं'
                        : 'Women-Only · 100% Private · Read only by Astro Aaradhya · Never shared with family'}
                    </span>
                  </p>
                </form>
              )}
            </div>

            {/* Right WhatsApp & Aaradhya Desk Contact Card */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="editorial-card rounded-2xl p-6 bg-[#F7EFE1] space-y-4">
                <p
                  className={`text-xs font-semibold text-[#B85A14] ${
                    language === 'hi' ? 'font-sanskrit' : 'uppercase tracking-[0.08em]'
                  }`}
                >
                  {language === 'hi' ? 'सीधा संपर्क · WhatsApp डेस्क' : 'DIRECT WHATSAPP DESK'}
                </p>
                <h2
                  className={`text-xl font-semibold text-[#231936] ${
                    language === 'hi' ? 'font-hindi' : 'font-editorial'
                  }`}
                >
                  {language === 'hi' ? 'WhatsApp एवं फ़ोन सहायता' : 'WhatsApp & Call Support'}
                </h2>
                <p className="text-xs sm:text-sm text-[#433A4B] leading-[1.65]">
                  {language === 'hi'
                    ? 'तत्काल मार्गदर्शन, प्रेम विवाह परामर्श या अपॉइंटमेंट समय के लिए सीधे हमारे WhatsApp पर संदेश भेजें।'
                    : 'Reach out directly on WhatsApp for quick Kundli queries, love marriage guidance, or consultation scheduling.'}
                </p>

                <div className="space-y-2.5 pt-2 text-sm text-[#231936]">
                  <div className="flex items-center gap-2.5">
                    <PhoneCall className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                    <span className="font-semibold tabular-nums">{WHATSAPP_DISPLAY_PHONE}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-xs sm:text-sm font-medium hover:text-[#9A6E1C] transition-colors break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                    <span className="text-xs sm:text-sm">
                      {language === 'hi'
                        ? 'प्रातः ०८:०० से रात्रि ०९:३० (सोम–रवि)'
                        : '08:00 AM – 09:30 PM IST (All Days)'}
                    </span>
                  </div>
                  <p className="text-xs text-[#6E6178] pt-1 border-t border-[#C89535]/20">
                    {t(SERVICE_REGION)}
                  </p>
                </div>

                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full min-h-[46px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'hi' ? 'WhatsApp चैट खोलें' : 'Chat on WhatsApp'}</span>
                </a>
              </div>

              <FestivalOfferBanner placement="contact" variant="tile" />
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
