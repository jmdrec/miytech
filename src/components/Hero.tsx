'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Button from '@/components/ui/Button';

const slides = [
  {
    id: 1,
    title: 'Master the Future of Technology in Nandyal',
    subtitle:
      'From Agentic AI & Gen AI to Full Stack Development, DevOps, and System Design — get industry-ready with hands-on, mentor-led training.',
    cta: 'Explore Courses',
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
    cta: 'Explore Courses',
    ctaSecondary: 'Talk to a Mentor',
    ctaHref: '/courses',
    ctaSecondaryHref: '/contact',
    highlight: '100% Placement Assistance',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&q=75',
  },
  {
    id: 3,
    title: 'Real-Time Software Training Institute',
    subtitle:
      'Join Nandyal’s modern software institute and upgrade your skills with expert trainers, hands-on projects, and dedicated placement support.',
    cta: 'View All Courses',
    ctaSecondary: 'Contact Us',
    ctaHref: '/courses',
    ctaSecondaryHref: '/contact',
    highlight: '50+ Students Placed',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&q=75',
  },
  {
    id: 4,
    title: 'Break the “No Experience — No Job” Cycle',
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
    cta: 'View All Courses',
    ctaSecondary: 'Book Free Demo',
    ctaHref: '/courses',
    ctaSecondaryHref: '/contact',
    highlight: 'The Nandyal Advantage',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&q=75',
  },
];

const trustStats = [
  { value: '50+', label: 'Students Placed' },
  { value: '11+', label: 'Tech Courses' },
  { value: '15+', label: 'Hiring Partners' },
  { value: '4.9', label: 'Student Rating' },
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
    const timer = setInterval(nextSlide, 6500);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = slides[currentSlide];

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[var(--surface-0)]">
      {/* Background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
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

      {/* Scrims for legibility + brand tint */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--surface-0)] via-[var(--surface-0)]/85 to-[var(--surface-0)]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-0)] via-transparent to-[var(--surface-0)]/60" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-primary/20 blur-[140px]" />

      <div className="container-px relative z-10 py-28">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="eyebrow mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {slide.highlight}
              </span>

              <h1 className="display-1 mt-6 text-white">{slide.title}</h1>

              <p className="body-lg mt-6 max-w-2xl text-slate-300">
                {slide.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Button href={slide.ctaHref} size="lg" className="group">
                  {slide.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  href={slide.ctaSecondaryHref}
                  variant="secondary"
                  size="lg"
                  className="group"
                >
                  <Play className="h-4 w-4" />
                  {slide.ctaSecondary}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-14 grid max-w-2xl grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
          >
            {trustStats.map((stat) => (
              <div key={stat.label}>
                <div className="flex items-center gap-1 text-2xl font-extrabold text-white">
                  {stat.label === 'Student Rating' && (
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  )}
                  {stat.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Slider controls */}
      <div className="absolute bottom-8 left-0 right-0 z-20">
        <div className="container-px flex items-center justify-between">
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'w-8 bg-primary'
                    : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white backdrop-blur-sm transition-colors hover:border-white/40 hover:bg-white/10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextSlide}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white backdrop-blur-sm transition-colors hover:border-white/40 hover:bg-white/10"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
