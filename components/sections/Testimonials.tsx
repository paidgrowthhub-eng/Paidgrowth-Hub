"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  return (
    <section className="relative bg-brand-ink py-24 lg:py-32 overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="Client Testimonials"
          title="Don't Just Take Our Word For It"
          description="Here's what local business owners across the UK, USA, Australia and Canada say about working with us."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="relative p-8 rounded-3xl border border-white/8 bg-white/[0.02] hover:border-brand-yellow/25 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-brand-yellow/20 mb-4" />
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-brand-yellow text-brand-yellow" />
                ))}
              </div>
              <p className="text-white/70 leading-relaxed mb-6 text-[15px]">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-5 border-t border-white/8">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-yellow/15 text-brand-yellow font-display font-bold text-sm shrink-0">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{t.name}</p>
                  <p className="text-xs text-white/40 truncate">{t.business} · {t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
