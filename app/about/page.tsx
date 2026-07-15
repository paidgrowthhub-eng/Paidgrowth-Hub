import { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Target, Eye, Heart } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import LeadCTA from "@/components/sections/LeadCTA";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Meet Paid Growth Hub — a digital marketing agency founded by Rai Tayyab, dedicated exclusively to helping local businesses in the UK, USA, Australia & Canada get more calls and customers.",
  path: "/about",
});

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To give local businesses the same marketing firepower as national brands — without the agency bloat, jargon or wasted ad spend.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "A world where the best local business wins — not just the one with the biggest marketing budget, but the one with the smartest strategy.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "Transparency, accountability and real results. We measure success the same way you do: by calls, leads and revenue.",
  },
];

const milestones = [
  { year: "Year 1", event: "Founded by Rai Tayyab with a single mission: help local businesses win online." },
  { year: "Year 2", event: "Expanded services to include full-funnel paid advertising and website design." },
  { year: "Year 3", event: "Crossed 200+ local business clients across the UK, USA, Australia and Canada." },
  { year: "Today", event: "A full-service growth partner trusted by 310+ local businesses worldwide." },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])),
        }}
      />

      {/* Hero */}
      <section className="relative bg-brand-ink pt-40 pb-20 overflow-hidden">
        <div className="absolute -top-40 right-0 w-[700px] h-[700px] bg-brand-yellow/10 rounded-full blur-[160px]" />
        <Container className="relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-display font-semibold tracking-wide text-white/80">
                About Paid Growth Hub
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] text-white mb-6">
                We Exist to Help Local Businesses Win Online
              </h1>
              <p className="text-lg text-white/60 leading-relaxed mb-8">
                Paid Growth Hub was founded on a simple belief: local businesses deserve marketing
                that actually works — built by people who understand what it takes to run one, not
                agencies chasing vanity metrics.
              </p>
              <Button href="/contact" size="lg">
                Book a Free Consultation
              </Button>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop"
                  alt="Rai Tayyab, Founder of Paid Growth Hub, reviewing marketing performance data"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-5 shadow-2xl">
                <p className="font-display font-bold text-white text-lg">Rai Tayyab</p>
                <p className="text-xs text-white/50">Founder &amp; CEO, Paid Growth Hub</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Stats />

      {/* Story */}
      <section className="relative bg-brand-ink py-24 lg:py-32">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="Our Story" title="Built By Someone Who Understands Local Business" />
          <div className="mt-10 space-y-6 text-white/60 leading-relaxed text-lg">
            <p>
              {siteConfig.owner} founded Paid Growth Hub after watching too many talented local
              business owners lose customers to competitors — not because their service was worse,
              but because they were invisible on Google.
            </p>
            <p>
              What started as helping a handful of local businesses fix their Google Business
              Profiles quickly grew into a full-service growth agency, built around one core
              philosophy: local businesses don&apos;t need more marketing noise — they need more
              phone calls.
            </p>
            <p>
              Today, Paid Growth Hub works exclusively with small and local businesses across the
              United Kingdom, United States, Australia and Canada, combining Google Business Profile
              Optimization, Local SEO, paid advertising and premium website design into one
              predictable growth system.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission / Vision / Values */}
      <section className="relative bg-white py-24 lg:py-32">
        <Container>
          <SectionHeading eyebrow="What Drives Us" title="Mission, Vision & Values" light />
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="p-8 rounded-3xl border border-brand-black/8 bg-white">
                <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-black text-brand-yellow mb-6">
                  <v.icon className="w-5.5 h-5.5" />
                </span>
                <h3 className="font-display font-semibold text-xl text-brand-black mb-3">{v.title}</h3>
                <p className="text-brand-black/55 leading-relaxed text-sm">{v.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Milestones */}
      <section className="relative bg-brand-ink py-24 lg:py-32">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Our Journey" title="Growing Alongside Our Clients" />
          <div className="mt-16 space-y-0">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6 pb-10 last:pb-0 relative">
                {i !== milestones.length - 1 && (
                  <span className="absolute left-[7px] top-6 bottom-0 w-px bg-white/10" />
                )}
                <span className="shrink-0 w-4 h-4 rounded-full bg-brand-yellow mt-1.5 relative z-10" />
                <div>
                  <p className="font-display font-bold text-brand-yellow text-sm mb-1">{m.year}</p>
                  <p className="text-white/70 leading-relaxed">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why trust us */}
      <section className="relative bg-brand-black py-20">
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "No long-term contracts",
              "Transparent monthly reporting",
              "Dedicated account strategist",
              "Local business specialists",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 p-5 rounded-2xl border border-white/8">
                <CheckCircle2 className="w-5 h-5 text-brand-yellow shrink-0" />
                <span className="text-sm font-medium text-white/80">{item}</span>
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
