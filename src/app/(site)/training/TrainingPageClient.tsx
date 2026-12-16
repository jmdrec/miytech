'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  ClipboardCheck,
  Code2,
  ArrowRight,
  CheckCircle2,
  Play,
  ChevronDown,
  Monitor,
  Award,
  Zap,
  Target,
  Lightbulb,
  Users,
  Trophy,
  Clock,
  Briefcase,
  Star,
} from 'lucide-react';

/* ── helpers ─────────────────────────────────────────────── */
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── data ────────────────────────────────────────────────── */
const pillars = [
  {
    icon: Monitor,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    title: 'LMS-Powered Learning',
    subtitle: 'Study at Your Own Pace',
    description:
      'Gain 24/7 access to a modern, structured learning platform. Track your progress, revisit complex topics anytime, and manage your tech education seamlessly around your schedule.',
    features: [
      'Structured video lessons with chapter markers',
      'Progress tracking dashboard',
      'Downloadable notes & resources',
      'Mobile-friendly access anywhere',
      'Recorded sessions for revision',
    ],
  },
  {
    icon: ClipboardCheck,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    title: 'Assessment-Driven Progress',
    subtitle: 'Prove Your Skills',
    description:
      'Move beyond passive watching. Our regular, interactive assessments and coding challenges test your understanding instantly, making sure you master every concept before moving forward.',
    features: [
      'Weekly quizzes after each module',
      'Live coding challenges & hackathons',
      'Instant automated feedback',
      'Mock technical interview simulations',
      'Concept-mastery checkpoints',
    ],
  },
  {
    icon: Code2,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    title: 'Project-First Training',
    subtitle: 'Build Real-World Software',
    description:
      'The best way to learn is by doing. You will work on production-grade, industry-relevant projects that solve real problems, giving you a powerful portfolio that stands out to top employers.',
    features: [
      'Industry-standard capstone projects',
      'Two full projects per program',
      'Git, CI/CD & deployment included',
      'Project review by senior engineers',
      'Portfolio-ready GitHub showcase',
    ],
  },
];

const prepLearning = [
  { topic: 'Research Mode & Web Designing', duration: '3 Weeks', icon: '🌐' },
  { topic: 'SDLC & Agile Fundamentals', duration: '1 Week', icon: '⚙️' },
  { topic: 'DB → ER Diagrams & Workbench', duration: '1.5 Weeks', icon: '🗄️' },
  { topic: 'Aptitude & Logical Reasoning', duration: 'Ongoing', icon: '🧠' },
  { topic: 'Project 1 Designing', duration: '1 Week', icon: '✏️' },
  { topic: 'Project Management Basics', duration: '0.5 Week', icon: '👥' },
  { topic: 'JavaScript (ES6+)', duration: '3 Weeks', icon: 'JS' },
  { topic: 'React.js', duration: '2 Weeks', icon: '⚛️' },
  { topic: 'Node + Express', duration: '2 Weeks', icon: '🟢' },
  { topic: 'Project 1 Development', duration: '2 Weeks', icon: '🚀' },
];

const experiencePhase = [
  { topic: 'Project 2 Idea & Planning', duration: '1 Week', icon: '💡' },
  { topic: 'Project 2 Documentation', duration: '1 Week', icon: '📄' },
  { topic: 'Figma – Project 2 Prototype', duration: '1 Week', icon: '🎨' },
  { topic: 'Project 2 Design', duration: '1 Week', icon: '🖌️' },
  { topic: 'Project 2 Development', duration: '4 Weeks', icon: '</>' },
];

const outcomes = [
  { icon: Briefcase, label: 'Industry-Relevant Curriculum', desc: 'Aligned with what top companies actually hire for' },
  { icon: Code2, label: 'Hands-on Live Projects', desc: 'Two full production-grade projects per program' },
  { icon: Users, label: 'Expert Mentorship', desc: 'Guided by engineers with real industry experience' },
  { icon: Award, label: 'Certificate of Completion', desc: 'Recognised credentials to add to your profile' },
  { icon: Trophy, label: 'Job-Ready Skills', desc: 'Interview prep, resume building & mock sessions' },
  { icon: Star, label: 'Real-World Exposure', desc: 'Learn in the same environment you will work in' },
];

const technologies = [
  { name: 'MongoDB', cat: 'Database' },
  { name: 'Express.js', cat: 'Backend' },
  { name: 'React', cat: 'Frontend' },
  { name: 'Node.js', cat: 'Backend' },
  { name: 'Spring Boot', cat: 'Backend' },
  { name: 'Python', cat: 'AI/Data' },
  { name: 'TensorFlow', cat: 'AI/Data' },
  { name: 'Docker', cat: 'DevOps' },
  { name: 'AWS', cat: 'Cloud' },
  { name: 'Azure', cat: 'Cloud' },
  { name: 'Figma', cat: 'Design' },
  { name: 'GitHub', cat: 'DevOps' },
];

