"use client";

import { motion } from "framer-motion";
import { Star, Phone, TrendingUp, MapPin, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const trustedIndustries = [
  "Dental Clinics",
  "Roofing & Trades",
  "Law Firms",
  "Real Estate",
  "Med Spas",
  "HVAC & Plumbing",
  "Auto Repair",
  "Restaurants",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-ink pt-40 pb-24 lg:pt-48 lg:pb-32">
      {/* Background grid + glow */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_20%,transparent_100%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-brand-yellow/10 rounded-full blur-[160px]" />

      <Container className="relative">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-xs font-display font-semibold tracking-wide text-white/80"
            >
              <span className="flex -space-x-1.5">
                {[1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="w-5 h-5 rounded-full bg-brand-yellow border-2 border-brand-ink"
                  />
                ))}
              </span>
              Trusted by 310+ local businesses across UK, USA, AU & CA
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-bold text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-[4rem] tracking-tight text-white"
            >
              Helping Local Businesses Get More{" "}
              <span className="text-gradient-yellow">Calls, Leads</span> &amp; Customers.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-7 text-lg text-white/60 leading-relaxed max-w-xl"
            >
              Paid Growth Hub is a premium digital marketing agency built exclusively for small
              and local businesses. We combine Google Business Profile Optimization, Local SEO,
              paid ads and high-converting websites into one predictable growth system.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <Button href="/contact" size="lg">
                Book a Free Consultation
              </Button>
              <Button href="/contact" variant="outline" size="lg" icon={false}>
                Get Free GBP Audit
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 flex items-center gap-6 flex-wrap"
            >
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
                ))}
                <span className="ml-1.5 text-sm text-white/70 font-medium">4.9/5 average rating</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/15" />
              <span className="text-sm text-white/50">No long-term contracts</span>
            </motion.div>
          </div>

          {/* Right: signature visual — live growth card stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[440px] sm:h-[500px] hidden md:block"
          >
            {/* Main map card */}
            <div className="absolute top-0 right-0 w-[320px] glass rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <span className="flex items-center gap-1.5 text-xs font-display font-bold text-brand-yellow uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" /> Google Map Pack
                </span>
                <span className="text-[10px] px-2 py-1 rounded-full bg-brand-yellow/15 text-brand-yellow font-semibold">
                  LIVE
                </span>
              </div>
              {["Coastal Plumbing Co.", "Peak Dental Clinic", "Bloom Aesthetics"].map((name, i) => (
                <div
                  key={name}
                  className={`flex items-center gap-3 py-2.5 ${i === 0 ? "opacity-100" : "opacity-40"}`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                      i === 0 ? "bg-brand-yellow text-brand-black" : "bg-white/10 text-white/60"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{name}</p>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-2.5 h-2.5 fill-brand-yellow text-brand-yellow" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating call card */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-6 left-0 w-[240px] glass rounded-2xl p-5 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="relative flex items-center justify-center w-10 h-10 rounded-full bg-brand-yellow">
                  <Phone className="w-4.5 h-4.5 text-brand-black" />
                  <span className="absolute inset-0 rounded-full bg-brand-yellow animate-pulse-ring" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">New Call</p>
                  <p className="text-[11px] text-white/50">from Google Business Profile</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-green-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> Answered in 4 seconds
              </div>
            </motion.div>

            {/* Floating growth stat */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/2 -translate-y-1/2 left-6 sm:left-12 w-[190px] glass rounded-2xl p-5 shadow-2xl"
            >
              <TrendingUp className="w-5 h-5 text-brand-yellow mb-2" />
              <p className="font-display font-bold text-2xl text-white">+187%</p>
              <p className="text-[11px] text-white/50">Avg. increase in calls</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Industry marquee */}
        <div className="mt-24 pt-10 border-t border-white/5">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-white/35 font-display font-semibold mb-6">
            Trusted by local businesses in
          </p>
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex gap-14 animate-marquee whitespace-nowrap">
              {[...trustedIndustries, ...trustedIndustries].map((item, i) => (
                <span key={i} className="text-white/40 font-display font-semibold text-lg shrink-0">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
