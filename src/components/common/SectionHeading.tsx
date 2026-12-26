import { useLanguage } from '@/src/contexts/LanguageContext';

interface SectionHeadingProps {
  kicker?: string;
  sanskritLabel?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  kicker,
  sanskritLabel,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const { language } = useLanguage();
  const showSanskrit = Boolean(sanskritLabel && language === 'hi');
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}>
      {(showSanskrit || kicker) && (
        <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs sm:text-[13px] tracking-[0.08em] text-[#9A6E1C]">
          <span aria-hidden="true" className="h-px w-6 bg-[#C89535]/70" />
          {showSanskrit && (
            <span className="font-sanskrit text-sm text-[#B85A14] font-medium">{sanskritLabel}</span>
          )}
          {showSanskrit && kicker && (
            <span aria-hidden="true" className="text-[#9A6E1C]/60">
              ·
            </span>
          )}
          {kicker && <span className="font-semibold uppercase tracking-[0.12em] text-[#9A6E1C]">{kicker}</span>}
        </div>
      )}

      <h2 className="w-fit max-w-full font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.015em] title-royal-gradient leading-[1.24] pb-1">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3.5 text-sm sm:text-base text-[#433A4B] leading-[1.7] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
