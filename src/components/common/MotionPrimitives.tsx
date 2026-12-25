import type { ReactNode } from 'react';
import { m } from 'framer-motion';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';

const EASE_CALM = [0.22, 1, 0.36, 1] as const;

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/** Smoothly reveals a section or heading when it enters the viewport. */
export function MotionReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 18,
}: MotionRevealProps) {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: EASE_CALM }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

/** Coordinates a gentle staggered entrance for child cards. */
export function StaggerGrid({ children, className = '' }: StaggerGridProps) {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_CALM },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

