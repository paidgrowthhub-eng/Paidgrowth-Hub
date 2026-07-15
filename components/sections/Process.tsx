"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Process() {
  return (
    <section className="relative bg-brand-ink py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-yellow/5 rounded-full blur-[160px]" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Our Process"
          title="A Proven Path From Invisible to In-Demand"
          description="No guesswork. Just a repeatable four-step system refined across hundreds of local business campaigns."
        />

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
          <div className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          {processSteps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative"
            >
              <span className="font-display font-bold text-5xl text-transparent [-webkit-text-stroke:1.5px_#FFC107] block mb-6">
                {step.number}
              </span>
              <h3 className="font-display font-semibold text-xl text-white mb-3">{step.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
