'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    title: 'Master the Future of Technology in Nandyal',
    subtitle:
      'From Agentic AI & Gen AI to Full Stack Development, DevOps, and System Design — get industry-ready with hands-on, mentor-led training.',
    cta: 'Explore Programs',
    ctaSecondary: 'Book Free Demo',
    ctaHref: '/courses',
    ctaSecondaryHref: '/contact',
    highlight: 'AI-First Curriculum',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1600&q=75',
  },
  {
    id: 2,
    title: "Build Engineering Skills that AI Can't Replace",
    subtitle:
      'Learn real fundamentals while mastering how to leverage AI to code better, faster, and smarter. 100% job-ready training.',
    cta: 'Explore Programs',
    ctaSecondary: 'Talk to a Mentor',
    ctaHref: '/courses',
    ctaSecondaryHref: '/contact',
    highlight: '100% Placement Assistance',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&q=75',
  },
  {
    id: 3,
    title: 'Learn Practice and Apply',
    subtitle:
      "Join Nandyal\u2019s modern software institute and upgrade your skills with expert trainers, hands-on projects, and dedicated placement support.",
    cta: 'View All Programs',
    ctaSecondary: 'Contact Us',
    ctaHref: '/courses',
    ctaSecondaryHref: '/contact',
    highlight: '50+ Students Placed',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&q=75',
  },
  {
    id: 4,
    title: 'Break the "No Experience — No Job" Cycle',
    subtitle:
      'Class-to-Career internships at miytech — real projects, mentorship, and a clear path into tech. Any degree eligible.',
    cta: 'Explore Internships',
    ctaSecondary: 'Contact Us',
    ctaHref: '/internships',
    ctaSecondaryHref: '/contact',
    highlight: 'Internship Program',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=75',
  },
  {
    id: 5,
    title: 'World-Class Tech Training, Right Here in Nandyal',
    subtitle:
      'Full Stack, Data Science, Agentic AI & DevOps — the same quality metros offer, with real projects and mentor-led batches in your hometown.',
    cta: 'View All Programs',
    ctaSecondary: 'Book Free Demo',
    ctaHref: '/courses',
    ctaSecondaryHref: '/contact',
    highlight: 'The Nandyal Advantage',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&q=75',
  },
];

const trustStats = [
  { value: '50+', label: 'Placed' },
  { value: '11+', label: 'Programs' },
  { value: '15+', label: 'Partners' },
  { value: '4.9', label: 'Rating', star: true },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = slides[currentSlide];

  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-[var(--surface-0)]">
      {/* Background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--surface-0)] via-[var(--surface-0)]/80 to-[var(--surface-0)]/30" />
      <div className="absolute inset-0 bg-[var(--surface-0)]/50" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-primary/15 blur-[120px]" />

      <div className="container-px relative z-10 py-20">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Badge */}
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {slide.highlight}
              </span>

              <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {slide.title}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base max-w-xl">
                {slide.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={slide.ctaHref}
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-primary/25 transition-all hover:opacity-90 hover:-translate-y-0.5"
                >
                  {slide.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href={slide.ctaSecondaryHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--wash)] px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-[var(--surface-3)] hover:-translate-y-0.5"
                >
                  <Play className="h-3.5 w-3.5" />
                  {slide.ctaSecondary}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-[var(--line)] pt-6"
          >
            {trustStats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-1.5">
                {stat.star && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                <span className="text-lg font-extrabold text-foreground">{stat.value}</span>
                <span className="text-xs text-muted">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Slider controls */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="container-px flex items-center justify-between">
          <div className="flex gap-1.5">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'w-6 bg-primary' : 'w-2 bg-[var(--ink-muted)]/40 hover:bg-[var(--ink-muted)]'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-strong)] text-foreground backdrop-blur-sm transition-colors hover:bg-[var(--wash)]"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={nextSlide}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-strong)] text-foreground backdrop-blur-sm transition-colors hover:bg-[var(--wash)]"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
