'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { instituteInfo } from '@/lib/data/institute';
import Button from '@/components/ui/Button';

export default function CTASection() {
  const whatsappUrl = `https://wa.me/${instituteInfo.contact.whatsapp.replace(
    /\D/g,
    ''
  )}?text=Hi%20miytech!%20I%27m%20interested%20in%20your%20programs.`;

  return (
    <section className="surface-elevated section-y relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.07] blur-3xl" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
        <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>

      <div className="container-px relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="eyebrow mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            Start Your Journey Today
          </span>

          <h2 className="heading-2 mt-6">
            Ready to <span className="gradient-text">Transform Your Career?</span>
          </h2>

          <p className="body-lg mx-auto mt-6 max-w-2xl text-muted">
            Join hundreds of students who have launched successful tech careers
            from Nandyal. Your first step starts with a free counseling session.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/contact" size="lg" className="group">
              Get Free Counseling
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href={whatsappUrl} external variant="secondary" size="lg">
              <MessageCircle className="h-4 w-4 text-green-400" />
              WhatsApp Us
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Free Demo Classes
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              EMI Options Available
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              Placement Assistance
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
