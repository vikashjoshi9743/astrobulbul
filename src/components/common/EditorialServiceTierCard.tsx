import { useState, type ReactNode } from 'react';

interface EditorialServiceTierCardProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
  highlightLabel: string;
  bullets: readonly string[];
  featured?: boolean;
  isHindi?: boolean;
  footerNote?: string;
  actions: ReactNode;
  className?: string;
}

/**
 * Shared tall rounded editorial card matching the reference 3-column showcase:
 * - Soft warm cream card body (#FBF6F0) with 28px radius & subtle sand border
 * - Highlighted middle cards carry the signature muted sage-olive header band (#7C8460)
 *   overlapping smoothly behind the top rounded photo
 * - Bold centered espresso serif heading, rounded inner photo, zero-fee callout,
 *   3–4 clean bullet details, and crisp bottom actions
 */
export function EditorialServiceTierCard({
  title,
  imageSrc,
  imageAlt,
  highlightLabel,
  bullets,
  featured = false,
  isHindi = false,
  footerNote,
  actions,
  className = '',
}: EditorialServiceTierCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`group relative rounded-[26px] border overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(78,54,41,0.28)] ${
        featured
          ? 'bg-[#FBF6F0] border-[#7C8460]/50 shadow-[0_18px_38px_-24px_rgba(78,54,41,0.24)]'
          : 'bg-[#FBF6F0] border-[#DEC9B9] shadow-[0_12px_28px_-22px_rgba(78,54,41,0.18)]'
      } ${className}`}
    >
      <div className="flex flex-col flex-1">
        {/* Top Header Band + Overlapping Rounded Inner Photo */}
        <div className="relative">
          {/* Colored Olive-Sage Backdrop Strip for Featured Cards */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-[118px] sm:h-[126px] ${
              featured ? 'bg-[#7C8460]' : 'bg-transparent'
            }`}
          />

          <div className="relative z-10 px-4 pt-4 pb-1 sm:px-5 sm:pt-5">
            <h3
              className={`text-center leading-[1.18] min-h-[40px] flex items-center justify-center ${
                featured ? 'text-[#FCF7ED]' : 'text-[#4E3629]'
              } ${
                isHindi
                  ? 'font-hindi text-[18px] sm:text-[19px] font-semibold'
                  : 'font-editorial uppercase tracking-[0.04em] text-[17px] sm:text-[18.5px] font-semibold'
              }`}
            >
              {title}
            </h3>

            {/* Inner Rounded Photo overlapping cleanly across the band */}
            <div className="mt-3 relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#EDE1D7] border border-white/60 shadow-[0_8px_20px_-12px_rgba(45,30,22,0.28)]">
              {!imgError ? (
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs font-medium text-[#4E3629]">
                  {title}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Centered Bold Callout (Zero Fees) + Crisp Bullet Points */}
        <div className="px-6 pt-5 pb-4 flex-1 flex flex-col items-center">
          <p
            className={`text-center text-[#4E3629] leading-snug ${
              isHindi
                ? 'font-hindi text-[19px] sm:text-[21px] font-semibold'
                : 'font-editorial text-[21px] sm:text-[23px] font-semibold tracking-[-0.01em]'
            }`}
          >
            {highlightLabel}
          </p>

          <ul
            className={`mt-3.5 w-full max-w-[296px] space-y-1.5 text-[13px] text-[#5B473C] leading-[1.5] ${
              isHindi ? 'font-hindi' : ''
            }`}
          >
            {bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`mt-[7px] w-1.5 h-1.5 rounded-full shrink-0 ${
                    featured ? 'bg-[#7C8460]' : 'bg-[#6F5343]'
                  }`}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {footerNote && (
            <p
              className={`mt-2.5 text-center text-xs font-medium text-[#7C8460] ${
                isHindi ? 'font-hindi' : ''
              }`}
            >
              {footerNote}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="px-5 pb-6 pt-2 sm:px-6">{actions}</div>
    </article>
  );
}