const careerVideo = {
  id: 'dHo-OoEvd64',
  title: 'Best Career Path in Tech — Full Roadmap',
  channel: 'Career Guidance',
};

/* ── FAQ data ─────────────────────────────────────────────── */
const faqs = [
  {
    q: 'Who can join miytech training programs?',
    a: 'Anyone with basic computer literacy. Whether you are a fresher, a student in any branch, or a working professional looking to switch — our programs are designed to take you from beginner to job-ready.',
  },
  {
    q: 'Are the programs online or offline?',
    a: 'All programs are Hybrid — attend in-person at our Nandyal campus or join live online sessions. Recorded sessions are always available for revision.',
  },
  {
    q: 'How are projects delivered?',
    a: 'Every program includes at least one real project (often two). Projects are reviewed by our senior mentors, deployed to cloud environments, and added to your GitHub portfolio.',
  },
  {
    q: 'What is the batch size?',
    a: 'We keep batches small — typically 15–20 students — to ensure every student gets personalised attention and no doubt goes unanswered.',
  },
  {
    q: 'Is placement assistance provided?',
    a: 'Yes. 100% placement assistance including resume workshops, LinkedIn profile review, mock technical and HR interviews, and direct referrals to our 15+ hiring partners.',
  },
];

function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--line)] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-foreground">{q}</span>
        <ChevronDown
          className={`mt-0.5 h-5 w-5 flex-shrink-0 text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-sm leading-relaxed text-muted">{a}</p>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
export default function TrainingPageClient() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-[var(--surface-0)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=70"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--surface-0)] via-[var(--surface-0)]/90 to-[var(--surface-0)]/60" />
        <div className="pointer-events-none absolute -left-24 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-primary/20 blur-[100px]" />

        <div className="container-px relative z-10 py-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              <Zap className="h-3 w-3" />
              The miytech Way of Training
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl max-w-3xl">
              Learn. Practice. Apply.{' '}
              <span className="gradient-text">Get Hired.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Real training for real results. Our structured, project-driven programs turn beginners
              into confident, job-ready software professionals — right here in Nandyal.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-primary/25 transition-all hover:opacity-90 hover:-translate-y-0.5"
              >
                Explore Programs <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--wash)] px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-[var(--surface-3)] hover:-translate-y-0.5"
              >
                Book Free Demo
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── LPA Quote ──────────────────────────────────────── */}
      <section className="surface-elevated border-y border-[var(--line)] py-14 md:py-16">
        <div className="container-px">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Lightbulb className="mx-auto mb-5 h-10 w-10 text-amber-400" />
            <blockquote className="text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
              &ldquo;If you want a high LPA in your career, you have to master another{' '}
              <span className="gradient-text">LPA:</span>{' '}
              <span className="text-cyan-300">Learn</span>,{' '}
              <span className="text-blue-400">Practice</span>, and{' '}
              <span className="text-violet-400">Apply</span>.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm text-muted">
              A great salary is just the natural result of learning a skill, practising it daily,
              and applying it to solve real problems.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-6">
              {['Learn', 'Practice', 'Apply'].map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] px-6 py-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary text-sm font-black text-white">
                    {i + 1}
                  </div>
                  <span className="text-lg font-bold text-foreground">{step}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 3 Training Pillars ─────────────────────────────── */}
      <section className="surface-base section-y">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center mb-14">
            <span className="eyebrow mb-5">Our Training Methodology</span>
            <h2 className="heading-2 mt-5">
              Three Pillars of{' '}
              <span className="gradient-text">Effective Learning</span>
            </h2>
            <p className="body-lg mt-5 text-muted">
              Every miytech program is built on a proven three-pillar framework — designed to take
              you from concept to confident practitioner.
            </p>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div
                  className={`card-premium h-full border ${p.border} p-8`}
                >
                  <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${p.bg}`}>
                    <p.icon className={`h-7 w-7 ${p.color}`} />
                  </div>
                  <p className={`mb-1 text-xs font-semibold uppercase tracking-widest ${p.color}`}>
                    {p.subtitle}
                  </p>
                  <h3 className="heading-3 mb-4">{p.title}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-muted">{p.description}</p>
                  <ul className="space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                        <CheckCircle2 className={`mt-0.5 h-4 w-4 flex-shrink-0 ${p.color}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Curriculum Showcase ────────────────────────────── */}
      <section className="surface-elevated section-y">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center mb-14">
            <span className="eyebrow mb-5">Sample Curriculum</span>
            <h2 className="heading-2 mt-5">
              Full Stack (MERN){' '}
              <span className="gradient-text">With AI</span>
            </h2>
            <p className="body-lg mt-5 text-muted">
              A structured 24-week journey — 16 weeks of prep &amp; learning, then 8 weeks of
              hands-on experience building real software.
            </p>
          </Reveal>

          {/* Two-column: curriculum tables left, visual right */}
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">

            {/* LEFT — Phase tables */}
            <div className="flex flex-col gap-6">
              {/* Phase 1 */}
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-sm font-black text-white">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">Prep &amp; Learning</h3>
                    <p className="text-xs text-muted">16 Weeks Total</p>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-2)]">
                  <div className="grid grid-cols-2 border-b border-[var(--line)] bg-[var(--surface-3)] px-5 py-3 text-xs font-bold uppercase tracking-widest text-muted">
                    <span>Topic</span>
                    <span className="text-right">Duration</span>
                  </div>
                  {prepLearning.map((row, i) => (
                    <div
                      key={row.topic}
                      className={`grid grid-cols-2 items-center px-5 py-3 text-sm ${
                        i % 2 === 0 ? '' : 'bg-[var(--wash)]'
                      } border-b border-[var(--line)] last:border-0`}
                    >
                      <div className="flex items-center gap-2.5 text-foreground">
                        <span className="w-6 flex-shrink-0 text-center text-base">{row.icon}</span>
                        {row.topic}
                      </div>
                      <div className="text-right font-semibold text-primary">{row.duration}</div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between bg-primary/10 px-5 py-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      Total (Prep &amp; Learning)
                    </span>
                    <span className="font-extrabold text-foreground">16 Weeks</span>
                  </div>
                </div>
              </div>

              {/* Phase 2 */}
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-500/40 bg-[var(--surface-3)] text-sm font-black text-violet-400">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">Experience Phase</h3>
                    <p className="text-xs text-muted">8 Weeks Total</p>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-2)]">
                  {experiencePhase.map((row, i) => (
                    <div
                      key={row.topic}
                      className={`grid grid-cols-2 items-center px-5 py-3 text-sm ${
                        i % 2 === 0 ? '' : 'bg-[var(--wash)]'
                      } border-b border-[var(--line)] last:border-0`}
                    >
                      <div className="flex items-center gap-2.5 text-foreground">
                        <span className="w-6 flex-shrink-0 text-center text-base">{row.icon}</span>
                        {row.topic}
                      </div>
                      <div className="text-right font-semibold text-violet-400">{row.duration}</div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between bg-violet-500/10 px-5 py-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
                      Total Experience
                    </span>
                    <span className="font-extrabold text-foreground">8 Weeks</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT — curriculum visual */}
            <Reveal delay={0.15} className="flex items-center justify-center">
              <div className="overflow-hidden rounded-2xl border border-[var(--line)] shadow-[var(--shadow-card)]">
                <Image
                  src="/training-curriculum-visual.png"
                  alt="Full Stack MERN with AI — curriculum breakdown"
                  width={720}
                  height={960}
                  className="w-full object-contain"
                  priority
                />
              </div>
            </Reveal>
          </div>

          {/* Total journey badge */}
          <Reveal className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary/10 px-8 py-5">
              <Clock className="h-6 w-6 text-primary" />
              <div className="text-left">
                <div className="text-2xl font-extrabold text-foreground">24 Weeks (6 Months)</div>
                <div className="text-sm text-muted">Complete Full Stack Journey with AI Integration</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── LPA Infographic ────────────────────────────────── */}
      <section className="surface-base section-y">
        <div className="container-px">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left — LPA image */}
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-[var(--line)] shadow-[var(--shadow-card)]">
                <Image
                  src="/training-lpa-infographic.png"
                  alt="The Two LPAs of Career Growth — Learn, Practice, Apply"
                  width={800}
                  height={800}
                  className="w-full object-contain"
                />
              </div>
            </Reveal>

            {/* Right — explainer text */}
            <Reveal delay={0.15}>
              <span className="eyebrow mb-5">The Secret to a High Salary</span>
              <h2 className="heading-2 mt-5">
                The Two <span className="gradient-text">LPAs</span> of Career Growth
              </h2>
              <p className="body-lg mt-5 text-muted">
                Most people chase a high LPA (Lakhs Per Annum) without mastering the other LPA —
                the method that makes it inevitable.
              </p>
              <div className="mt-8 space-y-5">
                {[
                  { step: 'L', color: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/30', label: 'Learn', desc: 'Gain a valuable, in-demand skill through structured, expert-led training.' },
                  { step: 'P', color: 'text-blue-400 bg-blue-500/10 border-blue-500/30', label: 'Practice', desc: 'Reinforce every concept through daily coding challenges, assessments, and real exercises.' },
                  { step: 'A', color: 'text-violet-400 bg-violet-500/10 border-violet-500/30', label: 'Apply', desc: 'Solve real-world problems by building production-grade projects that employers notice.' },
                ].map(({ step, color, label, desc }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border text-lg font-black ${color}`}>
                      {step}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{label}</div>
                      <div className="mt-0.5 text-sm text-muted">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <blockquote className="mt-8 border-l-2 border-primary pl-5 text-sm italic text-muted">
                &ldquo;A great salary is just the natural result of learning a skill, practising it
                daily, and applying it to solve real problems.&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Career Guidance Video ──────────────────────────── */}
      <section className="surface-elevated section-y">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center mb-12">
            <span className="eyebrow mb-5">Career Guidance</span>
            <h2 className="heading-2 mt-5">
              Choose the Right{' '}
              <span className="gradient-text">Tech Career Path</span>
            </h2>
            <p className="body-lg mt-5 text-muted">
              Watch this curated video to understand the best career paths in technology and
              how to position yourself for a high-paying role.
            </p>
          </Reveal>

          <Reveal className="mx-auto max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-2)]">
              <div className="relative aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${careerVideo.id}?rel=0&modestbranding=1`}
                  title={careerVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className="mb-1 flex items-center gap-2">
                  <Play className="h-4 w-4 text-red-500" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {careerVideo.channel}
                  </span>
                </div>
                <h3 className="font-bold text-foreground">{careerVideo.title}</h3>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Technologies ───────────────────────────────────── */}
      <section className="surface-base section-y">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center mb-12">
            <span className="eyebrow mb-5">Tech Stack</span>
            <h2 className="heading-2 mt-5">
              What You&apos;ll{' '}
              <span className="gradient-text">Master</span>
            </h2>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, i) => (
              <Reveal key={tech.name} delay={i * 0.03}>
                <div className="group flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-5 py-3 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40">
                  <span className="font-semibold text-foreground">{tech.name}</span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {tech.cat}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Program Outcomes / Highlights ─────────────────── */}
      <section className="surface-elevated section-y">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center mb-12">
            <span className="eyebrow mb-5">What You Get</span>
            <h2 className="heading-2 mt-5">
              Program <span className="gradient-text">Highlights</span>
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((o, i) => (
              <Reveal key={o.label} delay={i * 0.08}>
                <div className="card-premium flex gap-5 p-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <o.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{o.label}</h3>
                    <p className="mt-1 text-sm text-muted">{o.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Payment structure note */}
          <Reveal className="mt-12">
            <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-2)]">
              <div className="border-b border-[var(--line)] bg-gradient-primary p-5 text-center">
                <h3 className="text-lg font-extrabold text-white">Flexible Payment Options</h3>
              </div>
              <div className="grid divide-x divide-[var(--line)] sm:grid-cols-2">
                <div className="p-6 text-center">
                  <div className="text-2xl font-extrabold text-foreground">One-Time</div>
                  <div className="mt-1 text-sm text-muted">Full payment — avail program discount</div>
                </div>
                <div className="p-6 text-center">
                  <div className="text-2xl font-extrabold text-foreground">EMI Available</div>
                  <div className="mt-1 text-sm text-muted">Pay in easy monthly instalments</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <section className="surface-base section-y">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center mb-12">
            <span className="eyebrow mb-5">FAQ</span>
            <h2 className="heading-2 mt-5">
              Common <span className="gradient-text">Questions</span>
            </h2>
          </Reveal>
          <div className="mx-auto max-w-3xl rounded-2xl border border-[var(--line)] bg-[var(--surface-2)] px-6 md:px-8">
            {faqs.map((f) => (
              <FAQ key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ──────────────────────────────────────── */}
      <section className="surface-elevated section-y relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.08] blur-3xl" />
        </div>
        <div className="container-px relative z-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Target className="mx-auto mb-5 h-12 w-12 text-primary" />
            <h2 className="heading-2">
              Ready to Start Your{' '}
              <span className="gradient-text">Tech Journey?</span>
            </h2>
            <p className="body-lg mx-auto mt-5 max-w-xl text-muted">
              Book a free demo class. See the curriculum. Meet the mentors.
              Zero commitment required.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-primary/25 transition-all hover:opacity-90 hover:-translate-y-0.5"
              >
                Book Free Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-transparent px-8 py-4 text-sm font-semibold text-foreground transition-all hover:bg-[var(--wash)] hover:-translate-y-0.5"
              >
                Browse All Programs
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
