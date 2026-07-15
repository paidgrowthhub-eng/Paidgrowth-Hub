import { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Process from "@/components/sections/Process";
import CaseStudies from "@/components/sections/CaseStudies";
import ClientResults from "@/components/sections/ClientResults";
import Industries from "@/components/sections/Industries";
import Testimonials from "@/components/sections/Testimonials";
import FAQs from "@/components/sections/FAQs";
import LeadCTA from "@/components/sections/LeadCTA";
import Newsletter from "@/components/sections/Newsletter";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { faqs } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "Paid Growth Hub — Digital Marketing Agency for Local Businesses",
  description:
    "Get more calls, leads and customers with Google Business Profile Optimization, Local SEO, Website Design, Google Ads & Facebook Ads. Serving local businesses in the UK, USA, Australia & Canada.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />
      <Hero />
      <Stats />
      <Services />
      <WhyChooseUs />
      <Process />
      <CaseStudies limit={3} />
      <ClientResults />
      <Industries />
      <Testimonials />
      <FAQs />
      <LeadCTA />
      <Newsletter />
    </>
  );
}
