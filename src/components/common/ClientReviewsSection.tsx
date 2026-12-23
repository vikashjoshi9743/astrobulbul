import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Quote, Star } from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { SectionHeading } from '@/src/components/common/SectionHeading';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { CLIENT_REVIEWS } from '@/src/data/astrologerShowcaseData';
import { ROUTES } from '@/src/lib/routes';

interface ClientReviewsSectionProps {
  limit?: number;
  background?: 'cream' | 'parchment';
  id?: string;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter((part) => part !== '&')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

export function ClientReviewsSection({
  limit,
  background = 'parchment',
  id = 'client-reviews',
}: ClientReviewsSectionProps) {
  const { language, t } = useLanguage();
  const [avatarErrors, setAvatarErrors] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);

  const visibleReviews =
    limit && !showAll ? CLIENT_REVIEWS.slice(0, limit) : CLIENT_REVIEWS;
  const hasMore = Boolean(limit && CLIENT_REVIEWS.length > limit);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`py-9 sm:py-12 lg:py-20 border-b border-[#C89535]/25 ${
        background === 'cream' ? 'bg-[#FCF7ED]' : 'bg-[#F7EFE1]'
      }`}
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div id={`${id}-heading`}>
            <SectionHeading
              sanskritLabel="अनुभव एवं विश्वास · भारत एवं विदेश"
              kicker={
                language === 'hi'
                  ? 'ग्राहक अनुभव एवं समीक्षाएँ'
                  : 'GLOBAL CLIENT STORIES & REVIEWS'
              }
              title={
                language === 'hi'
                  ? 'भारत और १८+ देशों की महिलाओं व युवतियों के अनुभव'
                  : 'Real Stories From Women & Girls Worldwide'
              }
              subtitle={
                language === 'hi'
                  ? 'भारत, कनाडा, USA, UK, जर्मनी, दुबई, क़तर, ओमान, कुवैत, ऑस्ट्रेलिया, न्यूज़ीलैंड, नेपाल, मॉरीशस, सिंगापुर, मलेशिया, फ़िजी, दक्षिण अफ़्रीका व केन्या से महिला-केंद्रित नमूना अनुभव।'
                  : 'Women-only showcase preview stories spanning India, Canada, USA, UK, Germany, UAE, Qatar, Oman, Kuwait, Australia, NZ, Nepal, Mauritius, Singapore, Malaysia, Fiji, South Africa & Kenya.'
              }
            />
          </div>

          {/* Crisp Global Rating Summary */}
          <div className="editorial-card rounded-2xl px-5 py-4 flex items-center gap-4 shrink-0 self-start lg:self-auto">
            <div>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#231936] leading-none tabular-nums">
                4.9<span className="text-base text-[#9A6E1C] font-medium"> / 5</span>
              </p>
              <div className="mt-1.5 flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-[#D39321] text-[#D39321]"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
            <div className="h-9 w-px bg-[#C89535]/30" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="text-xs sm:text-sm font-semibold text-[#231936] inline-flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5 text-[#9A6E1C]" aria-hidden="true" />
                <span className="tabular-nums">4,800+</span>
              </p>
              <p className="text-[11px] sm:text-xs text-[#6E6178]">
                {language === 'hi' ? '१८+ देशों में परामर्श' : 'Readings · 18+ countries'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleReviews.map((review) => {
            const hasAvatar = Boolean(review.avatar && !avatarErrors[review.id]);
            return (
              <article
                key={review.id}
                className="editorial-card rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-[#C89535]/70 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#D39321] text-[#D39321]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="w-5 h-5 text-[#C89535]/50 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className={`text-sm text-[#352C40] leading-[1.72] ${
                      language === 'hi' ? 'font-hindi' : ''
                    }`}
                  >
                    “{t(review.quote)}”
                  </p>
                </div>

                <div className="pt-4 border-t border-[#C89535]/20 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#FCF7ED] border border-[#C89535]/35 bg-[#F5ECDA] flex items-center justify-center shrink-0">
                      {hasAvatar ? (
                        <img
                          src={review.avatar}
                          alt={review.name}
                          width={384}
                          height={384}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setAvatarErrors((prev) => ({ ...prev, [review.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-xs font-semibold text-[#231936]">
                          {getInitials(review.name)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#231936] truncate">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#6E6178] truncate">{t(review.city)}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-[11px] font-semibold text-[#9A6E1C]">
                      {t(review.serviceLabel)}
                    </p>
                    <p className="text-[11px] text-[#6E6178]">{t(review.dateLabel)}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {hasMore && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-[#C89535] bg-[#FFFDF9] text-[#241937] hover:bg-[#F5EAD5] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              {showAll
                ? language === 'hi'
                  ? 'कम समीक्षाएँ दिखाएँ'
                  : 'Show Fewer Reviews'
                : language === 'hi'
                  ? `सभी ${CLIENT_REVIEWS.length} समीक्षाएँ पढ़ें`
                  : `Read All ${CLIENT_REVIEWS.length} Client Stories`}
            </button>

            <Link
              to={ROUTES.stories}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 py-2.5 rounded-full bg-[#241937] text-[#FCF7ED] hover:bg-[#352650] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <span>
                {language === 'hi' ? 'सफलता की कहानियाँ देखें' : 'Read Transformation Stories'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              to={ROUTES.locations}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full border border-[#C89535]/50 bg-transparent text-[#241937] hover:bg-[#F5EAD5] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Globe2 className="w-4 h-4 text-[#9A6E1C] shrink-0" aria-hidden="true" />
              <span>
                {language === 'hi' ? 'सभी १८ देश व शहर' : 'All 18 Countries & Cities'}
              </span>
            </Link>
          </div>
        )}

        <p className="mt-6 text-center text-[11px] text-[#6E6178]">
          {language === 'hi'
            ? 'पारदर्शिता सूचना: ऊपर दिखाए गए अनुभव नमूना प्रदर्शन (sample showcase) हैं—लाइव प्रचार या Google Ads से पहले इन्हें सत्यापित वास्तविक महिला ग्राहकों के अनुभवों से बदलें।'
            : 'Sample showcase previews: Replace these illustrative women-only reviews with verified client feedback before launching live ads.'}
        </p>
      </Container>
    </section>
  );
}
