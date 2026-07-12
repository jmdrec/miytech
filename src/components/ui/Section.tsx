import { ReactNode } from 'react';

type SurfaceVariant = 'base' | 'elevated' | 'tint';

interface SectionProps {
  id?: string;
  surface?: SurfaceVariant;
  className?: string;
  containerClassName?: string;
  /** Render children without the inner container (for full-bleed content) */
  bleed?: boolean;
  children: ReactNode;
}

const surfaceClass: Record<SurfaceVariant, string> = {
  base: 'surface-base',
  elevated: 'surface-elevated',
  tint: 'surface-tint',
};

export default function Section({
  id,
  surface = 'base',
  className = '',
  containerClassName = '',
  bleed = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`section-y relative overflow-hidden ${surfaceClass[surface]} ${className}`}
    >
      {bleed ? (
        children
      ) : (
        <div className={`container-px relative z-10 ${containerClassName}`}>
          {children}
        </div>
      )}
    </section>
  );
}
