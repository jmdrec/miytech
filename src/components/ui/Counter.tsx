'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { useInView } from 'framer-motion';

interface CounterProps {
  /** The full display value, e.g. "50+", "100%", "1+", "15+" */
  value: string;
  duration?: number;
  className?: string;
}

export default function Counter({ value, duration = 1600, className = '' }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const hasAnimated = useRef(false);

  // Parse value once — stable reference prevents effect re-firing
  const parsed = useMemo(() => {
    const m = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return null;
    return {
      prefix: m[1],
      target: parseFloat(m[2]),
      suffix: m[3],
      isFloat: m[2].includes('.'),
    };
  }, [value]);

  // Initialise display to the final value (shows instantly on SSR / before animation)
  const [display, setDisplay] = useState(() => parsed?.target.toString() ?? value);

  useEffect(() => {
    if (!inView || !parsed || hasAnimated.current) return;
    hasAnimated.current = true;

    const { target, isFloat } = parsed;
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(isFloat ? current.toFixed(1) : Math.round(current).toString());
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(isFloat ? target.toFixed(1) : String(Math.round(target)));
      }
    };

    // Start from zero only when animating
    setDisplay('0');
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, parsed, duration]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      {parsed ? (
        <>
          {parsed.prefix}
          {display}
          {parsed.suffix}
        </>
      ) : (
        value
      )}
    </span>
  );
}
