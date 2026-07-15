"use client";

import { motion } from "framer-motion";
import { whyChooseUs } from "@/lib/data";
import { iconMap } from "@/lib/icon-map";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function WhyChooseUs() {
  return (
    <section className="relative bg-white py-24 lg:py-32 noise-overlay">
      <Container>
        <SectionHeading
          eyebrow="Why Paid Growth Hub"
          title="Marketing Built for Local Businesses — Not Fortune 500 Brands"
          description="We turned down the agency playbook of vanity metrics and confusing reports. Here's what makes working with us different."
          light
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="p-8 rounded-3xl border border-brand-black/8 hover:border-brand-yellow/50 hover:shadow-[0_20px_50px_-15px_rgba(255,193,7,0.35)] transition-all duration-300 bg-white"
              >
                <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-black text-brand-yellow mb-6">
                  {Icon && <Icon className="w-5.5 h-5.5" />}
                </span>
                <h3 className="font-display font-semibold text-lg text-brand-black mb-2.5">{item.title}</h3>
                <p className="text-sm text-brand-black/55 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
