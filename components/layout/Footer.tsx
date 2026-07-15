import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig, services } from "@/lib/data";

const socials = [
  { icon: Facebook, href: "https://facebook.com/paidgrowthhub", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com/paidgrowthhub", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/company/paidgrowthhub", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/paidgrowthhub", label: "Twitter / X" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-brand-ink border-t border-white/5 noise-overlay">
      <div className="max-w-8xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-6 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-yellow font-display font-black text-brand-black text-lg">
                PG
              </span>
              <span className="font-display font-bold text-xl text-white">Paid Growth Hub</span>
            </Link>
            <p className="text-white/50 leading-relaxed max-w-sm mb-6">
              {siteConfig.tagline} We help local businesses across the UK, USA, Australia and Canada win more
              customers online — founded and led by {siteConfig.owner}.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-brand-black hover:bg-brand-yellow hover:border-brand-yellow transition-all duration-300"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5 text-sm uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-3">
              {navLinks
                .filter((l) => !l.children)
                .map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/50 hover:text-brand-yellow transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/services" className="text-white/50 hover:text-brand-yellow transition-colors text-sm">
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5 text-sm uppercase tracking-wider">
              Services
            </h3>
            <ul className="space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} className="text-white/50 hover:text-brand-yellow transition-colors text-sm">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5 text-sm uppercase tracking-wider">
              Get In Touch
            </h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="flex items-start gap-3 text-white/50 hover:text-brand-yellow transition-colors text-sm">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-brand-yellow" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-3 text-white/50 hover:text-brand-yellow transition-colors text-sm">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-brand-yellow" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/50 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-yellow" />
                {siteConfig.address}
              </li>
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 mt-6 text-sm font-display font-semibold text-brand-yellow hover:gap-2.5 transition-all"
            >
              Book a Free Consultation <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-white/35">
          <p>© {year} Paid Growth Hub. All rights reserved. Founded by {siteConfig.owner}.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white/60">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-white/60">Terms of Service</Link>
            <Link href="/contact" className="hover:text-white/60">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
