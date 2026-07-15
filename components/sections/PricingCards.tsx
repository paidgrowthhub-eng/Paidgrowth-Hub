"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { pricingPlans } from "@/lib/data";
import Button from "@/components/ui/Button";

export default function PricingCards() {
  return (
    <div className="grid lg:grid-cols-3 gap-6 items-start">
      {pricingPlans.map((plan, i) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className={`relative rounded-3xl p-8 flex flex-col h-full ${
            plan.popular
              ? "bg-brand-yellow text-brand-black shadow-[0_25px_60px_-15px_rgba(255,193,7,0.4)] lg:-translate-y-4"
              : "bg-white/[0.02] border border-white/8 text-white"
          }`}
        >
          {plan.popular && (
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-black text-brand-yellow text-xs font-display font-bold uppercase tracking-wider">
              <Star className="w-3 h-3 fill-brand-yellow" /> Most Popular
            </span>
          )}
          <h3 className="font-display font-bold text-xl mb-2">{plan.name}</h3>
          <p className={`text-sm mb-6 ${plan.popular ? "text-brand-black/70" : "text-white/50"}`}>
            {plan.description}
          </p>
          <div className="flex items-end gap-1.5 mb-8">
            <span className="font-display font-bold text-4xl">{plan.price}</span>
            <span className={`text-sm mb-1.5 ${plan.popular ? "text-brand-black/60" : "text-white/40"}`}>
              {plan.period}
            </span>
          </div>
          <ul className="flex-1 space-y-3.5 mb-8">
            {plan.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <Check
                  className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                    plan.popular ? "text-brand-black" : "text-brand-yellow"
                  }`}
                />
                <span className={plan.popular ? "text-brand-black/85" : "text-white/70"}>{f}</span>
              </li>
            ))}
          </ul>
          <Button
            href="/contact"
            variant={plan.popular ? "secondary" : "outline"}
            className="w-full justify-center"
            icon={false}
          >
            {plan.cta}
          </Button>
        </motion.div>
      ))}
    </div>
  );
}
