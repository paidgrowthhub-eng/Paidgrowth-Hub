"use client";

import { motion } from "framer-motion";
import { Phone, TrendingUp, Star, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const results = [
  {
    icon: Phone,
    metric: "3.2x",
    label: "More Inbound Calls",
    description: "Average call volume increase within the first 90 days of working together.",
  },
  {
    icon: TrendingUp,
    metric: "68%",
    label: "Lower Cost Per Lead",
    description: "Average reduction in cost per lead across Google & Facebook Ads campaigns.",
  },
  {
    icon: Star,
    metric: "4.9★",
    label: "Average Client Rating",
    description: "Boosted through our proven, ethical review generation strategy.",
  },
  {
    icon: Users,
    metric: "94%",
    label: "Client Retention Rate",
    description: "Businesses that stay with us month after month because of consistent results.",
  },
];

export default function ClientResults() {
  return (
    <section className="relative bg-brand-black py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Client Results"
          title="The Numbers Behind the Growth"
          description="These aren't projections — they're the average results our local business clients experience."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {results.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-8 rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/8 overflow-hidden"
            >
              <r.icon className="w-6 h-6 text-brand-yellow mb-5" />
              <p className="font-display font-bold text-4xl text-white mb-2">{r.metric}</p>
              <p className="font-display font-semibold text-sm text-brand-yellow mb-3">{r.label}</p>
              <p className="text-sm text-white/45 leading-relaxed">{r.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
