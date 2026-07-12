import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  Facebook,
  ArrowUpRight,
} from 'lucide-react';
import { instituteInfo } from '@/lib/data/institute';
import BrandLogo from '@/components/BrandLogo';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'All Courses', href: '/courses' },
  { name: 'Internships', href: '/internships' },
  { name: 'Training', href: '/training' },
  { name: 'About Us', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact Us', href: '/contact' },
];

const courseLinks = [
  { name: 'MERN Stack Development', href: '/courses/mern-stack' },
  { name: 'Java Spring Boot', href: '/courses/java-spring-boot' },
  { name: 'Agentic AI & Gen AI', href: '/courses/agentic-ai' },
  { name: 'Data Science + AI', href: '/courses/ds-ai' },
  { name: 'AWS DevOps', href: '/courses/aws-devops' },
  { name: 'Data Analytics', href: '/courses/data-analytics' },
];

const socialLinks = [
  { name: 'Instagram', href: instituteInfo.social.instagram, icon: Instagram },
  { name: 'LinkedIn', href: instituteInfo.social.linkedin, icon: Linkedin },
  { name: 'YouTube', href: instituteInfo.social.youtube, icon: Youtube },
  { name: 'Twitter', href: instituteInfo.social.twitter, icon: Twitter },
  { name: 'Facebook', href: instituteInfo.social.facebook, icon: Facebook },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--surface-0)] border-t border-[var(--line)]">
      {/* Main Footer */}
      <div className="container-px py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <BrandLogo markSize={44} textClassName="text-xl" />
            </Link>
            <p className="text-sm text-muted leading-relaxed mb-6">
              A modern software training institute in Nandyal.
              Empowering the next generation of tech professionals with
              real projects, mentorship, and placement support.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-muted hover:text-primary hover:bg-primary/10 hover:-translate-y-0.5 transition-all"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-5 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-primary transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-semibold text-foreground mb-5 text-sm uppercase tracking-wider">
              Courses
            </h3>
            <ul className="space-y-3">
              {courseLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-primary transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Map */}
          <div>
            <h3 className="font-semibold text-foreground mb-5 text-sm uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${instituteInfo.contact.phone.replace(/\D/g, '')}`}
                  className="flex items-start gap-3 text-sm text-muted hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  {instituteInfo.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${instituteInfo.contact.email}`}
                  className="flex items-start gap-3 text-sm text-muted hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  {instituteInfo.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {instituteInfo.address}
              </li>
              <li className="flex items-start gap-3 text-sm text-muted">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {instituteInfo.workingHours}
              </li>
            </ul>
          </div>
        </div>

        {/* Google Map Embed */}
        {instituteInfo.mapEmbedUrl && (
          <div className="mt-16 border-t border-[var(--line)] pt-16">
            <div>
              <h3 className="font-semibold text-foreground mb-6 text-sm uppercase tracking-wider">Find Us</h3>
              <div className="rounded-2xl overflow-hidden border border-border/50 h-64 lg:h-80">
                <iframe
                  src={instituteInfo.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="miytech Location"
                  className="w-full h-full min-h-[256px]"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--line)]">
        <div className="container-px py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>&copy; {new Date().getFullYear()} miytech. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
