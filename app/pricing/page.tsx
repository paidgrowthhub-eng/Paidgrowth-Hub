import { Metadata } from "next";
import { Check, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import PricingCards from "@/components/sections/PricingCards";
import FAQs from "@/components/sections/FAQs";
import LeadCTA from "@/components/sections/LeadCTA";
import { websitePricingAddOn } from "@/lib/data";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pricing — Digital Marketing Plans for Local Businesses",
  description:
    "Transparent, month-to-month pricing for local business marketing. Compare our Starter, Growth and Domination plans — no long-term contracts required.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])) }} />

      <section className="relative bg-brand-ink pt-40 pb-20 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-yellow/10 rounded-full blur-[160px]" />
        <Container className="relative text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-display font-semibold tracking-wide text-white/80">
            Pricing
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white max-w-3xl mx-auto">
            Simple, Transparent Pricing. No Surprises.
          </h1>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Month-to-month plans built for local businesses — with no long-term contracts and no
            hidden fees. Every plan starts with a free consultation to find the right fit.
          </p>
        </Container>
      </section>

      <section className="relative bg-brand-ink pb-24 lg:pb-32">
        <Container>
          <PricingCards />

          <div className="mt-10 flex items-center justify-center gap-2.5 text-sm text-white/45">
            <Sparkles className="w-4 h-4 text-brand-yellow" />
            All plans include a free Google Business Profile audit before you commit.
          </div>
        </Container>
      </section>

      {/* Website add-on */}
      <section className="relative bg-brand-black py-20">
        <Container>
          <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-10 sm:p-14 grid lg:grid-cols-[1fr_auto] gap-10 items-center">
            <div>
              <p className="text-xs font-display font-bold text-brand-yellow uppercase tracking-wider mb-3">
                One-Time Add-On
              </p>
              <h2 className="font-display font-bold text-3xl text-white mb-4">{websitePricingAddOn.name}</h2>
              <p className="text-white/55 leading-relaxed max-w-xl">{websitePricingAddOn.description}</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {["Custom design", "Mobile-optimized", "SEO-ready", "3-4 week delivery"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/50">
                    <Check className="w-4 h-4 text-brand-yellow" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center lg:text-right">
              <p className="font-display font-bold text-4xl text-white mb-4">{websitePricingAddOn.price}</p>
              <Button href="/contact" size="md">Get Started</Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-brand-ink py-24 lg:py-32">
        <Container className="max-w-2xl text-center">
          <SectionHeading
            eyebrow="Not Sure Which Plan Fits?"
            title="Let's Talk About Your Goals First"
            description="Every business is different. Book a free consultation and we'll recommend the right plan and budget for your specific goals — no pressure, no obligation."
          />
          <div className="mt-10 flex justify-center">
            <Button href="/contact" size="lg">Book a Free Consultation</Button>
          </div>
        </Container>
      </section>

      <FAQs />
      <LeadCTA />
    </>
  );
}
