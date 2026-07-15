"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative bg-white py-24 lg:py-32">
      <Container className="max-w-4xl">
        <SectionHeading
          eyebrow="FAQs"
          title="Questions? We've Got Answers."
          description="Everything you need to know before booking your free consultation."
          light
        />

        <div className="mt-14 divide-y divide-brand-black/10 border-y border-brand-black/10">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display font-semibold text-lg text-brand-black">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-brand-black/5 text-brand-black transition-transform duration-300 ${
                      isOpen ? "rotate-45 bg-brand-yellow" : ""
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-brand-black/55 leading-relaxed max-w-2xl">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
