import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Newsletter from "@/components/sections/Newsletter";
import LeadCTA from "@/components/sections/LeadCTA";
import { blogPosts } from "@/lib/data";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return buildMetadata({ title: "Article Not Found", path: "/blog" });
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ])
          ),
        }}
      />

      <article className="relative bg-brand-ink pt-40 pb-24">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-brand-yellow transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <span className="text-xs font-display font-semibold px-3 py-1.5 rounded-full bg-brand-yellow/15 text-brand-yellow">
            {post.category}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight text-white mt-6 mb-6">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-white/40 mb-10">
            <span>By Rai Tayyab</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {post.readTime}
            </span>
          </div>

          <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden mb-12">
            <Image src={post.image} alt={post.title} fill sizes="100vw" className="object-cover" priority />
          </div>

          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-brand-yellow prose-strong:text-white">
            <p className="text-xl text-white/70 leading-relaxed">{post.excerpt}</p>
            <p className="text-white/60 leading-relaxed">
              For local businesses, visibility is everything. Customers today rarely scroll past
              the first few results — whether that&apos;s the Google Map Pack, organic search
              results, or their social media feed. That means every element of your online presence
              needs to work together to build trust and drive action.
            </p>
            <h2 className="text-white">Why This Matters for Your Business</h2>
            <p className="text-white/60 leading-relaxed">
              Businesses that consistently invest in their local visibility see compounding
              returns over time — more calls, more reviews, and ultimately more revenue. The
              businesses that ignore it are handing those same customers straight to their
              competitors.
            </p>
            <p className="text-white/60 leading-relaxed">
              At Paid Growth Hub, we work with local businesses across the UK, USA, Australia and
              Canada to build exactly this kind of sustainable, compounding growth engine —
              combining Google Business Profile Optimization, Local SEO, paid advertising and
              premium website design into one cohesive strategy.
            </p>
            <h2 className="text-white">Ready to Put This Into Practice?</h2>
            <p className="text-white/60 leading-relaxed">
              If you&apos;d like a personalized breakdown of where your business currently stands
              and what to prioritize first, book a free consultation with our team below.
            </p>
          </div>

          <div className="mt-14 p-8 rounded-3xl border border-brand-yellow/20 bg-brand-yellow/5 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-display font-semibold text-white text-lg mb-1">
                Want more calls and leads for your business?
              </p>
              <p className="text-white/50 text-sm">Book a free, no-obligation consultation with our team.</p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-yellow text-brand-black font-display font-semibold text-sm hover:bg-brand-yellow-light transition-colors"
            >
              Book a Free Consultation <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Related posts */}
          <div className="mt-20 pt-12 border-t border-white/8">
            <h3 className="font-display font-bold text-2xl text-white mb-8">More Insights</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group rounded-2xl overflow-hidden border border-white/8 hover:border-brand-yellow/30 transition-all"
                >
                  <div className="relative h-32">
                    <Image src={p.image} alt={p.title} fill sizes="33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h4 className="text-sm font-display font-semibold text-white leading-snug group-hover:text-brand-yellow transition-colors line-clamp-2">
                      {p.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </article>

      <Newsletter />
      <LeadCTA />
    </>
  );
}
