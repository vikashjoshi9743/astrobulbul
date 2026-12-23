import { useId } from 'react';

interface BrandMarkProps {
  compact?: boolean;
  /** Render emblem only without wordmark */
  iconOnly?: boolean;
}

/**
 * Custom feminine Vedic astrology emblem:
 * Blooming lotus petals cradling a crescent moon (Chandra — intuition & emotion)
 * beneath a soft Venus star (Shukra — love & harmony) inside a royal plum-gold medallion.
 */
export function DivineLotusLogoSvg({ className = 'w-9 h-9' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const ringId = `du-gold-ring-${uid}`;
  const petalId = `du-petal-fill-${uid}`;

  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={ringId} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C272" />
          <stop offset="50%" stopColor="#C89535" />
          <stop offset="100%" stopColor="#9A6E1C" />
        </linearGradient>
        <linearGradient id={petalId} x1="32" y1="26" x2="32" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3DC9F" />
          <stop offset="100%" stopColor="#C89535" />
        </linearGradient>
      </defs>

      {/* Deep Plum Medallion */}
      <circle cx="32" cy="32" r="29" fill="#241937" />
      {/* Outer Antique Gold Halo */}
      <circle cx="32" cy="32" r="28.5" stroke={`url(#${ringId})`} strokeWidth="2" />
      {/* Inner Delicate Hairline */}
      <circle
        cx="32"
        cy="32"
        r="24.2"
        stroke="#E6C272"
        strokeOpacity="0.38"
        strokeWidth="0.9"
      />

      {/* Graceful Crescent Moon (Chandra — feminine intuition) */}
      <path
        d="M36.8 14.4C29.8 14.1 24.1 19.6 24.1 26.5C24.1 33.4 29.8 39 36.8 38.6C39.6 38.4 42.1 37.3 44.1 35.6C41.8 38.9 37.8 41.1 33.4 41.1C25.9 41.1 19.9 35 19.9 27.5C19.9 20 25.9 13.9 33.4 13.9C34.6 13.9 35.7 14.1 36.8 14.4Z"
        fill={`url(#${ringId})`}
      />

      {/* Four-Point Venus Star (Shukra — love & clarity) */}
      <path
        d="M40.5 17.2L41.7 20.8L45.3 22L41.7 23.2L40.5 26.8L39.3 23.2L35.7 22L39.3 20.8L40.5 17.2Z"
        fill="#FCF7ED"
      />

      {/* Delicate Side Lotus Petals */}
      <path
        d="M32 49.5C26 49.2 19.6 46 16.2 41.2C21.5 40.4 26.8 42.8 30.2 46.8L32 49.5Z"
        fill="#C89535"
        fillOpacity="0.72"
      />
      <path
        d="M32 49.5C38 49.2 44.4 46 47.8 41.2C42.5 40.4 37.2 42.8 33.8 46.8L32 49.5Z"
        fill="#C89535"
        fillOpacity="0.72"
      />

      {/* Inner Lotus Petals */}
      <path
        d="M32 49.5C27.2 47.6 22.9 43.2 21.8 37.8C26.7 38.6 30.2 42.1 32 47.1V49.5Z"
        fill="#E6C272"
        fillOpacity="0.9"
      />
      <path
        d="M32 49.5C36.8 47.6 41.1 43.2 42.2 37.8C37.3 38.6 33.8 42.1 32 47.1V49.5Z"
        fill="#E6C272"
        fillOpacity="0.9"
      />

      {/* Center Blooming Lotus Petal */}
      <path
        d="M32 34.8C35.2 38.5 36.2 43.9 32 49.5C27.8 43.9 28.8 38.5 32 34.8Z"
        fill={`url(#${petalId})`}
      />

      {/* Subtle Bindu Accent */}
      <circle cx="32" cy="43.2" r="1.6" fill="#241937" />
      <circle cx="32" cy="52.6" r="1.4" fill="#E6C272" fillOpacity="0.85" />
    </svg>
  );
}

export function BrandMark({ compact = false, iconOnly = false }: BrandMarkProps) {
  const logoImg = (cls: string) => (
    <img
      src="/images/astro-bulbul-logo.webp"
      alt="Astro Bulbul Joshi Logo"
      width={256}
      height={256}
      decoding="async"
      className={`${cls} rounded-full object-contain`}
    />
  );

  if (iconOnly) {
    return logoImg('w-10 h-10 shrink-0');
  }

  return (
    <span className="inline-flex items-center gap-2 max-[339px]:gap-1.5 sm:gap-3 whitespace-nowrap max-[339px]:whitespace-normal max-[339px]:min-w-0 shrink-0 max-[339px]:shrink">
      {logoImg(
        compact
          ? 'w-8 h-8 max-[339px]:w-7 max-[339px]:h-7 sm:w-9 sm:h-9 shrink-0'
          : 'w-12 h-12 sm:w-14 sm:h-14 shrink-0'
      )}
      {compact ? (
        <span className="font-editorial text-[11px] max-[339px]:text-[10px] max-[339px]:leading-[1.15] sm:text-[13px] font-bold tracking-[0.04em] max-[339px]:tracking-[0.01em] sm:tracking-[0.09em] text-[#231936] whitespace-nowrap max-[339px]:whitespace-normal">
          ASTRO BULBUL JOSHI
        </span>
      ) : (
        <span className="flex flex-col leading-none">
          <span className="font-editorial font-bold tracking-[0.09em] text-[#231936] text-[15px] sm:text-[18px] whitespace-nowrap">
            ASTRO BULBUL JOSHI
          </span>
          <span className="mt-1.5 text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9A6E1C] whitespace-nowrap">
            Vedic Astrology &amp; Relationship Guidance
          </span>
        </span>
      )}
    </span>
  );
}
