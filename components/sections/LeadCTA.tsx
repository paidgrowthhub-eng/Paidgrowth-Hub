"use client";

import { motion } from "framer-motion";
import { PhoneCall, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function LeadCTA() {
  return (
    <section className="relative bg-brand-ink py-24 lg:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-brand-yellow px-8 py-16 sm:px-16 sm:py-20 text-center"
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-brand-black/10 blur-3xl" />

          <span className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-black/10 text-brand-black text-xs font-display font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Limited Free Audits This Month
          </span>

          <h2 className="relative font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-black max-w-2xl mx-auto leading-tight">
            Ready to Get More Calls, Leads &amp; Customers?
          </h2>
          <p className="relative mt-5 text-brand-black/70 max-w-xl mx-auto text-lg">
            Book your free, no-obligation growth consultation with our team and get a custom
            roadmap for your business — plus a free Google Business Profile audit.
          </p>

          <div className="relative mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="secondary" size="lg">
              <PhoneCall className="w-4.5 h-4.5" /> Book a Free Consultation
            </Button>
            <Button href="/contact" variant="ghost" size="lg" icon={false} className="!text-brand-black underline underline-offset-4 hover:!text-brand-black/70">
              Get Free GBP Audit
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
