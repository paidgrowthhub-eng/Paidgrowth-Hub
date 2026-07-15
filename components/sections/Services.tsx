"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { iconMap } from "@/lib/icon-map";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function Services() {
  return (
    <section className="relative bg-brand-ink py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="A Complete Growth System for Local Businesses"
          description="Every service is designed to work together — driving more visibility, more calls and more paying customers to your business."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group relative rounded-3xl border border-white/8 bg-white/[0.02] p-7 hover:border-brand-yellow/30 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-yellow/10 text-brand-yellow group-hover:bg-brand-yellow group-hover:text-brand-black transition-all duration-300">
                    {Icon && <Icon className="w-5.5 h-5.5" />}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-brand-yellow group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white mb-2 leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed mb-5">{service.shortDescription}</p>
                <Link
                  href={service.href}
                  className="text-sm font-display font-semibold text-brand-yellow inline-flex items-center gap-1.5"
                >
                  Learn More
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center">
          <Button href="/services" variant="outline" size="md">
            View All Services
          </Button>
        </div>
      </Container>
    </section>
  );
}
