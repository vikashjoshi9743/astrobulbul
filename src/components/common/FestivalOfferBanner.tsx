import type { ReactElement } from 'react';
import { ArrowRight, Calendar, MessageCircle, Sparkles } from 'lucide-react';
import { Container } from '@/src/components/common/Container';
import { useFestivalOffer } from '@/src/contexts/FestivalOffersContext';
import { useLanguage } from '@/src/contexts/LanguageContext';
import type { FestivalPlacement } from '@/src/data/festivalOffersConfig';
import { buildWhatsAppUrl } from '@/src/lib/whatsapp';

export type FestivalBannerVariant = 'banner' | 'strip' | 'tile';

interface FestivalOfferBannerProps {
  placement: Exclude<FestivalPlacement, 'strip' | 'introModal'>;
  /** Visual format tailored to the slot: full editorial banner, slim horizontal strip, or grid/sidebar card tile. */
  variant?: FestivalBannerVariant;
  /** Wrap the banner inside a responsive page Container section (use for full-width page flow). */
  withContainer?: boolean;
  /** Optional subtle surface background when wrapped as a section. */
  sectionClassName?: string;
  /** Optional extra classes on the card container. */
  className?: string;
  /** Slightly tighter vertical padding for in-article or tool placements. */
  compact?: boolean;
}

