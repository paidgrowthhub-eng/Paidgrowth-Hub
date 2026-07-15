import { Metadata } from "next";
import { Search, FileText, Link2, MapPinned, TrendingUp, FileSearch, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Testimonials from "@/components/sections/Testimonials";
import LeadCTA from "@/components/sections/LeadCTA";
import { buildMetadata, breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Local SEO Services for Small Businesses",
  description:
    "Rank higher on Google for the searches that matter most. Our Local SEO services combine on-page optimization, citations and content to drive qualified organic traffic.",
  path: "/services/local-seo",
  keywords: ["local SEO services", "small business SEO", "local search ranking", "SEO agency"],
});

const included = [
  { icon: Search, title: "Local Keyword Research", desc: "We identify the exact terms your customers are searching to find businesses like yours." },
  { icon: FileText, title: "On-Page & Technical SEO", desc: "Full website audit and optimization covering titles, meta data, site speed and structure." },
  { icon: Link2, title: "Citation Building", desc: "Consistent NAP (Name, Address, Phone) citations across 50+ trusted local directories." },
  { icon: MapPinned, title: "Localized Content Strategy", desc: "Location and service pages built to rank for high-intent, geo-targeted keywords." },
  { icon: TrendingUp, title: "Authority & Link Building", desc: "Ethical, white-hat backlink building to strengthen your domain's local authority." },
  { icon: FileSearch, title: "Monthly Ranking Reports", desc: "Clear, jargon-free reports showing exactly where you rank and how it's trending." },
];

const faqItems = [
  { question: "How is Local SEO different from regular SEO?", answer: "Local SEO focuses specifically on ranking for searches with local intent — like 'plumber near me' — using signals such as Google Business Profile, citations and location-based content, rather than competing for broad national keywords." },
  { question: "How long until I rank higher?", answer: "SEO is a compounding strategy. Most clients see initial keyword movement within 60-90 days, with significant ranking improvements building over 4-6 months as authority and content signals strengthen." },
  { question: "Do you guarantee first-page rankings?", answer: "No ethical SEO agency can guarantee specific rankings, since Google's algorithm weighs hundreds of factors. We guarantee a proven process, full transparency and consistent month-over-month improvement." },
  { question: "What's included in your monthly reporting?", answer: "You'll receive keyword ranking positions, organic traffic trends, new citations built, content published and a plain-English summary of what we did and what's next." },
];

export default function LocalSEOPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Local SEO", path: "/services/local-seo" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Local SEO", metadata.description as string, "/services/local-seo")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqItems)) }} />

      <section className="relative bg-brand-ink pt-40 pb-24 overflow-hidden">
        <div className="absolute -top-40 left-0 w-[700px] h-[700px] bg-brand-yellow/10 rounded-full blur-[160px]" />
        <Container className="relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-display font-semibold tracking-wide text-brand-yellow">
                <Search className="w-3.5 h-3.5" /> Local SEO
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.1] text-white mb-6">
                Rank Higher on Google for the Searches That Actually Matter
              </h1>
              <p className="text-lg text-white/60 leading-relaxed mb-8">
                We combine technical SEO, content strategy and authority building to help your
                business outrank competitors for the exact searches your local customers use every
                day — without wasting budget chasing irrelevant national keywords.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact" size="lg">Book a Free Consultation</Button>
                <Button href="/contact" variant="outline" size="lg" icon={false}>Get Free GBP Audit</Button>
              </div>
            </div>
            <div className="glass rounded-3xl p-8">
              <p className="text-xs font-display font-bold text-brand-yellow uppercase tracking-wider mb-6">Local SEO Snapshot</p>
              <div className="space-y-5">
                {[
                  ["+268%", "Average organic traffic increase for clients"],
                  ["6 mo.", "Average time to reach top-3 rankings"],
                  ["50+", "Local directories included in citation building"],
                ].map(([stat, label]) => (
                  <div key={label} className="flex items-center gap-4">
                    <span className="font-display font-bold text-2xl text-white shrink-0 w-20">{stat}</span>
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
          <SectionHeading eyebrow="What's Included" title="A Full-Funnel Local SEO Strategy" light />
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
