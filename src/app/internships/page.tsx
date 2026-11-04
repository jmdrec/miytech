import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  ShieldCheck,
  GraduationCap,
  Wrench,
  Users,
  FileText,
  Award,
  Briefcase,
  ArrowRight,
  Sparkles,
  Rocket,
  Target,
  MessageCircle,
} from 'lucide-react';
import { instituteInfo } from '@/lib/data/institute';

export const metadata: Metadata = {
  title: 'Internships & Training',
  description:
    'Start with a free, learning-based internship at miytech or choose an optional premium, placement-focused program. Transparent tracks, clear fees, real projects and mentorship in Nandyal.',
};

const tracks = [
  {
    code: 'PDI',
    name: 'Python & Data Analysis Internship',
    duration: '3 Months',
    stipend: 'NA',
    fee: '₹40k + GST',
    instalment: '25k + 25k',
    ctc: '3–4 LPA',
    support: '40K',
    skills: ['Python', 'Data Analysis'],
    perks: ['1 Live Project', '3 Interviews', 'Internship Certificate', 'Resume Building Included'],
    popular: false,
  },
  {
    code: 'SDI',
    name: 'Software Development Internship',
    duration: '6 Months',
    stipend: '₹10k / month',
    fee: '₹110k + GST',
    instalment: '60k + 60k',
    ctc: '4–6 LPA',
    support: '50K',
    skills: ['Full Stack (Java, MERN, Python)', 'DevOps (AWS)'],
    perks: ['2 Live Projects', '5 Interviews', 'Offer Letter, ID Card, Company Email', 'Resume Building Included'],
    popular: false,
  },
  {
    code: 'SAI',
    name: 'Software Dev + Data Analysis',
    duration: '8 Months',
    stipend: '₹10k / month',
    fee: '₹150k + GST',
    instalment: '80k + 80k',
    ctc: '5–7 LPA',
    support: '70K',
    skills: ['Full Stack', 'DevOps (AWS)', 'Python', 'Data Analysis'],
    perks: ['2 Live Projects', '5 Interviews', 'Offer Letter, ID Card, Company Email', 'Resume Building Included'],
    popular: true,
  },
  {
    code: 'DMI',
    name: 'Data Science + ML Internship',
    duration: '8 Months',
    stipend: '₹10k / month',
    fee: '₹170k + GST',
    instalment: '90k + 90k',
    ctc: '8–10 LPA',
    support: '90K',
    skills: ['Python', 'Data Analysis', 'Machine Learning', 'Agentic AI'],
    perks: ['2 Live Projects', '5 Interviews', 'Offer Letter, ID Card, Company Email', 'Resume Building Included'],
    popular: false,
  },
  {
    code: 'SMI',
    name: 'Software Dev + ML Internship',
    duration: '10 Months',
    stipend: '₹15k / month',
    fee: '₹250k + GST',
    instalment: '130k + 130k',
    ctc: '10+ LPA',
    support: '100K',
    skills: ['Full Stack', 'DevOps (AWS)', 'Python + DA', 'Machine Learning', 'Agentic AI'],
    perks: ['2 Live Projects', 'Unlimited Interviews', 'Offer Letter, ID Card, Company Email', 'Resume Building Included'],
    popular: true,
  },
];

const whyChoose = [
  {
    icon: ShieldCheck,
    title: 'Transparent two-track model',
    desc: 'A free, learning-based internship on one side and an optional premium program with clearly listed fees on the other. You always know exactly what you are signing up for.',
  },
  {
    icon: Wrench,
    title: 'Hands-on engineering practice',
    desc: 'Guided tasks, code reviews, and real deliverables suitable for portfolios and college internship files — not theory-only sessions.',
  },
  {
    icon: Users,
    title: 'Mentor-led reviews',
    desc: 'Regular checkpoints with mentors for feedback, professionalism, and quality — the way good internship programs are actually run.',
  },
  {
    icon: FileText,
    title: 'Structured documentation',
    desc: 'Weekly activity logs, objectives, and assessment artefacts that institutions commonly expect for internship records.',
  },
  {
    icon: Award,
    title: 'Completion evidence',
    desc: 'A completion / experience certificate from miytech for engagements completed satisfactorily (wording as per your track).',
  },
  {
    icon: Briefcase,
    title: 'Career support (premium)',
    desc: 'For premium learners: extended interview prep, resume clinics, and placement assistance — without over-promising fixed salaries.',
  },
];

