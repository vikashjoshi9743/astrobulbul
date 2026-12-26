import { useState, type ReactNode } from 'react';
import { Breadcrumbs, type BreadcrumbItem } from '@/src/components/common/Breadcrumbs';
import { Container } from '@/src/components/common/Container';

interface EditorialBannerProps {
  kicker: string;
  sanskrit?: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption?: string;
  imageAspect?: 'video' | 'fourThree';
  actions?: ReactNode;
  isHindi?: boolean;
  breadcrumbs?: BreadcrumbItem[];
}

/**
 * Compact, warm-cream editorial split Hero Banner aligned with Home Page.
 * Keeps vertical height balanced so page content sits comfortably above the fold.
 */
export function EditorialBanner({
  kicker,
  sanskrit,
  title,
  description,
  imageSrc,
  imageAlt,
  imageCaption,
  imageAspect = 'video',
  actions,
  isHindi = false,
  breadcrumbs,
}: EditorialBannerProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#FCF7ED] border-b border-[#C89535]/30 py-7 sm:py-9 lg:py-11">
      {/* Subtle warm radial glow matching top home banner ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 80% at 85% 40%, rgba(232, 201, 136, 0.24) 0%, rgba(252, 247, 237, 0) 70%)',
        }}
      />

      <Container className="relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs items={breadcrumbs} className="mb-4" />
        )}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
          {/* Left Column: Golden Kicker, Deep Plum Serif Heading, Description & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex items-center gap-3 w-full">
              <span aria-hidden="true" className="h-px w-8 bg-[#C89535]/75 shrink-0" />
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] text-[#9A6E1C] leading-snug">
                {kicker}
              </p>
              <span aria-hidden="true" className="h-px flex-1 max-w-[36px] bg-[#C89535]/75 shrink-0" />
            </div>

            {sanskrit && isHindi && (
              <p className="mt-2 font-sanskrit text-sm text-[#B85A14] font-medium">
                {sanskrit}
              </p>
            )}

            <h1
              className={`mt-2 w-fit max-w-full font-editorial font-semibold title-royal-gradient tracking-[-0.02em] pb-1 ${
                isHindi
                  ? 'text-[clamp(1.75rem,3.1vw,2.65rem)] leading-[1.28] pt-0.5'
                  : 'text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1.15]'
              }`}
            >
              {title}
            </h1>

            <p
              className={`mt-3 text-[14px] sm:text-[16px] text-[#433A4B] max-w-xl leading-[1.64] ${
                isHindi ? 'font-hindi' : ''
              }`}
            >
              {description}
            </p>

            {actions && (
              <div className="mt-5 flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {actions}
              </div>
            )}
          </div>

          {/* Right Column: Compact Framed Photo Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-[#C89535]/40 bg-[#FFFDF9] p-2 shadow-[0_16px_40px_-22px_rgba(36,25,55,0.24)]">
              <div
                className={`relative w-full overflow-hidden rounded-xl bg-[#F5ECDA] max-h-[290px] sm:max-h-[320px] ${
                  imageAspect === 'fourThree' ? 'aspect-[4/3]' : 'aspect-video'
                }`}
              >
                {!imgError ? (
                  <img
                    src={imageSrc}
                    alt={imageAlt}
                    width={1200}
                    height={670}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#F5ECDA] p-6 text-center text-sm font-medium text-[#231936]">
                    {imageAlt}
                  </div>
                )}

                {imageCaption && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#231936]/78 via-[#231936]/28 to-transparent"
                    />
                    <p className="absolute bottom-2.5 left-3.5 right-3.5 text-xs font-medium text-[#FCF7ED]">
                      {imageCaption}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
