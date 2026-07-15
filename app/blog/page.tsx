import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import Newsletter from "@/components/sections/Newsletter";
import LeadCTA from "@/components/sections/LeadCTA";
import { blogPosts } from "@/lib/data";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Local Marketing Tips & Insights",
  description:
    "Practical, no-fluff marketing insights for local business owners — covering Google Business Profile, Local SEO, website design, paid ads and more.",
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])) }} />

      <section className="relative bg-brand-ink pt-40 pb-20 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-yellow/10 rounded-full blur-[160px]" />
        <Container className="relative text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-display font-semibold tracking-wide text-white/80">
            The Growth Blog
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white max-w-3xl mx-auto">
            Practical Marketing Insights for Local Businesses
          </h1>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            No fluff, no jargon — just actionable strategies to help your business get found and
            get chosen.
          </p>
        </Container>
      </section>

      <section className="relative bg-brand-ink pb-24 lg:pb-32">
        <Container>
          {/* Featured post */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid lg:grid-cols-2 gap-8 items-center rounded-[2rem] border border-white/8 bg-white/[0.02] hover:border-brand-yellow/30 transition-all duration-300 overflow-hidden mb-16"
          >
            <div className="relative h-64 lg:h-full lg:min-h-[380px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8 lg:p-10">
              <span className="text-xs font-display font-semibold px-3 py-1.5 rounded-full bg-brand-yellow/15 text-brand-yellow">
                {featured.category}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mt-5 mb-4 leading-tight group-hover:text-brand-yellow transition-colors">
                {featured.title}
              </h2>
              <p className="text-white/55 leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-white/40">
                <span>{featured.date}</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {featured.readTime}
                </span>
              </div>
            </div>
          </Link>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-3xl overflow-hidden border border-white/8 bg-white/[0.02] hover:border-brand-yellow/30 transition-all duration-300"
              >
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-display font-semibold px-2.5 py-1 rounded-full bg-brand-yellow/15 text-brand-yellow">
                    {post.category}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-white mt-4 mb-3 leading-snug group-hover:text-brand-yellow transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-white/40">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {post.readTime}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-brand-yellow group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
      <LeadCTA />
    </>
  );
}
