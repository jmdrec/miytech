'use client';

import { motion } from 'framer-motion';
import { hiringPartners } from '@/lib/data/testimonials';

export default function HiringPartners() {
  const doubled = [...hiringPartners, ...hiringPartners];

  return (
    <section className="surface-base overflow-hidden border-y border-[var(--line)] py-16 md:py-20 lg:py-24">
      <div className="container-px mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="heading-3 mb-2 text-2xl sm:text-3xl">
            Our Students Work At{' '}
            <span className="gradient-text">Top Companies</span>
          </h2>
          <p className="text-muted">50+ hiring partners across India and abroad</p>
        </motion.div>
      </div>

      <div className="marquee-wrap relative">
        <div className="absolute bottom-0 left-0 top-0 z-10 w-24 bg-gradient-to-r from-[var(--surface-0)] to-transparent" />
        <div className="absolute bottom-0 right-0 top-0 z-10 w-24 bg-gradient-to-l from-[var(--surface-0)] to-transparent" />

        <div className="flex animate-marquee">
          {doubled.map((partner, index) => (
            <div
              key={`${partner}-${index}`}
              className="mx-4 flex min-w-[190px] flex-shrink-0 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface-1)] px-8 py-5 grayscale transition-all duration-300 hover:border-[rgba(56,189,248,0.3)] hover:grayscale-0"
            >
              <span className="whitespace-nowrap text-sm font-semibold text-slate-300">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
