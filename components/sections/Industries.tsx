"use client";

import { motion } from "framer-motion";
import { industries } from "@/lib/data";
import { iconMap } from "@/lib/icon-map";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Industries() {
  return (
    <section className="relative bg-white py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Specialized Strategies for Every Local Industry"
          description="Local search behavior varies by industry — so our strategies do too. Here are a few of the sectors we specialize in."
          light
        />

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {industries.map((industry, i) => {
            const Icon = iconMap[industry.icon];
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 5) * 0.07 }}
                className="group flex flex-col items-center text-center gap-4 p-7 rounded-3xl border border-brand-black/8 hover:border-brand-yellow hover:bg-brand-black transition-all duration-300"
              >
                <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-black/5 text-brand-black group-hover:bg-brand-yellow group-hover:text-brand-black transition-all duration-300">
                  {Icon && <Icon className="w-5.5 h-5.5" />}
                </span>
                <span className="text-sm font-display font-semibold text-brand-black group-hover:text-white transition-colors duration-300">
                  {industry.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
