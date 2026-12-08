import type { CSSProperties, ReactNode } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * CSS-only reveal animation. Unlike the previous framer-motion version, the
 * server-rendered HTML is painted immediately, so content never waits for
 * hydration (better LCP) and remains visible without JavaScript.
 */
export const AnimatedSection = ({ children, className = '', delay = 0 }: AnimatedSectionProps) => {
  return (
    <div
      className={`animate-fade-up ${className}`}
      style={{ animationDelay: `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
};
