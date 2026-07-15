import { Metadata } from "next";
import Image from "next/image";
import { MapPin, ArrowRight, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import LeadCTA from "@/components/sections/LeadCTA";
import { caseStudies } from "@/lib/data";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies — Real Local Business Growth Results",
  description:
    "See how Paid Growth Hub has helped local businesses across the UK, USA, Australia and Canada dramatically increase calls, leads and revenue.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }])) }} />

      <section className="relative bg-brand-ink pt-40 pb-20 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-yellow/10 rounded-full blur-[160px]" />
        <Container className="relative text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-display font-semibold tracking-wide text-white/80">
            Case Studies
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white max-w-3xl mx-auto">
            Real Businesses. Real Growth. Real Numbers.
          </h1>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            A closer look at how local businesses across the UK, USA, Australia and Canada have
            grown with Paid Growth Hub.
          </p>
        </Container>
      </section>

      <section className="relative bg-brand-ink pb-24 lg:pb-32">
        <Container>
          <div className="space-y-16">
            {caseStudies.map((cs, i) => (
              <div
                key={cs.slug}
                id={cs.slug}
                className={`grid lg:grid-cols-2 gap-10 items-center rounded-[2rem] border border-white/8 bg-white/[0.02] p-6 sm:p-10 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative h-72 lg:h-96 rounded-3xl overflow-hidden">
                  <Image
                    src={cs.image}
                    alt={`${cs.client} case study — ${cs.industry}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-transparent" />
                  <span className="absolute top-5 left-5 text-xs font-display font-semibold px-3 py-1.5 rounded-full bg-brand-yellow text-brand-black">
                    {cs.industry}
                  </span>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-sm text-white/40 mb-3">
                    <MapPin className="w-3.5 h-3.5" /> {cs.location}
                  </p>
                  <h2 className="font-display font-bold text-3xl text-white mb-4">{cs.client}</h2>
                  <p className="text-brand-yellow font-display font-semibold mb-6">{cs.result}</p>

                  <div className="grid grid-cols-3 gap-4 mb-8 p-5 rounded-2xl bg-white/[0.03] border border-white/8">
                    {[cs.metric1, cs.metric2, cs.metric3].map((m) => (
                      <div key={m.label}>
                        <p className="font-display font-bold text-xl text-white">{m.value}</p>
                        <p className="text-[11px] text-white/40 leading-tight mt-1">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-xs font-display font-bold text-white/40 uppercase tracking-wider mb-1.5">
                        The Challenge
                      </p>
                      <p className="text-sm text-white/60 leading-relaxed">{cs.challenge}</p>
                    </div>
                    <div>
                      <p className="text-xs font-display font-bold text-white/40 uppercase tracking-wider mb-1.5">
                        Our Solution
                      </p>
                      <p className="text-sm text-white/60 leading-relaxed">{cs.solution}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cs.services.map((s) => (
                      <span
                        key={s}
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/8 text-white/60"
                      >
                        <Check className="w-3 h-3 text-brand-yellow" /> {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button href="/contact" size="lg">
              Get Results Like These <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Container>
      </section>

      <LeadCTA />
    </>
  );
}
