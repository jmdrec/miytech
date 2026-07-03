'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { instituteInfo } from '@/lib/data/institute';

interface ChatMessage {
  id: number;
  from: 'bot' | 'user';
  text: string;
}

const quickReplies = [
  'Courses',
  'Fees',
  'Internships',
  'Placements',
  'Timings',
  'Contact',
];

function getBotReply(input: string): string {
  const q = input.toLowerCase();

  if (/(course|learn|program|training|syllabus|curriculum)/.test(q)) {
    return "We offer Full Stack (MERN & Java Spring Boot), Data Science, Data Science + AI, Agentic AI & Gen AI, AI/ML, Data Analytics, AWS DevOps, Azure Cloud, SAP and System Design. Visit the Courses page for full curriculums, or tell me which one interests you!";
  }
  if (/(fee|price|cost|charge|rupee|₹|payment|emi|instal)/.test(q)) {
    return "Fees vary by course and are very affordable with EMI options. For the exact fee of a specific course, share the course name here or reach us on WhatsApp and our counsellor will guide you.";
  }
  if (/(intern|stipend)/.test(q)) {
    return "We run a free, learning-based internship plus optional premium, placement-focused tracks (PDI, SDI, SAI, DMI, SMI) with real projects and interview cycles. Check the Internships page for details and fees.";
  }
  if (/(placement|job|hire|salary|package|career)/.test(q)) {
    return "We provide 100% placement assistance — resume building, mock interviews, and referrals. We've placed 50+ students across 10+ batches so far. Outcomes depend on your readiness and the market, and we support you fully.";
  }
  if (/(time|timing|hour|open|schedule|when)/.test(q)) {
    return `Our timings are ${instituteInfo.workingHours}. You're welcome to visit for a free counselling session or demo class!`;
  }
  if (/(contact|call|phone|number|email|reach|address|location|where)/.test(q)) {
    return `You can reach us at ${instituteInfo.contact.phone} or ${instituteInfo.contact.email}. We're located at ${instituteInfo.address}.`;
  }
  if (/(demo|trial|free|counsel)/.test(q)) {
    return "Yes! We offer free demo classes and a free counselling session. Head to the Contact page or WhatsApp us to book your slot.";
  }
  if (/(hi|hello|hey|good (morning|evening|afternoon))/.test(q)) {
    return "Hi there! 👋 I'm the miytech assistant. Ask me about our courses, fees, internships, placements, timings or how to contact us.";
  }
  if (/(thank|thanks|ok|great|cool)/.test(q)) {
    return "You're welcome! 😊 Anything else you'd like to know about miytech?";
  }
  return "I'm here to help with courses, fees, internships, placements, timings and contact details. For anything specific, tap a quick option below or message us on WhatsApp — our team responds fast!";
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      from: 'bot',
      text: "Hi! 👋 Welcome to miytech — Nandyal's software training institute. How can I help you today?",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(2);

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const userMsg: ChatMessage = { id: idRef.current++, from: 'user', text: clean };
    const botMsg: ChatMessage = { id: idRef.current++, from: 'bot', text: getBotReply(clean) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const whatsappUrl = `https://wa.me/${instituteInfo.contact.whatsapp.replace(/\D/g, '')}?text=Hi%20miytech!%20I%27m%20interested%20in%20your%20courses.%20Please%20share%20more%20details.`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-[92vw] max-w-sm h-[70vh] max-h-[560px] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-border/60 bg-card flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-primary px-4 py-3.5 flex items-center gap-3">
              <span className="relative w-10 h-10 rounded-xl overflow-hidden ring-2 ring-white/20 flex-shrink-0">
                <Image src="/miytech-logo.png" alt="miytech" width={40} height={40} className="object-cover" />
              </span>
              <div className="flex-1 leading-tight">
                <div className="font-bold text-white text-sm flex items-center gap-1.5">
                  miytech Assistant <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="text-[11px] text-white/80 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" /> Online now
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-white/15 flex items-center justify-center text-white transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-background/60">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.from === 'user'
                        ? 'bg-gradient-primary text-white rounded-br-sm'
                        : 'bg-white/5 text-gray-200 border border-border/50 rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick replies */}
            <div className="px-3 pt-2 flex flex-wrap gap-1.5 bg-background/60">
              {quickReplies.map((qr) => (
                <button
                  key={qr}
                  onClick={() => send(qr)}
                  className="px-2.5 py-1 rounded-full border border-primary/40 text-primary text-[11px] hover:bg-primary/10 transition-colors"
                >
                  {qr}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 bg-background/60 flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-white/5 border border-border/60 rounded-xl px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary/60"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-xl bg-gradient-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity flex-shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-[11px] text-muted hover:text-primary py-2 border-t border-border/40 bg-background/60"
            >
              Prefer WhatsApp? Chat with our team →
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/40 text-white"
        aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageSquare className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
