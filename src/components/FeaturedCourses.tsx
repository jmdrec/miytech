'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Clock, Users, MapPin, MonitorPlay, Wifi, CheckCircle2, ChevronRight } from 'lucide-react';
import { courses } from '@/lib/data/courses';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

interface FeaturedCoursesProps {
  showHeader?: boolean;
  limit?: number;
}

const badgeStyles: Record<string, string> = {
  'Best in Market': 'bg-amber-500 text-white',
  Bestseller: 'bg-amber-500 text-white',
  'Career Ready': 'bg-emerald-600 text-white',
  Hot: 'bg-red-600 text-white',
  Popular: 'bg-blue-600 text-white',
  New: 'bg-violet-600 text-white',
};

const levelColors: Record<string, string> = {
  Beginner: 'text-emerald-400 bg-emerald-400/10',
  Intermediate: 'text-blue-400 bg-blue-400/10',
  Advanced: 'text-violet-400 bg-violet-400/10',
};

const modeIcon = (mode: string) => {
  if (mode === 'Online') return <Wifi className="h-3 w-3" />;
  if (mode === 'Offline') return <MapPin className="h-3 w-3" />;
  return <MonitorPlay className="h-3 w-3" />;
};

export default function FeaturedCourses({ showHeader = true, limit }: FeaturedCoursesProps) {
  const displayCourses = limit ? courses.slice(0, limit) : courses;

  return (
    <section className="surface-base section-y relative overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 h-[500px] w-[500px] translate-x-1/2 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="container-px relative z-10">
        {showHeader && (
          <SectionHeading
            eyebrow="Our Programs"
            title={
              <>
                Master <span className="gradient-text">Software Development</span>
              </>
            }
            description={
              <>
                Structured, project-driven courses designed to make you truly{' '}
                <span className="font-semibold text-foreground">job-ready</span>.
              </>
            }
            className="mb-16"
          />
        )}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {displayCourses.map((course, index) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: (index % 3) * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="card-premium group flex flex-col overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={course.image}
                  alt={course.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-55 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-2)] via-transparent to-transparent" />

                {course.badge && (
                  <span
                    className={`absolute left-4 top-4 rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                      badgeStyles[course.badge] || 'bg-slate-700 text-white'
                    }`}
                  >
                    {course.badge}
                  </span>
                )}

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="select-none text-6xl font-black tracking-tighter text-white/15">
                    {course.heroText || course.shortTitle}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 flex gap-2">
                  <span
                    className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                      levelColors[course.level] || 'bg-slate-700/60 text-slate-300'
                    }`}
                  >
                    {course.level}
                  </span>
                  <span className="flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-[10px] font-semibold text-slate-200">
                    {modeIcon(course.mode)}
                    {course.mode}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-grow flex-col p-8">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                    {course.categoryLabel}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {course.durationHours || course.duration}
                  </span>
                </div>

                <h3 className="heading-3 mb-3 line-clamp-2 text-foreground transition-colors group-hover:text-primary">
                  {course.title}
                </h3>

                <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-muted">
                  {course.description}
                </p>

                <ul className="mb-6 space-y-2.5">
                  {course.highlights.slice(0, 2).map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary/80" />
                      <span className="line-clamp-1">{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-6 flex flex-wrap gap-2">
                  {course.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.06] bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {course.technologies.length > 4 && (
                    <span className="rounded-md border border-white/[0.06] bg-white/5 px-2.5 py-1 text-[11px] font-medium text-muted">
                      +{course.technologies.length - 4}
                    </span>
                  )}
                </div>

                {course.reviews && (
                  <div className="mb-6 flex items-center gap-3 text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" />
                      {course.reviews} enrolled
                    </span>
                    <span className="text-slate-700">·</span>
                    <span>{course.duration}</span>
                  </div>
                )}

                <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-5">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all hover:gap-2.5"
                  >
                    Course Details
                    <ChevronRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                  {course.price && (
                    <span className="text-lg font-extrabold text-foreground">
                      {course.price}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {limit && courses.length > limit && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-14 text-center"
          >
            <Button href="/courses" size="lg" className="group">
              View All {courses.length} Courses
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
