import { Calendar, Clock, Sun } from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { EditorialBanner } from '@/src/components/common/EditorialBanner';
import { FestivalOfferBanner } from '@/src/components/common/FestivalOfferBanner';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { WEEKDAY_PANCHANG_GUIDES } from '@/src/data/panchangServicesData';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function PanchangPage() {
  const { language, t } = useLanguage();

  useDocumentTitle(
    language === 'hi' ? 'वैदिक पंचांग एवं शुभ मुहूर्त — ASTRO AARADHYA' : 'Vedic Panchang & Shubh Muhurta — ASTRO AARADHYA',
    language === 'hi'
      ? 'तिथि, वार, नक्षत्र, योग, करण और विवाह व नए कार्य हेतु शुभ मुहूर्त की सरल वैदिक जानकारी।'
      : 'Learn the five pillars of Vedic Panchang—Tithi, Vara, Nakshatra, Yoga & Karana—and how to choose peaceful Shubh Muhurta timing.',
    { lang: language }
  );

  const now = new Date();
  const todayWeekday = now.getDay();
  const todayGuide =
    WEEKDAY_PANCHANG_GUIDES.find((d) => d.weekdayIndex === todayWeekday) ??
    WEEKDAY_PANCHANG_GUIDES[0];

  const formattedDate = new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN' : 'en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(now);

  // Approximate lunar day (synodic cycle reference from known New Moon epoch)
  const synodicDays = 29.53058867;
  const knownNewMoonMs = Date.UTC(2026, 11, 9, 0, 0, 0);
  const diffDays = (now.getTime() - knownNewMoonMs) / (1000 * 60 * 60 * 24);
  const lunarAge = ((diffDays % synodicDays) + synodicDays) % synodicDays;
  const tithiIndex = Math.floor((lunarAge / synodicDays) * 30) + 1;
  const isShukla = tithiIndex <= 15;
  const pakshaTithiNum = isShukla ? tithiIndex : tithiIndex - 15;

  return (
    <div className="bg-[#FCF7ED]">
      <EditorialBanner
        kicker={language === 'hi' ? 'भारतीय काल गणना' : 'SACRED INDIAN ALMANAC'}
        sanskrit="पञ्चाङ्ग · तिथि वार नक्षत्र योग करण"
        title={language === 'hi' ? 'दैनिक पंचांग एवं शुभ मुहूर्त' : 'Vedic Panchang & Daily Muhurta'}
        description={
          language === 'hi'
            ? 'आज का वार, पक्ष, तिथि संदर्भ, राहुकाल और अभिजित मुहूर्त के अनुसार अपने शुभ कार्यों का समय चुनें।'
            : 'Align daily worship, travel, and sankalpa with the five limbs of Vedic time, Abhijit Muhurta, and Rahukaal guidance.'
        }
        imageSrc="/src/assets/images/banner_panchang_muhurta_1797595531095.webp"
        imageAlt={
          language === 'hi'
            ? 'वैदिक पंचांग पोथी, रुद्राक्ष माला, गेंदे के फूल और पीतल की घंटी'
            : 'Sacred Vedic Panchang manuscript with Rudraksha mala, marigold petals and brass temple bell'
        }
        imageCaption={
          language === 'hi'
            ? 'पञ्चाङ्ग · तिथि, वार, नक्षत्र, योग और अभिजित मुहूर्त'
            : 'Vedic Panchang · Sacred Timing, Abhijit Muhurta & Rahukaal'
        }
        isHindi={language === 'hi'}
      />

      <section className="py-8 sm:py-10 lg:py-20 bg-[#FCF7ED]">
        <Container>
          {/* Today's Live Panchang Highlight */}
          <div className="editorial-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#C89535]/25">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-[#9A6E1C]" aria-hidden="true" />
                <span className="text-base sm:text-lg font-semibold text-[#231936]">
                  {formattedDate}
                </span>
              </div>
              <span className="text-xs sm:text-sm text-[#B85A14] font-semibold">
                {t(todayGuide.vara)} · {t(todayGuide.graha)}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-xl border border-[#C89535]/30 bg-[#F7EFE1] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C]">
                  {language === 'hi' ? 'पक्ष एवं तिथि (चन्द्र कला)' : 'Lunar Paksha & Tithi'}
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#231936] tabular-nums">
                  {isShukla
                    ? language === 'hi'
                      ? `शुक्ल पक्ष · तिथि ${pakshaTithiNum}`
                      : `Shukla Paksha · Tithi ${pakshaTithiNum}`
                    : language === 'hi'
                      ? `कृष्ण पक्ष · तिथि ${pakshaTithiNum}`
                      : `Krishna Paksha · Tithi ${pakshaTithiNum}`}
                </p>
              </div>

              <div className="rounded-xl border border-[#C89535]/30 bg-[#F7EFE1] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C]">
                  {language === 'hi' ? 'आज की ग्रह ऊर्जा' : 'Planetary Focus'}
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#231936]">
                  {t(todayGuide.deity)}
                </p>
              </div>

              <div className="rounded-xl border border-[#C89535]/30 bg-[#F7EFE1] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#9A6E1C] flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-[#9A6E1C]" aria-hidden="true" />
                  <span>{language === 'hi' ? 'अभिजित मुहूर्त (शुभ)' : 'Abhijit Muhurta'}</span>
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#231936] tabular-nums">
                  {todayGuide.abhijitWindow}
                </p>
              </div>

              <div className="rounded-xl border border-[#C89535]/30 bg-[#F7EFE1] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B85A14] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#B85A14]" aria-hidden="true" />
                  <span>{language === 'hi' ? 'राहुकाल (वर्जित समय)' : 'Rahukaal Window'}</span>
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#231936] tabular-nums">
                  {todayGuide.rahukaal}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-[#433A4B]">
              <strong className="text-[#9A6E1C] font-semibold">
                {language === 'hi' ? 'आज का शुभ संकल्प: ' : 'Today’s Auspicious Focus: '}
              </strong>
              {t(todayGuide.auspiciousFocus)}
            </p>
            <p className="mt-3 text-xs text-[#6E6178] leading-[1.55]">
              {language === 'hi'
                ? 'नोट: ऊपर दिखाई गई पक्ष व तिथि औसत चंद्र चक्र पर आधारित अनुमानित संदर्भ है। आपके शहर के सूर्योदय व टाइम ज़ोन के अनुसार सटीक तिथि व मुहूर्त ±1 तिथि तक बदल सकता है—शुभ कार्यों से पहले स्थानीय पंचांग या व्यक्तिगत परामर्श से पुष्टि अवश्य करें।'
                : 'Note: The Paksha & Tithi shown above is an approximate reference based on the mean lunar cycle and may differ by ±1 Tithi depending on your city’s sunrise and timezone. Please confirm with a local Panchang or private consultation before important ceremonies.'}
            </p>
          </div>

          <FestivalOfferBanner
            placement="panchang"
            compact
            className="mt-8"
          />

          {/* Weekly Panchang & Rahukaal Reference Table */}
          <div className="mt-10 editorial-card rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#C89535]/25 bg-[#F7EFE1]">
              <h2
                className={`text-lg font-semibold text-[#231936] ${
                  language === 'hi' ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {language === 'hi'
                  ? 'सप्ताह के सातों वार, ग्रह एवं राहुकाल सारणी'
                  : 'Weekly Vara, Ruling Graha & Rahukaal Reference'}
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#C89535]/20 text-xs uppercase tracking-[0.06em] text-[#9A6E1C]">
                    <th className="py-3.5 px-5 font-semibold">
                      {language === 'hi' ? 'वार' : 'Vara'}
                    </th>
                    <th className="py-3.5 px-5 font-semibold">
                      {language === 'hi' ? 'स्वामी ग्रह' : 'Ruling Graha'}
                    </th>
                    <th className="py-3.5 px-5 font-semibold">
                      {language === 'hi' ? 'ग्रह ऊर्जा' : 'Planetary Focus'}
                    </th>
                    <th className="py-3.5 px-5 font-semibold">
                      {language === 'hi' ? 'राहुकाल' : 'Rahukaal'}
                    </th>
                    <th className="py-3.5 px-5 font-semibold">
                      {language === 'hi' ? 'शुभ कर्म' : 'Auspicious Worship'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C89535]/15">
                  {WEEKDAY_PANCHANG_GUIDES.map((row) => {
                    const isToday = row.weekdayIndex === todayWeekday;
                    return (
                      <tr
                        key={row.weekdayIndex}
                        className={
                          isToday
                            ? 'bg-[#F5ECDA] text-[#231936] font-medium'
                            : 'text-[#433A4B] hover:bg-[#FCF7ED]'
                        }
                      >
                        <td className="py-3.5 px-5 font-semibold text-[#231936] whitespace-nowrap">
                          {t(row.vara)}
                        </td>
                        <td className="py-3.5 px-5 font-medium text-[#9A6E1C] whitespace-nowrap">
                          {t(row.graha)}
                        </td>
                        <td className="py-3.5 px-5 whitespace-nowrap">{t(row.deity)}</td>
                        <td className="py-3.5 px-5 tabular-nums whitespace-nowrap font-medium text-[#B85A14]">
                          {row.rahukaal}
                        </td>
                        <td className="py-3.5 px-5">{t(row.auspiciousFocus)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
