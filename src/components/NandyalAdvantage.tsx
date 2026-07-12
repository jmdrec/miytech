'use client';

import { motion } from 'framer-motion';
import {
  MapPin,
  Wifi,
  Users,
  IndianRupee,
  Laptop,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

const advantages = [
  {
    icon: MapPin,
    title: 'World-Class, Right Here',
    description:
      'No need to relocate to Hyderabad or Bangalore. Get the same quality AI, DevOps, and Full Stack training in your hometown.',
  },
  {
    icon: IndianRupee,
    title: 'Affordable Excellence',
    description:
      'Premium tech education at a fraction of metro-city prices. Invest in skills, not rent.',
  },
  {
    icon: Laptop,
    title: 'Hybrid Learning',
    description:
      'Attend in-person labs with hands-on projects or join live online sessions. Your schedule, your choice.',
  },
  {
    icon: Users,
    title: 'Small Batch Size',
    description:
      'Personalized attention with batches of 15–20 students. Every doubt gets addressed, every student matters.',
  },
  {
    icon: Wifi,
    title: 'Industry-Grade Labs',
    description:
      'High-speed internet, cloud sandboxes, GPU-enabled workstations, and real deployment environments.',
  },
  {
    icon: ShieldCheck,
    title: 'Placement Guarantee',
    description:
      '100% Placement Assistance with interview prep, resume support, mock interviews, and referrals to hiring partners.',
  },
];

export default function NandyalAdvantage() {
  return (
    <section className="surface-elevated section-y relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-3xl" />
      </div>

      <div className="container-px relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow mb-6">Why Nandyal?</span>
            <h2 className="heading-2 mt-6">
              The <span className="gradient-text-blue">Nandyal Advantage</span>
            </h2>
            <p className="body-lg mt-6 text-muted">
              World-class AI, DevOps, and Full Stack training is no longer limited
              to metro cities. miytech brings cutting-edge technology education to
              Nandyal — with the same curriculum, tools, and placement support that
              top-tier institutes offer.
            </p>

            {/* Campus image */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--line)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=75"
                alt="miytech training session"
                className="h-56 w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>

            <Link
              href="/about"
              className="link-underline mt-6 inline-flex items-center gap-2 font-semibold text-primary"
            >
              Learn more about us <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Right grid */}
          <div className="grid gap-5 sm:grid-cols-2">
            {advantages.map((adv, index) => (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(56,189,248,0.28)] hover:shadow-[var(--shadow-md)]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <adv.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  {adv.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {adv.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
