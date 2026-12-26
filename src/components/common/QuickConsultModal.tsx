import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Lock, MessageCircle, PhoneCall, Send, X } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { ASTROLOGER_SERVICES, type AstrologerServiceItem } from '@/src/data/panchangServicesData';
import { useDialogAccessibility } from '@/src/hooks/useDialogAccessibility';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

interface QuickConsultModalProps {
  open: boolean;
  service: AstrologerServiceItem | null;
  onClose: () => void;
}

export function QuickConsultModal({ open, service, onClose }: QuickConsultModalProps) {
  const { language, t } = useLanguage();

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    service?.id ?? ASTROLOGER_SERVICES[0].id
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [birthInfo, setBirthInfo] = useState('');
  const [question, setQuestion] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (service) {
      setSelectedServiceId(service.id);
    }
    setSubmitted(false);
    setError(null);
  }, [service, open]);

  useDialogAccessibility(open, onClose, dialogRef);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !question.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया नाम, फ़ोन/व्हाट्सएप नंबर और अपना प्रश्न लिखें।'
          : 'Please enter your name, phone/WhatsApp number, and your question.'
      );
      return;
    }
    if (!isValidPhone(phone)) {
      setError(
        language === 'hi'
          ? 'कृपया देश कोड सहित सही फ़ोन/WhatsApp नंबर लिखें (8 से 15 अंक)।'
          : 'Please enter a valid phone/WhatsApp number (8 to 15 digits, including country code).'
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (!open) return null;

  const activeService =
    ASTROLOGER_SERVICES.find((item) => item.id === selectedServiceId) ?? ASTROLOGER_SERVICES[0];

  const whatsappModalUrl = buildWhatsAppUrl(
    [
      `Namaste Aaradhya Ji, Consultation Request (${activeService.title.en}):`,
      name ? `Name: ${name}` : null,
      phone ? `Phone: ${phone}` : null,
      birthInfo ? `Birth/Shop Info: ${birthInfo}` : null,
      question ? `Question: ${question}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#231936]/55"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-consult-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl border border-[#C89535]/40 bg-[#FCF7ED] p-6 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={language === 'hi' ? 'बंद करें' : 'Close dialog'}
          className="absolute top-4 right-4 inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full border border-[#C89535]/35 bg-[#FFFDF9] text-[#433A4B] hover:text-[#231936] hover:border-[#9A6E1C] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-10">
          <p className="font-sanskrit text-xs text-[#B85A14] font-medium">
            {language === 'hi' ? 'व्यक्तिगत संवाद · सीधा परामर्श' : 'Direct Consultation With Aaradhya'}
          </p>
          <h2
            id="quick-consult-title"
            className={`mt-1 w-fit max-w-full text-xl sm:text-2xl font-semibold title-royal-gradient pb-0.5 ${
              language === 'hi' ? 'font-hindi' : 'font-editorial'
            }`}
          >
            {language === 'hi' ? 'एस्ट्रो आराध्या से ज्योतिष परामर्श' : 'Speak With Astro Aaradhya'}
          </h2>
        </div>

        {submitted ? (
          <div className="mt-6 py-6 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#9A6E1C] mx-auto" aria-hidden="true" />
            <p className="text-base font-medium text-[#231936]">
              {language === 'hi'
                ? `${name} जी, आपका विवरण WhatsApp पर भेजने के लिए तैयार है।`
                : `${name}, your details are ready to send on WhatsApp.`}
            </p>
            <p className="text-sm text-[#433A4B] leading-[1.65]">
              {language === 'hi'
                ? `जब तक आप नीचे बटन से WhatsApp संदेश नहीं भेजतीं, अनुरोध सबमिट या कन्फ़र्म नहीं माना जाएगा।`
                : `Your request is not submitted or confirmed until you send the prepared message on WhatsApp below.`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappModalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{language === 'hi' ? 'WhatsApp पर भेजें' : 'Send on WhatsApp'}</span>
              </a>
              <Button variant="primary" size="md" onClick={onClose}>
                {language === 'hi' ? 'पूर्ण करें' : 'Done'}
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-[#B85A14]/40 bg-[#F5ECDA] px-3.5 py-2.5 text-xs sm:text-sm text-[#231936]"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="modal-service-select"
                className="block text-xs font-semibold text-[#9A6E1C] mb-1.5"
              >
                {language === 'hi' ? 'परामर्श विषय' : 'Consultation Topic'}
              </label>
              <select
                id="modal-service-select"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full min-h-[44px] rounded-lg border border-[#C89535]/40 bg-[#FFFDF9] px-3.5 text-base sm:text-sm text-[#231936] focus:border-[#9A6E1C] focus:outline-none"
              >
                {ASTROLOGER_SERVICES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {t(item.title)}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-semibold text-[#9A6E1C] mb-1.5"
                >
                  {language === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={language === 'hi' ? 'पूरा नाम' : 'Full name'}
                  className="w-full min-h-[44px] rounded-lg border border-[#C89535]/40 bg-[#FFFDF9] px-3.5 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178]/65 focus:border-[#9A6E1C] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-xs font-semibold text-[#9A6E1C] mb-1.5"
                >
                  {language === 'hi' ? 'फ़ोन / व्हाट्सएप *' : 'Phone / WhatsApp *'}
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="w-full min-h-[44px] rounded-lg border border-[#C89535]/40 bg-[#FFFDF9] px-3.5 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178]/65 focus:border-[#9A6E1C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-birth"
                className="block text-xs font-semibold text-[#9A6E1C] mb-1.5"
              >
                {language === 'hi'
                  ? 'जन्म तिथि, समय एवं स्थान (वैकल्पिक)'
                  : 'Birth Date, Time & Place (Optional)'}
              </label>
              <input
                id="modal-birth"
                type="text"
                value={birthInfo}
                onChange={(e) => setBirthInfo(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'जैसे: 12 अगस्त 1997, 07:15 AM, हरिद्वार'
                    : 'e.g., 12 Aug 1997, 07:15 AM, Haridwar'
                }
                className="w-full min-h-[44px] rounded-lg border border-[#C89535]/40 bg-[#FFFDF9] px-3.5 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178]/65 focus:border-[#9A6E1C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-question"
                className="block text-xs font-semibold text-[#9A6E1C] mb-1.5"
              >
                {language === 'hi' ? 'अपनी समस्या या प्रश्न लिखें *' : 'Share Your Question *'}
              </label>
              <textarea
                id="modal-question"
                rows={3}
                required
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'प्रेम विवाह, रिश्ते, करियर या कुंडली से जुड़ा प्रश्न...'
                    : 'Love marriage guidance, relationship clarity, career, or Kundli question...'
                }
                className="w-full rounded-lg border border-[#C89535]/40 bg-[#FFFDF9] p-3.5 text-base sm:text-sm text-[#231936] placeholder:text-[#6E6178]/65 focus:border-[#9A6E1C] focus:outline-none"
              />
            </div>

            <div className="pt-1 flex flex-wrap items-center justify-end gap-2.5">
              <Button type="button" variant="ghost" size="md" onClick={onClose}>
                {language === 'hi' ? 'रद्द करें' : 'Cancel'}
              </Button>
              <a
                href={whatsappModalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <Button type="submit" variant="primary" size="md">
                <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'hi' ? 'संदेश तैयार करें' : 'Prepare WhatsApp Request'}
                </span>
                <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Button>
            </div>

            <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#1B6B46]">
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'केवल महिलाओं हेतु · 100% गोपनीय · कोई स्पैम कॉल नहीं'
                  : 'Women-Only · 100% Private · Zero spam calls'}
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
