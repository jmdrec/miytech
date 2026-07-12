'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface CounterProps {
  /** The full display value, e.g. "50+", "100%", "1+", "15+" */
  value: string;
  duration?: number;
  className?: string;
}

/**
 * Animated counter that parses a leading number out of a display string
 * (e.g. "50+", "100%") and counts up to it, preserving any prefix/suffix.
 */
export default function Counter({
  value,
  duration = 1800,
  className = '',
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState('0');

  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match ? match[1] : '';
  const target = match ? parseFloat(match[2]) : 0;
  const suffix = match ? match[3] : value;
  const isFloat = match ? match[2].includes('.') : false;

  useEffect(() => {
    if (!inView || !match) {
      if (!match) setDisplay(value);
      return;
    }

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(isFloat ? current.toFixed(1) : Math.round(current).toString());
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(isFloat ? target.toFixed(1) : Math.round(target).toString());
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration, isFloat, match, value]);

  return (
    <span ref={ref} className={className}>
      {match ? (
        <>
          {prefix}
          {display}
          {suffix}
        </>
      ) : (
        value
      )}
    </span>
  );
}
