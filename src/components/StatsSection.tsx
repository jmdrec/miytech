'use client';

import { motion } from 'framer-motion';
import { Users, BookOpen, Trophy, Clock, Building2, GraduationCap } from 'lucide-react';
import { instituteInfo } from '@/lib/data/institute';
import Counter from '@/components/ui/Counter';

const statConfig = [
  { key: 'studentsPlaced' as const, icon: Users, label: 'Students Placed', color: 'text-blue-400' },
  { key: 'coursesOffered' as const, icon: BookOpen, label: 'Tech Programs', color: 'text-cyan-400' },
  { key: 'placementRate' as const, icon: Trophy, label: 'Placement Assistance', color: 'text-emerald-400' },
  { key: 'yearsExperience' as const, icon: Clock, label: 'Years Experience', color: 'text-sky-400' },
  { key: 'hiringPartners' as const, icon: Building2, label: 'Hiring Partners', color: 'text-amber-400' },
  { key: 'batchesCompleted' as const, icon: GraduationCap, label: 'Batches Completed', color: 'text-violet-400' },
];

export default function StatsSection() {
  return (
    <section className="surface-elevated relative border-y border-[var(--line)] py-16 md:py-20">
      <div className="container-px">
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {statConfig.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col items-center rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(56,189,248,0.28)]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--wash)] transition-colors group-hover:bg-primary/15">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <Counter
                value={instituteInfo.stats[stat.key]}
                className="text-3xl font-extrabold tracking-tight text-foreground lg:text-4xl"
              />
              <div className="mt-1.5 text-sm text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
