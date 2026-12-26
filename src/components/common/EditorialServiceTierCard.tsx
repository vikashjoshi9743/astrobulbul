import { useState, type ReactNode } from 'react';
import { Lock, Sparkles, UserCheck, type LucideIcon } from 'lucide-react';

export interface EditorialServiceBulletItem {
  label: string;
  meta?: string;
}

interface EditorialServiceTierCardProps {
  title: string;
  icon?: LucideIcon;
  imageSrc: string;
  imageAlt: string;
  highlightLabel: string;
  description?: string;
  idealFor?: string;
  countBadge?: string;
  privacyLabel?: string;
  listLabel?: string;
  bullets: readonly string[];
  bulletItems?: readonly EditorialServiceBulletItem[];
  featured?: boolean;
  wide?: boolean;
  isHindi?: boolean;
  footerNote?: string;
  actions: ReactNode;
  className?: string;
}

/**
 * Shared rounded editorial category/service card:
 * - Warm cream surface (#FBF6F0) with sand border and subtle elevation
 * - Featured cards feature the muted sage-olive header band (#7C8460)
 * - Optional rich data props (countBadge, description, listLabel, bulletItems with chart focus,
 *   idealFor, and wide horizontal desktop layout) stay fully backward-compatible.
 */
export function EditorialServiceTierCard({
  title,
  icon: ServiceIcon,
  imageSrc,
  imageAlt,
  highlightLabel,
  description,
  idealFor,
  countBadge,
  privacyLabel,
  listLabel,
  bullets,
  bulletItems,
  featured = false,
  wide = false,
  isHindi = false,
  footerNote,
  actions,
  className = '',
}: EditorialServiceTierCardProps) {
  const [imgError, setImgError] = useState(false);
  const BadgeIcon = ServiceIcon ?? Sparkles;

  const normalizedBullets: readonly EditorialServiceBulletItem[] =
    bulletItems ?? bullets.map((label) => ({ label }));

  const hasRichContent = Boolean(description || idealFor || listLabel || bulletItems);

  const imageFrame = (
    <div
      className={`relative w-full overflow-hidden rounded-[14px] bg-[#EDE1D7] border border-white/70 shadow-[0_8px_20px_-12px_rgba(45,30,22,0.28)] ${
        wide ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[250px]' : 'aspect-[16/10]'
      }`}
    >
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

      {privacyLabel && (
        <span
          className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#241937]/85 backdrop-blur-sm px-2.5 py-1 text-[10.5px] font-semibold text-[#FCF7ED] shadow-sm ${
            isHindi ? 'font-hindi' : ''
          }`}
        >
          <Lock className="w-2.5 h-2.5 text-[#E6C272] shrink-0" aria-hidden="true" />
          <span>{privacyLabel}</span>
        </span>
      )}

      {countBadge && (
        <span
          className={`absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm ${
            featured
              ? 'bg-[#241937] text-[#FCF7ED]'
              : 'bg-[#FFFDF9]/95 text-[#241937] border border-[#8F7448]'
          } ${isHindi ? 'font-hindi' : ''}`}
        >
          <BadgeIcon
            className={`w-3 h-3 shrink-0 ${featured ? 'text-[#E6C272]' : 'text-[#4B2E8A]'}`}
            aria-hidden="true"
          />
          <span>{countBadge}</span>
        </span>
      )}
    </div>
  );

  const listPanel = (
    <div
      className={
        hasRichContent
          ? `w-full rounded-2xl border p-3.5 sm:p-4 ${
              featured
                ? 'bg-[#FFFDF9]/95 border-[#4B2E8A]/20'
                : 'bg-[#FFFDF9]/90 border-[#C89535]/28'
            }`
          : 'mt-3.5 w-full max-w-[296px]'
      }
    >
      {listLabel && (
        <p
          className={`mb-2.5 text-[10.5px] font-semibold ${
            featured ? 'text-[#4B2E8A]' : 'text-[#7B5613]'
          } ${isHindi ? 'font-hindi' : 'uppercase tracking-[0.1em]'}`}
        >
          {listLabel}
        </p>
      )}

      <ul
        className={`text-[13px] text-[#433A4B] leading-[1.45] ${
          wide ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5' : 'space-y-2'
        } ${isHindi ? 'font-hindi' : ''}`}
      >
        {normalizedBullets.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5 min-w-0">
            <span
              aria-hidden="true"
              className={`mt-[7px] w-1.5 h-1.5 rounded-full shrink-0 ${
                featured ? 'bg-[#4B2E8A]' : 'bg-[#C89535]'
              }`}
            />
            <div className="min-w-0">
              <span className="font-medium text-[#2E2236]">{item.label}</span>
              {item.meta && (
                <span className="block text-[11px] font-normal text-[#7B6559] mt-0.5 leading-snug">
                  {item.meta}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>

      {footerNote && (
        <p
          className={`mt-3 pt-2.5 border-t border-[#C89535]/25 text-xs font-semibold ${
            featured ? 'text-[#4B2E8A]' : 'text-[#7B5613]'
          } ${wide ? 'text-left' : 'text-center'} ${isHindi ? 'font-hindi' : ''}`}
        >
          {footerNote}
        </p>
      )}
    </div>
  );

  if (wide) {
    return (
      <article
        className={`group relative rounded-[26px] border overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(36,25,55,0.28)] ${
          featured
            ? 'bg-[#FFFDF9] border-[#4B2E8A]/35 shadow-[0_18px_38px_-24px_rgba(36,25,55,0.26)]'
            : 'bg-[#FFFDF9] border-[#C89535]/30 shadow-[0_12px_28px_-22px_rgba(36,25,55,0.18)]'
        } ${className}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div
            className={`lg:col-span-5 p-4 sm:p-5 flex flex-col ${
              featured ? 'bg-[#241937]' : 'bg-[#F5ECDA]'
            }`}
          >
            <h3
              className={`mb-3 flex items-center justify-center lg:justify-start gap-2 leading-[1.2] ${
                featured ? 'text-[#FCF7ED]' : 'text-[#4E3629]'
              } ${
                isHindi
                  ? 'font-hindi text-[19px] sm:text-[21px] font-semibold'
                  : 'font-editorial uppercase tracking-[0.04em] text-[18px] sm:text-[20px] font-semibold'
              }`}
            >
              {ServiceIcon && (
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                    featured
                      ? 'bg-[#FCF7ED]/18 border-[#FCF7ED]/35 text-[#FCF7ED]'
                      : 'bg-[#F4EEF9] border-[#4B2E8A]/20 text-[#4B2E8A]'
                  }`}
                >
                  <ServiceIcon className="w-4 h-4" />
                </span>
              )}
              <span>{title}</span>
            </h3>
            <div className="flex-1">{imageFrame}</div>
          </div>

          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
            <div className="space-y-3.5">
              <div>
                <p
                  className={`text-[#241937] leading-snug ${
                    isHindi
                      ? 'font-hindi text-[18px] sm:text-[20px] font-semibold'
                      : 'font-editorial text-[20px] sm:text-[22px] font-semibold tracking-[-0.01em]'
                  }`}
                >
                  {highlightLabel}
                </p>
                {description && (
                  <p
                    className={`mt-1.5 text-[13.5px] text-[#5B473C] leading-[1.6] ${
                      isHindi ? 'font-hindi' : ''
                    }`}
                  >
                    {description}
                  </p>
                )}
              </div>

              {listPanel}

              {idealFor && (
                <p
                  className={`inline-flex items-start gap-2 text-[12px] text-[#5B473C] leading-snug ${
                    isHindi ? 'font-hindi' : ''
                  }`}
                >
                  <UserCheck
                    className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                      featured ? 'text-[#4B2E8A]' : 'text-[#7B5613]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#2E2236]">
                      {isHindi ? 'उपयुक्त: ' : 'Ideal for: '}
                    </strong>
                    {idealFor}
                  </span>
                </p>
              )}
            </div>

            <div className="max-w-md pt-1">{actions}</div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group relative rounded-[26px] border overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(36,25,55,0.28)] ${
        featured
          ? 'bg-[#FFFDF9] border-[#4B2E8A]/35 border-t-[3px] border-b-[3px] border-t-[#4B2E8A] border-b-[#4B2E8A] shadow-[0_18px_38px_-24px_rgba(36,25,55,0.26)]'
          : 'bg-[#FFFDF9] border-[#C89535]/30 hover:border-[#4B2E8A]/35 hover:border-t-[3px] hover:border-b-[3px] hover:border-t-[#4B2E8A] hover:border-b-[#4B2E8A] shadow-[0_12px_28px_-22px_rgba(36,25,55,0.18)]'
      } ${className}`}
    >
      <div className="flex flex-col flex-1">
        {/* Top Header Band + Overlapping Rounded Inner Photo */}
        <div className="relative">
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-[118px] sm:h-[126px] transition-colors duration-200 ${
              featured
                ? 'bg-gradient-to-br from-[#241937] via-[#31214F] to-[#4B2E8A]'
                : 'bg-transparent group-hover:bg-gradient-to-br group-hover:from-[#241937] group-hover:via-[#31214F] group-hover:to-[#4B2E8A]'
            }`}
          />

          <div className="relative z-10 px-4 pt-4 pb-1 sm:px-5 sm:pt-5">
            <h3
              className={`text-center leading-[1.18] min-h-[42px] flex items-center justify-center gap-2 transition-colors duration-200 ${
                featured ? 'text-[#FCF7ED]' : 'text-[#4E3629] group-hover:text-[#FCF7ED]'
              } ${
                isHindi
                  ? 'font-hindi text-[18px] sm:text-[19px] font-semibold'
                  : 'font-editorial uppercase tracking-[0.04em] text-[17px] sm:text-[18px] font-semibold'
              }`}
            >
              {ServiceIcon && (
                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                    featured
                      ? 'bg-[#FCF7ED]/18 border-[#FCF7ED]/35 text-[#FCF7ED]'
                      : 'bg-[#F4EEF9] border-[#4B2E8A]/20 text-[#4B2E8A] group-hover:bg-[#FCF7ED]/18 group-hover:border-[#FCF7ED]/35 group-hover:text-[#FCF7ED]'
                  }`}
                >
                  <ServiceIcon className="w-3.5 h-3.5" />
                </span>
              )}
              <span>{title}</span>
            </h3>

            <div className="mt-3">{imageFrame}</div>
          </div>
        </div>

        {/* Rich Editorial Body */}
        <div
          className={`px-5 pt-4 pb-3 sm:px-6 flex-1 flex flex-col gap-3.5 ${
            hasRichContent ? 'items-stretch' : 'items-center'
          }`}
        >
          <div className={hasRichContent ? 'text-left' : 'text-center'}>
            <p
              className={`text-[#241937] leading-snug ${
                isHindi
                  ? hasRichContent
                    ? 'font-hindi text-[16px] sm:text-[17px] font-semibold'
                    : 'font-hindi text-[19px] sm:text-[21px] font-semibold'
                  : hasRichContent
                    ? 'font-editorial text-[17.5px] sm:text-[18.5px] font-semibold tracking-[-0.01em]'
                    : 'font-editorial text-[21px] sm:text-[23px] font-semibold tracking-[-0.01em]'
              }`}
            >
              {highlightLabel}
            </p>

            {description && (
              <p
                className={`mt-1.5 text-[12.5px] sm:text-[13px] text-[#5B473C] leading-[1.56] ${
                  isHindi ? 'font-hindi' : ''
                }`}
              >
                {description}
              </p>
            )}
          </div>

          {listPanel}

          {idealFor && (
            <p
              className={`mt-auto inline-flex items-start gap-2 text-[11.5px] text-[#5B473C] leading-snug pt-0.5 ${
                isHindi ? 'font-hindi' : ''
              }`}
            >
              <UserCheck
                className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                  featured ? 'text-[#4B2E8A]' : 'text-[#7B5613]'
                }`}
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[#2E2236]">
                  {isHindi ? 'उपयुक्त: ' : 'Ideal for: '}
                </strong>
                {idealFor}
              </span>
            </p>
          )}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="px-5 pb-5 pt-2 sm:px-6 sm:pb-6">{actions}</div>
    </article>
  );
}
