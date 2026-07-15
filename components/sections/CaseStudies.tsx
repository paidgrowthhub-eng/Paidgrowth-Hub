"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { caseStudies } from "@/lib/data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function CaseStudies({ limit = 3 }: { limit?: number }) {
  return (
    <section className="relative bg-brand-ink py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Case Studies"
          title="Real Businesses. Real Growth."
          description="A look at how we've helped local businesses across the UK, USA, Australia and Canada turn visibility into revenue."
        />

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          {caseStudies.slice(0, limit).map((cs, i) => (
            <motion.div
              key={cs.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-3xl overflow-hidden border border-white/8 bg-white/[0.02] hover:border-brand-yellow/30 transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={cs.image}
                  alt={`${cs.client} — ${cs.industry} case study`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/10 to-transparent" />
                <span className="absolute top-4 left-4 text-[11px] font-display font-semibold px-3 py-1 rounded-full bg-brand-yellow text-brand-black">
                  {cs.industry}
                </span>
              </div>
              <div className="p-7">
                <p className="flex items-center gap-1.5 text-xs text-white/40 mb-2">
                  <MapPin className="w-3 h-3" /> {cs.location}
                </p>
                <h3 className="font-display font-semibold text-xl text-white mb-3">{cs.client}</h3>
                <p className="text-sm text-brand-yellow font-medium mb-5">{cs.result}</p>
                <div className="grid grid-cols-3 gap-2 mb-6 pt-5 border-t border-white/8">
                  {[cs.metric1, cs.metric2, cs.metric3].map((m) => (
                    <div key={m.label}>
                      <p className="font-display font-bold text-lg text-white">{m.value}</p>
                      <p className="text-[10px] text-white/40 leading-tight mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href={`/case-studies#${cs.slug}`}
                  className="text-sm font-display font-semibold text-white inline-flex items-center gap-1.5 group-hover:text-brand-yellow transition-colors"
                >
                  Read Case Study <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {limit < caseStudies.length && (
          <div className="mt-14 flex justify-center">
            <Button href="/case-studies" variant="outline">
              View All Case Studies
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
