"use client";

import { motion } from "framer-motion";
import { Globe2 } from "lucide-react";

const regions = [
  { name: "United Kingdom", cities: "London · Manchester · Birmingham" },
  { name: "United States", cities: "Austin · Miami · New York" },
  { name: "Australia", cities: "Sydney · Brisbane · Melbourne" },
  { name: "Canada", cities: "Toronto · Vancouver · Calgary" },
];

export default function GoogleMap() {
  return (
    <div className="grid lg:grid-cols-2 gap-6 items-stretch">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative rounded-3xl overflow-hidden border border-white/8 min-h-[340px]"
      >
        <iframe
          title="Paid Growth Hub service areas map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158000!2d-30!3d40!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDAwJzAwLjAiTiAzMMKwMDAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1700000000000"
          className="absolute inset-0 w-full h-full grayscale contrast-125 opacity-80"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-brand-ink/60 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-white/8 bg-white/[0.02] p-8 flex flex-col justify-center"
      >
        <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-yellow/10 text-brand-yellow mb-6">
          <Globe2 className="w-5.5 h-5.5" />
        </span>
        <h3 className="font-display font-bold text-2xl text-white mb-3">
          Proudly Serving Local Businesses Across Four Countries
        </h3>
        <p className="text-white/50 mb-8 leading-relaxed">
          We&apos;re a fully remote agency built to serve local businesses wherever they are — with strategies
          tailored to each region&apos;s local search behavior.
        </p>
        <div className="grid grid-cols-2 gap-5">
          {regions.map((r) => (
            <div key={r.name}>
              <p className="font-display font-semibold text-white text-sm mb-1">{r.name}</p>
              <p className="text-xs text-white/40 leading-relaxed">{r.cities}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
