"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section className="relative bg-brand-black py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row items-center justify-between gap-8 rounded-3xl border border-white/8 bg-white/[0.02] px-8 py-10 sm:px-12"
        >
          <div className="text-center lg:text-left">
            <h3 className="font-display font-bold text-2xl text-white mb-2">
              Get Local Marketing Tips in Your Inbox
            </h3>
            <p className="text-white/50 text-sm max-w-md">
              Join 4,000+ local business owners getting practical growth tips — no spam, unsubscribe anytime.
            </p>
          </div>

          {submitted ? (
            <div className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-yellow/15 text-brand-yellow font-display font-semibold text-sm shrink-0">
              <CheckCircle2 className="w-4.5 h-4.5" /> You&apos;re subscribed!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-3 shrink-0">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@business.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 min-w-0 px-5 py-3.5 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-white/30 text-sm focus:border-brand-yellow outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="btn-shine flex items-center justify-center w-12 h-12 rounded-full bg-brand-yellow text-brand-black shrink-0 hover:bg-brand-yellow-light transition-colors"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
