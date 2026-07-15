"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/lib/data";

const countries = ["United Kingdom", "United States", "Australia", "Canada", "Other"];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => setStatus("success"), 1200);
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center text-center py-16 px-6 rounded-3xl border border-brand-yellow/20 bg-brand-yellow/5"
      >
        <span className="flex items-center justify-center w-16 h-16 rounded-full bg-brand-yellow/15 text-brand-yellow mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </span>
        <h3 className="font-display font-bold text-2xl text-white mb-3">Request Received!</h3>
        <p className="text-white/55 max-w-sm">
          Thanks for reaching out. A member of our team will contact you within one business day to
          schedule your free consultation.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5" noValidate>
      <div className="sm:col-span-1">
        <label htmlFor="fullName" className="block text-xs font-semibold text-white/60 mb-2">
          Full Name *
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 text-sm focus:border-brand-yellow outline-none transition-colors"
          placeholder="John Smith"
        />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="business" className="block text-xs font-semibold text-white/60 mb-2">
          Business Name *
        </label>
        <input
          id="business"
          name="business"
          type="text"
          required
          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 text-sm focus:border-brand-yellow outline-none transition-colors"
          placeholder="Smith Plumbing Co."
        />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="email" className="block text-xs font-semibold text-white/60 mb-2">
          Email Address *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 text-sm focus:border-brand-yellow outline-none transition-colors"
          placeholder="john@smithplumbing.com"
        />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="phone" className="block text-xs font-semibold text-white/60 mb-2">
          Phone Number *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 text-sm focus:border-brand-yellow outline-none transition-colors"
          placeholder="+1 (555) 000-0000"
        />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="country" className="block text-xs font-semibold text-white/60 mb-2">
          Country *
        </label>
        <select
          id="country"
          name="country"
          required
          defaultValue=""
          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-brand-yellow outline-none transition-colors appearance-none"
        >
          <option value="" disabled className="bg-brand-black">
            Select your country
          </option>
          {countries.map((c) => (
            <option key={c} value={c} className="bg-brand-black">
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="service" className="block text-xs font-semibold text-white/60 mb-2">
          Service Interested In *
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-brand-yellow outline-none transition-colors appearance-none"
        >
          <option value="" disabled className="bg-brand-black">
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.title} className="bg-brand-black">
              {s.title}
            </option>
          ))}
          <option value="Not Sure Yet" className="bg-brand-black">
            Not Sure Yet
          </option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="block text-xs font-semibold text-white/60 mb-2">
          Tell Us About Your Business
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 text-sm focus:border-brand-yellow outline-none transition-colors resize-none"
          placeholder="What's your biggest challenge getting new customers right now?"
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-yellow text-brand-black font-display font-semibold hover:bg-brand-yellow-light hover:shadow-[0_0_35px_rgba(255,193,7,0.45)] transition-all duration-300 disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4.5 h-4.5 animate-spin" /> Submitting...
            </>
          ) : (
            "Book My Free Consultation"
          )}
        </button>
        <p className="mt-3 text-xs text-white/35">
          By submitting, you agree to be contacted by Paid Growth Hub. We respect your privacy — no spam, ever.
        </p>
      </div>
    </form>
  );
}
