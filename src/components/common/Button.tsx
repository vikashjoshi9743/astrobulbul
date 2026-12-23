import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

type LinkButtonProps = BaseProps & {
  to: string;
  onClick?: () => void;
  ariaLabel?: string;
};

type CosmicButtonProps = ActionButtonProps | LinkButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#241937] text-[#FCF7ED] border border-[#241937] hover:bg-[#352650] shadow-[0_10px_24px_-12px_rgba(36,25,55,0.45)]',
  secondary:
    'bg-[#FCF7ED] text-[#241937] border border-[#C89535] hover:bg-[#F5EAD5]',
  ghost:
    'bg-transparent text-[#433A4B] border border-transparent hover:border-[#C89535]/40 hover:text-[#241937]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 sm:px-7 py-3 text-sm sm:text-[15px]',
};

export function Button(props: CosmicButtonProps) {
  const { variant = 'primary', size = 'lg', children, className = '' } = props;
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] text-center max-w-full whitespace-normal sm:whitespace-nowrap sm:shrink-0 gold-glow-hover cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#9A6E1C] focus-visible:outline-offset-2';

  const composed = `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in props && typeof props.to === 'string') {
    return (
      <Link
        to={props.to}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={composed}
      >
        {children}
      </Link>
    );
  }

  const { to: _to, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
  return (
    <button type={rest.type ?? 'button'} className={composed} {...rest}>
      {children}
    </button>
  );
}
