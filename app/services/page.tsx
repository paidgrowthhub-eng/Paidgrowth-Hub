import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Process from "@/components/sections/Process";
import FAQs from "@/components/sections/FAQs";
import LeadCTA from "@/components/sections/LeadCTA";
import { services } from "@/lib/data";
import { iconMap } from "@/lib/icon-map";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Digital Marketing Services for Local Businesses",
  description:
    "Explore Paid Growth Hub's full range of services: Google Business Profile Optimization, Local SEO, Website Design, Google Ads, Facebook Ads, Social Media Marketing, Graphic Design & Video Editing.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])
          ),
        }}
      />

      <section className="relative bg-brand-ink pt-40 pb-20 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-yellow/10 rounded-full blur-[160px]" />
        <Container className="relative text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-display font-semibold tracking-wide text-white/80">
            Our Services
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white max-w-3xl mx-auto">
            Everything Your Local Business Needs to Grow — In One Place
          </h1>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            From Google visibility to premium websites and paid advertising, every service works
            together to drive more calls, leads and paying customers.
          </p>
        </Container>
      </section>

      <section className="relative bg-brand-ink pb-24 lg:pb-32">
        <Container>
          <div className="grid gap-6">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon];
              return (
                <div
                  key={service.slug}
                  id={service.slug}
                  className="group grid lg:grid-cols-[auto_1fr_auto] items-center gap-8 rounded-3xl border border-white/8 bg-white/[0.02] hover:border-brand-yellow/30 transition-all duration-300 p-8 sm:p-10"
                >
                  <span className="flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-yellow/10 text-brand-yellow group-hover:bg-brand-yellow group-hover:text-brand-black transition-all duration-300 shrink-0">
                    {Icon && <Icon className="w-7 h-7" />}
                  </span>
                  <div>
                    <h2 className="font-display font-bold text-2xl text-white mb-3">
                      {String(i + 1).padStart(2, "0")}. {service.title}
                    </h2>
                    <p className="text-white/55 leading-relaxed mb-5 max-w-2xl">{service.description}</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {service.features.slice(0, 4).map((f) => (
                        <span key={f} className="flex items-center gap-2 text-sm text-white/50">
                          <Check className="w-3.5 h-3.5 text-brand-yellow shrink-0" /> {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={service.href}
                    className="shrink-0 flex items-center gap-2 font-display font-semibold text-sm text-white group-hover:text-brand-yellow transition-colors whitespace-nowrap"
                  >
                    Learn More <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <Process />

      <section className="relative bg-brand-ink pb-24 lg:pb-32">
        <Container>
          <SectionHeading
            eyebrow="Not Sure Where to Start?"
            title="Get a Free, Personalized Growth Plan"
            description="Book a free consultation and we'll audit your online presence and recommend the exact services that will move the needle for your business."
          />
          <div className="mt-10 flex justify-center">
            <Button href="/contact" size="lg">
              Book a Free Consultation
            </Button>
          </div>
        </Container>
      </section>

      <FAQs />
      <LeadCTA />
    </>
  );
}
