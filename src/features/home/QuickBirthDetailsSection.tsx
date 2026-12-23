import { useState, type FormEvent } from 'react';
import { CheckCircle2, Lock, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

export function QuickBirthDetailsSection() {
  const { language } = useLanguage();
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [tob, setTob] = useState('');
  const [place, setPlace] = useState('');
  const [question, setQuestion] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !dob.trim() || !question.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया अपना नाम, जन्म तिथि और मुख्य प्रश्न अवश्य लिखें।'
          : 'Please enter your name, date of birth, and your main question.'
      );
      return;
    }
    setError(null);
    setSubmittedRef(`KUNDLI-${String(Date.now()).slice(-4)}`);
  };

  const whatsappUrl = buildWhatsAppUrl(
    [
      `Namaste Bulbul Joshi Ji, I am sharing my birth details for guidance:`,
      submittedRef ? `Ref: ${submittedRef}` : null,
      name ? `Name: ${name}` : null,
      dob ? `DOB: ${dob}` : null,
      tob ? `Time: ${tob}` : `Time: Unknown / Approx`,
      place ? `Birth Place: ${place}` : null,
      question ? `Question: ${question}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <section
      id="share-birth-details"
      aria-labelledby="birth-form-heading"
      className="py-9 sm:py-12 lg:py-20 bg-[#F7EFE1] border-b border-[#C89535]/25"
    >
      <Container>
        <div className="editorial-card rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div id="birth-form-heading">
                <SectionHeading
                  sanskritLabel="जन्म विवरण साझा करें"
                  kicker={
                    language === 'hi' ? 'त्वरित कुंडली समीक्षा' : 'START YOUR CONSULTATION'
                  }
                  title={
                    language === 'hi'
                      ? 'अपनी जन्म तिथि, समय व प्रश्न भेजें'
                      : 'Share Your Birth Details With Bulbul Joshi'
                  }
                  subtitle={
                    language === 'hi'
                      ? 'भारत या विदेश—कहीं से भी अपना विवरण भेजें। यह केवल एस्ट्रो बुलबुल जोशी द्वारा पढ़ा जाता है और आप सीधे WhatsApp पर गोपनीय स्लॉट पा सकती हैं।'
                      : 'From India or anywhere worldwide—share your birth chart privately. Only Astro Bulbul Joshi reads your details and replies with a calm consultation window.'
                  }
                />
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#433A4B] pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1B6B46] shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'सही जन्म समय न होने पर भी टैरो व अंक से सहायता'
                      : 'Don’t know your birth time? Tarot & Numerology still work'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1B6B46] shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'सभी विवरण १००% गोपनीय व सुरक्षित'
                      : '100% private — never shared with anyone'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1B6B46] shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'अंग्रेज़ी व हिन्दी दोनों भाषाओं में उपलब्ध'
                      : 'Sessions available in English, Hindi & Hinglish'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              {submittedRef ? (
                <div className="rounded-2xl border border-[#C89535]/35 bg-[#FCF7ED] p-6 sm:p-8 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#1B6B46] mx-auto" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E1C] tabular-nums">
                    {submittedRef}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#231936]">
                    {language === 'hi'
                      ? 'आपका जन्म विवरण तैयार है'
                      : 'Your Birth Details Are Ready to Send'}
                  </h3>
                  <p className="text-sm text-[#433A4B] max-w-md mx-auto leading-[1.65]">
                    {language === 'hi'
                      ? 'नीचे दिए WhatsApp बटन पर क्लिक कर एक ही टैप में अपना संपूर्ण विवरण बुलबुल जोशी जी को भेजें।'
                      : 'Tap below to send your pre-filled birth details straight to Astro Bulbul Joshi on WhatsApp for priority scheduling.'}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {language === 'hi' ? 'WhatsApp पर भेजें' : 'Send via WhatsApp'}
                      </span>
                    </a>
                    <Button
                      type="button"
                      variant="secondary"
                      size="md"
                      onClick={() => setSubmittedRef(null)}
                    >
                      {language === 'hi' ? 'संपादित करें' : 'Edit Details'}
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#C89535]/30 bg-[#FCF7ED] p-6 space-y-4"
                >
                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#B85A14]/40 bg-[#FFFDF9] px-3.5 py-2 text-xs font-medium text-[#231936]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quick-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1.5"
                      >
                        {language === 'hi' ? 'पूरा नाम *' : 'Full Name *'}
                      </label>
                      <input
                        id="quick-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={language === 'hi' ? 'उदा. नेहा शर्मा' : 'e.g., Neha Sharma'}
                        className="w-full min-h-[44px] rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178]/70 focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quick-dob"
                        className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1.5"
                      >
                        {language === 'hi' ? 'जन्म तिथि *' : 'Date of Birth *'}
                      </label>
                      <input
                        id="quick-dob"
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full min-h-[44px] rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] px-4 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quick-tob"
                        className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1.5"
                      >
                        {language === 'hi' ? 'जन्म समय (वैकल्पिक)' : 'Time of Birth (Optional)'}
                      </label>
                      <input
                        id="quick-tob"
                        type="time"
                        value={tob}
                        onChange={(e) => setTob(e.target.value)}
                        className="w-full min-h-[44px] rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] px-4 text-base sm:text-sm text-[#231936] focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quick-place"
                        className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1.5"
                      >
                        {language === 'hi' ? 'जन्म शहर / देश' : 'Birth City / Country'}
                      </label>
                      <input
                        id="quick-place"
                        type="text"
                        value={place}
                        onChange={(e) => setPlace(e.target.value)}
                        placeholder={language === 'hi' ? 'उदा. जयपुर, लंदन, दुबई' : 'e.g., Delhi, London, Dubai'}
                        className="w-full min-h-[44px] rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] px-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178]/70 focus:border-[#241937] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quick-question"
                      className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] mb-1.5"
                    >
                      {language === 'hi' ? 'आपका मुख्य प्रश्न *' : 'Your Main Question *'}
                    </label>
                    <textarea
                      id="quick-question"
                      rows={3}
                      required
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder={
                        language === 'hi'
                          ? 'प्रेम विवाह, करियर, विदेश योग, व्यापार या परिवार से संबंधित अपना प्रश्न संक्षेप में लिखें...'
                          : 'Briefly share your question (love marriage, career, abroad move, family peace, Vastu)...'
                      }
                      className="w-full rounded-xl border border-[#C89535]/40 bg-[#FFFDF9] p-4 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178]/70 focus:border-[#241937] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button type="submit" variant="primary" size="lg">
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {language === 'hi' ? 'विवरण तैयार करें' : 'Prepare My Reading'}
                      </span>
                    </Button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{language === 'hi' ? 'सीधे WhatsApp' : 'Send on WhatsApp'}</span>
                    </a>
                  </div>

                  <p className="pt-1 flex items-center gap-1.5 text-xs font-medium text-[#1B6B46]">
                    <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {language === 'hi'
                        ? '100% गोपनीय · केवल एस्ट्रो बुलबुल जोशी पढ़ती हैं · कोई स्पैम कॉल नहीं · परिवार से कभी साझा नहीं'
                        : '100% Private · Read Only by Astro Bulbul Joshi · No Spam Calls · Never Shared With Family'}
                    </span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