export function FestivalOfferBanner({
  placement,
  variant = 'banner',
  withContainer = false,
  sectionClassName = 'py-8 sm:py-10 bg-[#FCF7ED]',
  className = '',
  compact = false,
}: FestivalOfferBannerProps) {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';
  const offer = useFestivalOffer(placement);

  if (!offer) return null;

  const hasImage = Boolean(offer.imageSrc);
  const whatsappUrl = buildWhatsAppUrl(t(offer.whatsappMessage));

  const liveBadge = (
    <span
      className={`inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-[#9A6E1C] ${
        isHi ? 'font-hindi' : 'uppercase tracking-[0.08em]'
      }`}
    >
      <span
        aria-hidden="true"
        className="festival-offer-dot h-2 w-2 rounded-full bg-[#B85A14] shrink-0"
      />
      <Sparkles className="w-3.5 h-3.5 text-[#C89535] shrink-0" aria-hidden="true" />
      <span>{t(offer.badge)}</span>
    </span>
  );

  let card: ReactElement;

  if (variant === 'strip') {
    card = (
      <aside
        data-festival-offer={offer.id}
        data-festival-placement={placement}
        data-festival-variant="strip"
        aria-label={t(offer.badge)}
        className={`festival-offer-glow festival-offer-shimmer relative overflow-hidden rounded-2xl border border-[#C89535]/55 bg-gradient-to-r from-[#241937] via-[#2F2147] to-[#241937] text-[#FCF7ED] px-4 py-3.5 sm:px-5 sm:py-3.5 ${className}`}
      >
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {hasImage && (
              <div className="hidden sm:block w-16 h-11 rounded-lg overflow-hidden border border-[#E6C272]/45 shrink-0 bg-[#1D142E]">
                <img
                  src={offer.imageSrc}
                  alt={offer.imageAlt ? t(offer.imageAlt) : t(offer.title)}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="min-w-0 space-y-0.5">
              <p
                className={`inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#E6C272] ${
                  isHi ? 'font-hindi' : 'uppercase tracking-[0.07em]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="festival-offer-dot h-2 w-2 rounded-full bg-[#E6C272] shrink-0"
                />
                <span>{t(offer.badge)}</span>
              </p>
              <p
                className={`text-sm sm:text-[15px] font-semibold text-[#FCF7ED] leading-[1.35] ${
                  isHi ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {t(offer.title)}
              </p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#E6C272] text-[#241937] hover:bg-[#F3D895] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-center ${
              isHi ? 'font-hindi' : ''
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t(offer.ctaText)}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </aside>
    );
  } else if (variant === 'tile') {
    card = (
      <aside
        data-festival-offer={offer.id}
        data-festival-placement={placement}
        data-festival-variant="tile"
        aria-label={t(offer.badge)}
        className={`festival-offer-glow festival-offer-shimmer relative overflow-hidden rounded-2xl border border-[#C89535]/55 bg-gradient-to-br from-[#FFFDF9] via-[#FCF7ED] to-[#F4E7CF] flex flex-col justify-between h-full ${className}`}
      >
        <div className="relative z-10 flex flex-col h-full">
          {hasImage ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#241937]">
              <img
                src={offer.imageSrc}
                alt={offer.imageAlt ? t(offer.imageAlt) : t(offer.title)}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241937]/72 via-[#241937]/15 to-transparent"
              />
              <span
                className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#241937]/90 border border-[#E6C272]/60 px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold text-[#E6C272] shadow-sm ${
                  isHi ? 'font-hindi' : 'uppercase tracking-[0.06em]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="festival-offer-dot h-2 w-2 rounded-full bg-[#E6C272] shrink-0"
                />
                <span>{t(offer.badge)}</span>
              </span>
            </div>
          ) : (
            <div className="bg-[#241937] px-5 py-3.5 text-[#E6C272]">
              <span
                className={`inline-flex items-center gap-2 text-[11px] font-semibold ${
                  isHi ? 'font-hindi' : 'uppercase tracking-[0.07em]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="festival-offer-dot h-2 w-2 rounded-full bg-[#E6C272] shrink-0"
                />
                <span>{t(offer.badge)}</span>
              </span>
            </div>
          )}

          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <h3
                className={`text-lg sm:text-[19px] font-semibold text-[#231936] leading-[1.28] ${
                  isHi ? 'font-hindi' : 'font-editorial'
                }`}
              >
                {t(offer.title)}
              </h3>
              <p
                className={`text-xs sm:text-[13px] text-[#433A4B] leading-[1.6] ${
                  isHi ? 'font-hindi' : ''
                }`}
              >
                {t(offer.subtitle)}
              </p>
              {offer.dateNote && (
                <p
                  className={`inline-flex items-center gap-1.5 text-[11px] text-[#6E6178] leading-[1.45] pt-0.5 ${
                    isHi ? 'font-hindi' : ''
                  }`}
                >
                  <Calendar className="w-3 h-3 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                  <span>{t(offer.dateNote)}</span>
                </p>
              )}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-xs sm:text-sm font-semibold transition-colors shadow-[0_8px_18px_-10px_rgba(27,107,70,0.55)]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className={isHi ? 'font-hindi' : ''}>{t(offer.ctaText)}</span>
            </a>
          </div>
        </div>
      </aside>
    );
  } else {
    card = (
      <aside
        data-festival-offer={offer.id}
        data-festival-placement={placement}
        data-festival-variant="banner"
        aria-label={t(offer.badge)}
        className={`festival-offer-glow festival-offer-shimmer relative overflow-hidden rounded-2xl border border-[#C89535]/50 bg-gradient-to-br from-[#FFFDF9] via-[#FCF7ED] to-[#F6ECDA] ${className}`}
      >
        <div className="relative z-10">
          {hasImage ? (
            <div
              className={`grid grid-cols-1 ${
                compact ? 'md:grid-cols-[38%_1fr]' : 'md:grid-cols-[44%_1fr]'
              }`}
            >
              <div className="relative bg-[#241937] overflow-hidden min-h-[180px] sm:min-h-[210px] md:min-h-0">
                <img
                  src={offer.imageSrc}
                  alt={offer.imageAlt ? t(offer.imageAlt) : t(offer.title)}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full aspect-[16/9] md:aspect-auto object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241937]/45 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#241937]/20"
                />
              </div>

              <div
                className={`flex flex-col justify-center ${
                  compact ? 'p-5 sm:p-6 gap-3' : 'p-6 sm:p-7 lg:p-8 gap-3.5'
                }`}
              >
                <div className="space-y-2">
                  {liveBadge}

                  <h2
                    className={`w-fit max-w-full font-semibold title-royal-gradient leading-[1.28] pb-1 ${
                      compact
                        ? 'text-xl sm:text-[23px]'
                        : 'text-[22px] sm:text-[26px] lg:text-[28px]'
                    } ${isHi ? 'font-hindi' : 'font-editorial'}`}
                  >
                    {t(offer.title)}
                  </h2>

                  <p
                    className={`text-sm sm:text-[15px] text-[#433A4B] leading-[1.6] max-w-xl ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    {t(offer.subtitle)}
                  </p>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors shadow-[0_8px_20px_-10px_rgba(27,107,70,0.55)] shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className={isHi ? 'font-hindi' : ''}>{t(offer.ctaText)}</span>
                  </a>

                  {offer.dateNote && (
                    <p
                      className={`inline-flex items-center gap-1.5 text-xs text-[#6E6178] leading-[1.45] ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                      <span>{t(offer.dateNote)}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div
              className={`relative border-l-4 border-l-[#241937] ${
                compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7 lg:p-8'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  {liveBadge}

                  <h2
                    className={`w-fit max-w-full font-semibold title-royal-gradient leading-[1.28] pb-1 ${
                      compact
                        ? 'text-xl sm:text-[22px]'
                        : 'text-[22px] sm:text-[26px]'
                    } ${isHi ? 'font-hindi' : 'font-editorial'}`}
                  >
                    {t(offer.title)}
                  </h2>

                  <p
                    className={`text-sm sm:text-[15px] text-[#433A4B] leading-[1.6] ${
                      isHi ? 'font-hindi' : ''
                    }`}
                  >
                    {t(offer.subtitle)}
                  </p>

                  {offer.dateNote && (
                    <p
                      className={`inline-flex items-center gap-1.5 text-xs text-[#6E6178] ${
                        isHi ? 'font-hindi' : ''
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#9A6E1C] shrink-0" aria-hidden="true" />
                      <span>{t(offer.dateNote)}</span>
                    </p>
                  )}
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1B6B46] text-[#FCF7ED] hover:bg-[#155739] text-sm font-semibold transition-colors shadow-[0_8px_20px_-10px_rgba(27,107,70,0.55)] shrink-0 self-start lg:self-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className={isHi ? 'font-hindi' : ''}>{t(offer.ctaText)}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </aside>
    );
  }

  if (withContainer) {
    return (
      <section className={sectionClassName}>
        <Container>{card}</Container>
      </section>
    );
  }

  return card;
}
