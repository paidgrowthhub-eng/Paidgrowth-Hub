# Paid Growth Hub — Digital Marketing Agency Website

A premium, production-ready marketing website built for **Paid Growth Hub**, founded by **Rai Tayyab** —
helping local businesses in the UK, USA, Australia and Canada get more calls, leads and customers.

## Tech Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — utility-first styling with a custom design system
- **Framer Motion** — scroll reveals, hover states, page-load animation
- **lucide-react** — icon set
- Component-based architecture, fully responsive, SEO-optimized

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/                          Next.js App Router pages
  layout.tsx                  Root layout (fonts, nav, footer, schema)
  page.tsx                    Home page
  about/                      About page
  services/                   Services overview + 3 detailed service pages
  case-studies/                Case studies page
  pricing/                    Pricing page
  blog/                       Blog listing + [slug] detail pages
  contact/                    Contact page
  sitemap.ts / robots.ts      SEO files
components/
  layout/                     Navbar, Footer, WhatsAppButton, StickyCTA
  ui/                         Button, Container, SectionHeading
  sections/                   Reusable homepage/page sections
lib/
  data.ts                     All site content & copy (single source of truth)
  seo.ts                      Metadata + JSON-LD schema helpers
  icon-map.ts                 Dynamic lucide icon lookup
```

## Editing Content

Nearly all copy (services, testimonials, case studies, pricing, FAQs, blog posts, nav links,
contact info) lives in **`lib/data.ts`** — update it there and it propagates across every page.

## Brand

- Primary: `#FFC107` (Yellow) · `#111111` (Black) · `#FFFFFF` (White)
- Display font: Space Grotesk · Body font: Inter

## Before Going Live

1. Replace placeholder Unsplash imagery with licensed brand photography.
2. Add a real logo file, `/public/favicon.ico`, and `/public/og-image.jpg` (1200×630).
3. Wire `ContactForm.tsx` and `Newsletter.tsx` up to a real endpoint (e.g. Resend, Formspree, or a
   custom API route) — they currently simulate submission client-side.
4. Update `siteConfig` in `lib/data.ts` with real phone, email and WhatsApp numbers.
5. Replace the Google Maps embed URL in `components/sections/GoogleMap.tsx` with your real location(s).
6. Update `SITE_URL` in `lib/seo.ts` to your live domain.
