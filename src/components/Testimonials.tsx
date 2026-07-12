'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, Linkedin } from 'lucide-react';
import { testimonials } from '@/lib/data/testimonials';
import SectionHeading from '@/components/ui/SectionHeading';

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 120 : -120, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -120 : 120, opacity: 0 }),
  };

  const t = testimonials[current];

  return (
    <section className="surface-base section-y relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.04] blur-3xl" />

      <div className="container-px relative z-10">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              What Our <span className="gradient-text">Students Say</span>
            </>
          }
          description="Real stories from real students who transformed their careers with miytech."
          className="mb-16"
        />

        <div className="mx-auto max-w-4xl">
          <div className="relative min-h-[320px]">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <div className="card-premium p-10 text-center md:p-14">
                  <Quote className="mx-auto mb-8 h-11 w-11 text-primary/30" />

                  <p className="mx-auto mb-8 max-w-3xl text-xl leading-relaxed text-slate-200 md:text-2xl">
                    &ldquo;{t.content}&rdquo;
                  </p>

                  <div className="mb-6 flex justify-center gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-primary text-lg font-bold text-white">
                      {initials(t.name)}
                    </div>
                    <div className="text-lg font-semibold text-foreground">{t.name}</div>
                    <div className="text-sm text-muted">{t.role}</div>
                    <div className="mt-1 text-sm text-primary">Joined: {t.joinedCompany}</div>
                    <a
                      href={t.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs text-blue-400 transition-colors hover:text-blue-300"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn Profile
                    </a>
                    <div className="mt-1 text-xs text-muted">{t.course} Graduate</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] text-muted transition-all hover:border-primary/50 hover:text-foreground"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > current ? 1 : -1);
                    setCurrent(index);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === current ? 'w-8 bg-primary' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] text-muted transition-all hover:border-primary/50 hover:text-foreground"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
