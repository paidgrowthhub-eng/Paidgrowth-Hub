import { Metadata } from "next";
import { MapPin, Star, Camera, MessageSquare, BarChart3, ShieldCheck, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Testimonials from "@/components/sections/Testimonials";
import LeadCTA from "@/components/sections/LeadCTA";
import { buildMetadata, breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Google Business Profile Optimization Services",
  description:
    "Rank higher in the Google Map Pack with expert Google Business Profile Optimization. Get more calls, direction requests and bookings from local searches.",
  path: "/services/google-business-profile-optimization",
  keywords: ["Google Business Profile optimization", "GBP optimization", "Google Maps ranking", "map pack SEO"],
});

const included = [
  { icon: MapPin, title: "Full Profile Setup & Verification", desc: "We claim, verify and completely build out your profile with accurate, keyword-rich information." },
  { icon: Star, title: "Category & Service Optimization", desc: "Strategic primary and secondary categories that align exactly with how customers search." },
  { icon: Camera, title: "Photo & Video Optimization", desc: "Professional imagery uploaded and optimized to build trust and boost engagement signals." },
  { icon: MessageSquare, title: "Review Generation Strategy", desc: "An ethical, automated system to consistently generate authentic 5-star reviews." },
  { icon: BarChart3, title: "Posts & Q&A Management", desc: "Regular Google Posts and proactive Q&A management to keep your profile active and engaging." },
  { icon: ShieldCheck, title: "Map Pack Rank Tracking", desc: "Monthly tracking and reporting on your visibility for your most important local keywords." },
];

const faqItems = [
  { question: "What is Google Business Profile Optimization?", answer: "It's the process of fully optimizing your free Google listing — including categories, descriptions, photos, posts and reviews — so your business ranks higher in the Google Map Pack and local search results." },
  { question: "How long does it take to see results?", answer: "Most clients see improved visibility within 30-60 days, with significant Map Pack ranking improvements typically occurring within 90 days depending on competition in your area." },
  { question: "Do I need a physical storefront to benefit?", answer: "No. Service-area businesses without a public storefront can still fully benefit from GBP optimization — we'll configure your profile correctly for your business type." },
  { question: "Will this help even if I already have a Google listing?", answer: "Yes. Most businesses we work with already have a listing — it's just incomplete or poorly optimized. We conduct a full audit and rebuild it for maximum visibility." },
];

export default function GBPPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Google Business Profile Optimization", path: "/services/google-business-profile-optimization" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Google Business Profile Optimization", metadata.description as string, "/services/google-business-profile-optimization")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqItems)) }} />

      <section className="relative bg-brand-ink pt-40 pb-24 overflow-hidden">
        <div className="absolute -top-40 right-0 w-[700px] h-[700px] bg-brand-yellow/10 rounded-full blur-[160px]" />
        <Container className="relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-display font-semibold tracking-wide text-brand-yellow">
                <MapPin className="w-3.5 h-3.5" /> Google Business Profile Optimization
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.1] text-white mb-6">
                Show Up First When Local Customers Search for You
              </h1>
              <p className="text-lg text-white/60 leading-relaxed mb-8">
                Your Google Business Profile is the single most important piece of local real
                estate you own. We optimize every element to help you rank in the coveted Map
                Pack — turning searches into calls, direction requests and bookings.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact" size="lg">Book a Free Consultation</Button>
                <Button href="/contact" variant="outline" size="lg" icon={false}>Get Free GBP Audit</Button>
              </div>
            </div>
            <div className="glass rounded-3xl p-8">
              <p className="text-xs font-display font-bold text-brand-yellow uppercase tracking-wider mb-6">Why It Matters</p>
              <div className="space-y-5">
                {[
                  ["46%", "of all Google searches have local intent"],
                  ["76%", "of local searches result in a call or visit within 24 hours"],
                  ["#1-3", "Map Pack spots get 70% of local clicks"],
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
          <SectionHeading eyebrow="What's Included" title="A Complete Google Business Profile Overhaul" light />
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
