import { Metadata } from "next";
import { Phone, Mail, Clock, Globe2 } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/sections/ContactForm";
import GoogleMap from "@/components/sections/GoogleMap";
import FAQs from "@/components/sections/FAQs";
import { siteConfig } from "@/lib/data";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Book Your Free Consultation",
  description:
    "Get in touch with Paid Growth Hub for a free consultation or Google Business Profile audit. Serving local businesses across the UK, USA, Australia & Canada.",
  path: "/contact",
});

const contactDetails = [
  { icon: Phone, label: "Call or Text", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}` },
  { icon: Mail, label: "Email Us", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Clock, label: "Response Time", value: "Within 1 business day", href: undefined },
  { icon: Globe2, label: "Service Areas", value: "UK · USA · Australia · Canada", href: undefined },
];

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])) }} />

      <section className="relative bg-brand-ink pt-40 pb-20 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-yellow/10 rounded-full blur-[160px]" />
        <Container className="relative text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-display font-semibold tracking-wide text-white/80">
            Get In Touch
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white max-w-3xl mx-auto">
            Let&apos;s Talk About Growing Your Business
          </h1>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Book a free, no-obligation consultation and get a custom growth roadmap for your
            business — plus a free Google Business Profile audit.
          </p>
        </Container>
      </section>

      <section className="relative bg-brand-ink pb-24 lg:pb-32">
        <Container>
          <div className="grid lg:grid-cols-[1fr_1.3fr] gap-10">
            {/* Contact info */}
            <div className="space-y-4">
              {contactDetails.map((detail) => (
                <div key={detail.label} className="flex items-start gap-4 p-6 rounded-2xl border border-white/8 bg-white/[0.02]">
                  <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-brand-yellow/10 text-brand-yellow shrink-0">
                    <detail.icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-white/40 mb-1">{detail.label}</p>
                    {detail.href ? (
                      <a href={detail.href} className="text-sm font-semibold text-white hover:text-brand-yellow transition-colors">
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-white">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="p-6 rounded-2xl border border-brand-yellow/20 bg-brand-yellow/5">
                <p className="text-sm text-white/70 leading-relaxed">
                  Prefer to chat instantly? Message us on WhatsApp using the floating button in the
                  corner of your screen for a same-day response.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-8 sm:p-10">
              <h2 className="font-display font-bold text-2xl text-white mb-2">Request Your Free Consultation</h2>
              <p className="text-white/50 text-sm mb-8">
                Fill out the form below and our team will reach out within one business day.
              </p>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-brand-black py-24 lg:py-32">
        <Container>
          <SectionHeading eyebrow="Where We Work" title="Serving Local Businesses Worldwide" />
          <div className="mt-14">
            <GoogleMap />
          </div>
        </Container>
      </section>

      <FAQs />
    </>
  );
}
