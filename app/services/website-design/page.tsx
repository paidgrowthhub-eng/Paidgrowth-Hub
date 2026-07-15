import { Metadata } from "next";
import { LayoutTemplate, Zap, Smartphone, MousePointerClick, Search, Headset, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Testimonials from "@/components/sections/Testimonials";
import LeadCTA from "@/components/sections/LeadCTA";
import { buildMetadata, breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Website Design & Development for Local Businesses",
  description:
    "Premium, mobile-first, conversion-focused website design and development built to turn visitors into booked calls and paying customers — launched in 3-4 weeks.",
  path: "/services/website-design",
  keywords: ["website design agency", "local business website", "conversion-focused web design", "fast website development"],
});

const included = [
  { icon: LayoutTemplate, title: "Custom Conversion-Focused Design", desc: "A premium, on-brand design built around one goal: turning visitors into leads." },
  { icon: Zap, title: "Lightning-Fast Performance", desc: "Optimized for Core Web Vitals so your site loads in under two seconds, every time." },
  { icon: Smartphone, title: "Mobile-First Responsive Build", desc: "Flawless on every device — because most of your customers will find you on their phone." },
  { icon: MousePointerClick, title: "Strategic Lead Capture", desc: "Forms, click-to-call buttons and CTAs placed exactly where they convert best." },
  { icon: Search, title: "SEO-Ready Structure", desc: "Built with clean code and proper technical structure so your site is ready to rank." },
  { icon: Headset, title: "Ongoing Support & Hosting", desc: "Reliable hosting and support so your site stays fast, secure and up to date." },
];

const faqItems = [
  { question: "How long does it take to build a new website?", answer: "Most local business websites are designed, built and launched within 3-4 weeks, depending on the scope of the project and how quickly we receive your content and feedback." },
  { question: "Will my new website be mobile-friendly?", answer: "Yes — every website we build is designed mobile-first and tested across phones, tablets and desktops to ensure a flawless experience on every device." },
  { question: "Do you also handle hosting and maintenance?", answer: "Yes. We offer ongoing hosting, security updates and technical support so you never have to worry about your website going down or falling behind." },
  { question: "Can you redesign my existing website instead of starting from scratch?", answer: "Absolutely. During your free consultation, we'll assess whether your current site needs a full rebuild or targeted improvements, and recommend the most cost-effective path forward." },
];

export default function WebsiteDesignPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Website Design", path: "/services/website-design" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Website Design & Development", metadata.description as string, "/services/website-design")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqItems)) }} />

      <section className="relative bg-brand-ink pt-40 pb-24 overflow-hidden">
        <div className="absolute -top-40 right-0 w-[700px] h-[700px] bg-brand-yellow/10 rounded-full blur-[160px]" />
        <Container className="relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-display font-semibold tracking-wide text-brand-yellow">
                <LayoutTemplate className="w-3.5 h-3.5" /> Website Design & Development
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.1] text-white mb-6">
                A Website Built to Convert Visitors Into Customers
              </h1>
              <p className="text-lg text-white/60 leading-relaxed mb-8">
                Your website is often the first impression a customer has of your business. We
                design and build premium, fast-loading websites engineered around one goal: turning
                clicks into booked calls and paying customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact" size="lg">Book a Free Consultation</Button>
                <Button href="/pricing" variant="outline" size="lg" icon={false}>View Pricing</Button>
              </div>
            </div>
            <div className="glass rounded-3xl p-8">
              <p className="text-xs font-display font-bold text-brand-yellow uppercase tracking-wider mb-6">Why Speed Matters</p>
              <div className="space-y-5">
                {[
                  ["53%", "of visitors leave a site that takes over 3 seconds to load"],
                  ["<2s", "Our average website load time"],
                  ["3-4wk", "Typical design-to-launch timeline"],
                ].map(([stat, label]) => (
                  <div key={label} className="flex items-center gap-4">
                    <span className="font-display font-bold text-2xl text-white shrink-0 w-16">{stat}</span>
                    <span className="text-sm text-white/55">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-white py-24 lg:py-32">
        <Container>
          <SectionHeading eyebrow="What's Included" title="Everything You Need for a High-Converting Website" light />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {included.map((item) => (
              <div key={item.title} className="p-8 rounded-3xl border border-brand-black/8">
                <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-black text-brand-yellow mb-6">
                  <item.icon className="w-5.5 h-5.5" />
                </span>
                <h3 className="font-display font-semibold text-lg text-brand-black mb-2.5">{item.title}</h3>
                <p className="text-sm text-brand-black/55 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative bg-brand-ink py-24 lg:py-32">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="FAQs" title="Common Questions" />
          <div className="mt-14 space-y-8">
            {faqItems.map((f) => (
              <div key={f.question} className="pb-8 border-b border-white/8 last:border-0">
                <h3 className="font-display font-semibold text-lg text-white mb-2.5 flex items-start gap-2">
                  <Check className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" /> {f.question}
                </h3>
                <p className="text-white/55 leading-relaxed pl-7">{f.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Testimonials />
      <LeadCTA />
    </>
  );
}