const journey = [
  { step: 'Step 1', icon: GraduationCap, title: 'Learn', desc: 'Clear objectives, curated modules, and mentor checkpoints so you build the right foundations.' },
  { step: 'Step 2', icon: Wrench, title: 'Build', desc: 'Hands-on tasks and mini-projects you can explain in interviews and attach to internship reports.' },
  { step: 'Step 3', icon: Target, title: 'Demonstrate', desc: 'Present your work, gather feedback, and refine quality — the same loop employers value.' },
  { step: 'Step 4', icon: Rocket, title: 'Interview-ready', desc: 'Premium learners get extended mock interviews and placement assistance tuned to the roles you target.' },
];

export default function InternshipsPage() {
  const whatsappUrl = `https://wa.me/${instituteInfo.contact.whatsapp.replace(/\D/g, '')}?text=Hi%20miytech!%20I%27m%20interested%20in%20your%20internship%20programs.%20Please%20share%20more%20details.`;

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/30">
        <div className="absolute inset-0 bg-gradient-mesh" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10 py-20 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-accent mb-5 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Internships &amp; career readiness · miytech
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
              Build skills the right way — <span className="gradient-text">transparently</span>
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-4">
              Start with our free, learning-based internship (learning &amp; documentation). If you
              want deeper mentoring and placement-focused training, explore our optional premium
              program — clearly separated, with fees listed upfront.
            </p>
            <p className="text-sm text-muted/90 leading-relaxed mb-8">
              No misleading claims: any institutional credit and your college&apos;s formal internship
              approval stay with your institution where applicable. We provide structured learning,
              mentor review, and completion / experience certificates from miytech.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group px-6 py-3 bg-gradient-primary text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
              >
                Talk to a counsellor
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a
                href="#premium"
                className="px-6 py-3 glass rounded-xl font-semibold text-sm text-foreground hover:bg-[var(--wash)] transition-all"
              >
                Premium training &amp; fees
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Two clear paths */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Two clear paths</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
              Choose what fits <span className="gradient-text">your goal</span>
            </h2>
            <p className="text-muted">
              miytech offers free internship opportunities. Candidates who want structured training
              &amp; mentorship can opt for our premium program. Both tracks are described openly —
              there is no mandatory fee to participate in the learning-based internship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="relative rounded-2xl border border-border/50 bg-card/40 p-8 hover:border-primary/40 transition-colors">
              <span className="inline-block px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-semibold mb-4">
                Model 1 — Learning-based internship
              </span>
              <h3 className="text-xl font-bold mb-4">Free / learning-based</h3>
              <ul className="space-y-3 text-sm text-muted">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" /> No compulsory program fee for this internship learning model (documentation &amp; completion as per institutional requirements).</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" /> Structured around clear internship elements: learning objectives, weekly engagement, mentor review, activity log, and outcome assessment.</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" /> Ideal for college / university records and building an evidence-backed portfolio.</li>
              </ul>
              <p className="text-xs text-muted/80 mt-5 leading-relaxed">
                Credit mapping and final institutional approval rest with your college. miytech issues
                a completion / experience certificate for the engagement completed with us.
              </p>
              <a href="#premium" className="inline-flex items-center gap-1.5 text-sm text-primary font-medium mt-6 hover:gap-2.5 transition-all">
                Compare with premium tracks <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="relative rounded-2xl border border-primary/40 bg-gradient-to-b from-primary/[0.07] to-transparent p-8">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold mb-4">
                Model 2 — Premium training program
              </span>
              <h3 className="text-xl font-bold mb-4">Paid · advanced mentoring</h3>
              <ul className="space-y-3 text-sm text-muted">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Deeper curriculum, extended mentorship, placement assistance, and interview readiness for learners who want an intensive, fee-based program.</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Fees, instalments, and inclusions are listed openly below — no hidden charges beyond what is stated.</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> Live projects, real offer documents, and structured interview cycles.</li>
              </ul>
              <a href="#premium" className="inline-flex items-center gap-1.5 text-sm text-primary font-medium mt-6 hover:gap-2.5 transition-all">
                View premium tracks &amp; fees <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Premium tracks */}
      <section id="premium" className="py-20 lg:py-24 border-y border-border/30 bg-card/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Model 2 · Premium training program</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
              Paid tracks — deeper mentoring &amp; <span className="gradient-text">placement support</span>
            </h2>
            <p className="text-muted">
              Optional intensive programs for learners who want structured training, extended
              mentorship, and interview readiness. Fees apply only if you choose one of these tracks.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tracks.map((t) => (
              <div
                key={t.code}
                className={`relative rounded-2xl border bg-card/50 p-6 flex flex-col transition-all hover:-translate-y-1 ${
                  t.popular ? 'border-primary/50 shadow-lg shadow-primary/10' : 'border-border/50 hover:border-primary/30'
                }`}
              >
                {t.popular && (
                  <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-gradient-primary text-white text-[10px] font-bold uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <div className="flex items-center justify-between mb-3">
                  <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                    {t.code}
                  </span>
                  <span className="text-xs text-muted">{t.duration}</span>
                </div>
                <h3 className="font-bold text-lg text-foreground mb-4 leading-snug">{t.name}</h3>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="rounded-lg bg-[var(--wash)] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted mb-1">Program fee</div>
                    <div className="text-sm font-semibold text-foreground">{t.fee}</div>
                    <div className="text-[10px] text-muted mt-0.5">Instalments: {t.instalment}</div>
                  </div>
                  <div className="rounded-lg bg-[var(--wash)] p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted mb-1">Stipend</div>
                    <div className="text-sm font-semibold text-foreground">{t.stipend}</div>
                    <div className="text-[10px] text-muted mt-0.5">Support: {t.support}</div>
                  </div>
                </div>

                <div className="rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 p-3 mb-4">
                  <div className="text-[10px] uppercase tracking-wider text-muted mb-1">Career prep focus</div>
                  <div className="text-sm font-semibold text-foreground">{t.ctc}</div>
                  <div className="text-[10px] text-muted mt-0.5">Not a salary guarantee</div>
                </div>

                <div className="mb-4">
                  <div className="text-[10px] uppercase tracking-wider text-muted mb-2">Skills you&apos;ll learn</div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.skills.map((s) => (
                      <span key={s} className="px-2 py-1 rounded-md bg-[var(--wash)] text-[11px] text-muted">{s}</span>
                    ))}
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-2 text-xs text-muted">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" /> {p}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="mt-auto w-full text-center px-4 py-2.5 rounded-xl bg-gradient-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Enquire — {t.code}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted/80 max-w-3xl mx-auto text-center mt-10 leading-relaxed">
            Eligibility and stipend (where mentioned) are track-specific and confirmed in writing before
            enrolment. GST and statutory components apply as applicable. Placement outcomes depend on
            market conditions and your readiness — we provide training and assistance, not a guaranteed
            job or package.
          </p>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Why students choose miytech</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
              Clarity, structure, and <span className="gradient-text">honest guidance</span>
            </h2>
            <p className="text-muted">
              Whether you need a college-ready internship file or a deeper paid program, we focus on
              skills you can demonstrate in interviews — not hype.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border/50 bg-card/40 p-6 hover:border-primary/30 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-20 lg:py-24 border-t border-border/30 bg-card/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Your journey</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
              From learning to <span className="gradient-text">credible proof</span>
            </h2>
            <p className="text-muted">
              A simple path: learn with structure, build evidence, demonstrate competence, then pursue
              roles with honest support — no false guarantees.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {journey.map((j) => (
              <div key={j.title} className="relative rounded-2xl border border-border/50 bg-card/40 p-6">
                <div className="text-xs font-semibold text-primary mb-3">{j.step}</div>
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <j.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{j.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{j.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counselling CTA */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden border border-border/50 bg-gradient-to-br from-primary/10 via-card/40 to-accent/10 p-10 lg:p-14 text-center">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Counselling · Nandyal</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-3 mb-4">
              Not sure which track fits you?
            </h2>
            <p className="text-muted max-w-2xl mx-auto mb-8">
              Message us with your program, semester, and goal. We&apos;ll help you pick the free
              internship model or the premium program — only what you actually need.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="px-6 py-3 bg-gradient-primary text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
              >
                Contact / apply
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 glass rounded-xl font-semibold text-sm text-foreground hover:bg-[var(--wash)] transition-all inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
