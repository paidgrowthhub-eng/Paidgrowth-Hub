"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div
      className={clsx(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={clsx(
            "inline-flex items-center gap-2 text-xs font-display font-bold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 rounded-full border",
            light
              ? "text-brand-black border-brand-black/15 bg-brand-black/5"
              : "text-brand-yellow border-brand-yellow/25 bg-brand-yellow/5"
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
          {eyebrow}
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className={clsx(
          "font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.1]",
          light ? "text-brand-black" : "text-white"
        )}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={clsx(
            "mt-5 text-lg leading-relaxed",
            light ? "text-brand-black/60" : "text-white/60"
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
