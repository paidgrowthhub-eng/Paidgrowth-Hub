export const siteConfig = {
  name: "Paid Growth Hub",
  owner: "Rai Tayyab",
  tagline: "Helping Local Businesses Get More Calls, Leads & Customers.",
  phone: "0323 4079703",
  whatsapp: "0323 4079703",
  email: "paidgrowthhub@gmail.com",
  address: "17 C1 IEP Town lahore",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Google Business Profile Optimization", href: "/services/google-business-profile-optimization" },
      { label: "Local SEO", href: "/services/local-seo" },
      { label: "Website Design", href: "/services/website-design" },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  slug: string;
  icon: string;
  title: string;
  shortDescription: string;
  description: string;
  href: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "google-business-profile-optimization",
    icon: "MapPin",
    title: "Google Business Profile Optimization",
    shortDescription: "Dominate the Local Map Pack and turn 'near me' searches into phone calls.",
    description:
      "We fully optimize, verify and manage your Google Business Profile so you show up first when local customers search for what you offer — turning map views into calls, direction requests and bookings.",
    href: "/services/google-business-profile-optimization",
    features: [
      "Complete GBP setup & verification",
      "Keyword-optimized business description",
      "Category & service optimization",
      "Photo & video optimization",
      "Review generation strategy",
      "Map Pack ranking improvement",
    ],
  },
  {
    slug: "local-seo",
    icon: "Search",
    title: "Local SEO",
    shortDescription: "Rank higher on Google for the exact searches your local customers use.",
    description:
      "Our local SEO strategy combines on-page optimization, citation building, and content that gets your business found by high-intent customers in your service area — not just anywhere in the world.",
    href: "/services/local-seo",
    features: [
      "Local keyword research",
      "On-page SEO & technical audits",
      "Citation building & NAP consistency",
      "Localized content strategy",
      "Backlink building",
      "Monthly ranking reports",
    ],
  },
  {
    slug: "website-design",
    icon: "LayoutTemplate",
    title: "Website Design & Development",
    shortDescription: "Fast, beautiful, conversion-focused websites that turn visitors into leads.",
    description:
      "We design and build premium, mobile-first websites engineered around one goal: converting visitors into booked calls, form fills and paying customers — all while loading in under two seconds.",
    href: "/services/website-design",
    features: [
      "Custom conversion-focused design",
      "Mobile & tablet responsive build",
      "Lightning-fast page speed",
      "SEO-ready structure",
      "Lead capture forms & CTAs",
      "Ongoing support & hosting",
    ],
  },
  {
    slug: "google-ads",
    icon: "Target",
    title: "Google Ads",
    shortDescription: "Show up at the exact moment customers are ready to buy.",
    description:
      "Precision-targeted Google Ads campaigns built to generate qualified leads at the lowest possible cost per acquisition, with transparent reporting every step of the way.",
    href: "/services",
    features: [
      "Search & Local Services Ads",
      "Conversion tracking setup",
      "Landing page optimization",
      "Negative keyword management",
      "Weekly optimization",
      "Transparent ROI reporting",
    ],
  },
  {
    slug: "facebook-ads",
    icon: "Megaphone",
    title: "Facebook Ads",
    shortDescription: "Reach the right audience on Facebook & Instagram and fill your pipeline.",
    description:
      "We build scroll-stopping Facebook & Instagram ad campaigns with precise audience targeting to consistently generate new leads and customers for your business.",
    href: "/services",
    features: [
      "Audience research & targeting",
      "Scroll-stopping creative",
      "Lead form & pixel setup",
      "A/B testing",
      "Retargeting campaigns",
      "Monthly performance reports",
    ],
  },
  {
    slug: "social-media-marketing",
    icon: "Share2",
    title: "Social Media Marketing",
    shortDescription: "Build a brand customers trust and remember.",
    description:
      "Consistent, on-brand content and community management across your social channels that builds trust, keeps you top-of-mind, and drives new business.",
    href: "/services",
    features: [
      "Content calendar & strategy",
      "Branded graphics & captions",
      "Community management",
      "Platform growth strategy",
      "Monthly analytics",
      "Trend-driven content",
    ],
  },
  {
    slug: "graphic-design",
    icon: "Palette",
    title: "Graphic Design",
    shortDescription: "Premium visuals that make your brand look like a market leader.",
    description:
      "From logos to ad creatives and social media graphics, our design team crafts premium visuals that elevate your brand and stop the scroll.",
    href: "/services",
    features: [
      "Logo & brand identity",
      "Social media creatives",
      "Ad campaign design",
      "Print & business collateral",
      "Brand guidelines",
      "Unlimited revisions",
    ],
  },
  {
    slug: "video-editing",
    icon: "Clapperboard",
    title: "Video Editing",
    shortDescription: "Scroll-stopping video content built to convert.",
    description:
      "Professionally edited short-form and long-form video content optimized for social media engagement and ad performance.",
    href: "/services",
    features: [
      "Short-form reels & TikToks",
      "Ad creative editing",
      "Motion graphics & captions",
      "Brand-consistent templates",
      "Fast turnaround",
      "Platform-optimized exports",
    ],
  },
];

export const stats = [
  { label: "Leads Generated for Clients", value: 48000, suffix: "+" },
  { label: "Average Increase in Calls", value: 187, suffix: "%" },
  { label: "5-Star Reviews Generated", value: 6200, suffix: "+" },
  { label: "Local Businesses Served", value: 310, suffix: "+" },
];

export const whyChooseUs = [
  {
    icon: "TrendingUp",
    title: "Results, Not Vanity Metrics",
    description: "We report on calls, leads and revenue — not likes and impressions that don't pay your bills.",
  },
  {
    icon: "ShieldCheck",
    title: "No Long-Term Contracts",
    description: "We earn your business every month with performance, not paperwork that locks you in.",
  },
  {
    icon: "Users",
    title: "Local Business Specialists",
    description: "We only work with local businesses, so every strategy is built for your exact market.",
  },
  {
    icon: "Gauge",
    title: "Fast, Transparent Reporting",
    description: "Clear, jargon-free dashboards so you always know exactly what you're getting for your investment.",
  },
  {
    icon: "Award",
    title: "Proven, Repeatable Process",
    description: "A battle-tested growth system refined across hundreds of local business campaigns.",
  },
  {
    icon: "Headset",
    title: "A Real Team You Can Reach",
    description: "Direct access to your account strategist — no call centers, no outsourced support.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Free Growth Audit",
    description: "We analyze your Google Business Profile, website, competitors and local market to uncover your biggest growth opportunities.",
  },
  {
    number: "02",
    title: "Custom Strategy",
    description: "We build a tailored growth plan across SEO, ads and your website — built around your goals, budget and market.",
  },
  {
    number: "03",
    title: "Launch & Optimize",
    description: "Our team implements every element with precision, then continuously optimizes based on real performance data.",
  },
  {
    number: "04",
    title: "Scale Your Results",
    description: "As calls and leads grow, we double down on what's working and scale your investment for compounding returns.",
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  location: string;
  image: string;
  result: string;
  metric1: { label: string; value: string };
  metric2: { label: string; value: string };
  metric3: { label: string; value: string };
  summary: string;
  challenge: string;
  solution: string;
  services: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "peak-dental-clinic",
    client: "Peak Dental Clinic",
    industry: "Healthcare / Dental",
    location: "Manchester, UK",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop",
    result: "212% increase in new patient calls in 5 months",
    metric1: { label: "Call Increase", value: "212%" },
    metric2: { label: "Map Pack Ranking", value: "#1" },
    metric3: { label: "New Patients / Mo", value: "63" },
    summary: "A complete GBP overhaul and Local SEO campaign took Peak Dental from page 3 to the top 3 map pack results for their highest-value keywords.",
    challenge: "Peak Dental was invisible on Google despite being one of the highest-rated clinics in the area, losing patients to competitors ranking above them.",
    solution: "We rebuilt their Google Business Profile from the ground up, launched a review generation system, and executed a local SEO campaign targeting high-intent dental keywords across Manchester.",
    services: ["Google Business Profile Optimization", "Local SEO", "Website Design"],
  },
  {
    slug: "coastal-plumbing-co",
    client: "Coastal Plumbing Co.",
    industry: "Home Services / Plumbing",
    location: "Sydney, Australia",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    result: "3.4x more leads with 38% lower cost per lead",
    metric1: { label: "Lead Increase", value: "3.4x" },
    metric2: { label: "Cost Per Lead", value: "-38%" },
    metric3: { label: "Monthly Leads", value: "146" },
    summary: "A rebuilt website paired with a precision Google Ads campaign turned Coastal Plumbing into the busiest emergency plumber in their service area.",
    challenge: "Their old website took 9 seconds to load and their Google Ads were burning budget on unqualified clicks with no tracking in place.",
    solution: "We built a lightning-fast, conversion-optimized website and rebuilt their Google Ads account from scratch with proper conversion tracking and negative keyword lists.",
    services: ["Website Design", "Google Ads", "Google Business Profile Optimization"],
  },
  {
    slug: "bloom-aesthetics-studio",
    client: "Bloom Aesthetics Studio",
    industry: "Beauty / Med Spa",
    location: "Austin, USA",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop",
    result: "5,900+ new leads from Facebook & Instagram Ads",
    metric1: { label: "New Leads", value: "5,900+" },
    metric2: { label: "ROAS", value: "6.2x" },
    metric3: { label: "Booking Increase", value: "164%" },
    summary: "A full-funnel Facebook & Instagram Ads strategy combined with premium creative made Bloom Aesthetics the go-to studio in Austin.",
    challenge: "Bloom had beautiful services but no consistent way to generate new client bookings outside of word of mouth.",
    solution: "We built a scroll-stopping content and ads engine across Facebook and Instagram, paired with graphic design and video editing that reflected their premium positioning.",
    services: ["Facebook Ads", "Social Media Marketing", "Graphic Design", "Video Editing"],
  },
  {
    slug: "northstar-law-group",
    client: "Northstar Law Group",
    industry: "Legal Services",
    location: "Toronto, Canada",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
    result: "#1 rankings for 14 high-value legal keywords",
    metric1: { label: "Keywords Ranked #1", value: "14" },
    metric2: { label: "Organic Traffic", value: "+268%" },
    metric3: { label: "Consultation Requests", value: "+192%" },
    summary: "A comprehensive Local SEO and content strategy established Northstar as the most visible law firm in the Greater Toronto Area.",
    challenge: "Northstar was competing against firms with far larger marketing budgets and needed to win on strategy, not spend.",
    solution: "We executed a technical SEO overhaul, built high-authority local citations, and created location-specific service pages targeting every practice area and neighborhood they served.",
    services: ["Local SEO", "Website Design", "Google Business Profile Optimization"],
  },
];

export const testimonials = [
  {
    name: "Sarah Whitfield",
    business: "Whitfield & Co. Real Estate",
    location: "London, UK",
    quote:
      "Paid Growth Hub took our Google Business Profile from invisible to the #1 spot in our area within 90 days. Our phone hasn't stopped ringing since.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    business: "Ironclad Auto Repair",
    location: "Vancouver, Canada",
    quote:
      "We were skeptical after being burned by two other agencies. Rai and his team actually deliver — real leads, real calls, real growth every single month.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    business: "Bright Smile Family Dental",
    location: "Miami, USA",
    quote:
      "The new website alone paid for itself in the first month. Combined with their local SEO work, we're now fully booked three weeks out.",
    rating: 5,
  },
  {
    name: "James O'Sullivan",
    business: "O'Sullivan Roofing",
    location: "Brisbane, Australia",
    quote:
      "Professional, responsive, and genuinely invested in our growth. Our Google Ads cost per lead dropped by almost 40% in the first quarter.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    business: "Nair Immigration Law",
    location: "Toronto, Canada",
    quote:
      "Best marketing investment we've made. Clear reporting, no fluff, and consistent lead flow month after month.",
    rating: 5,
  },
  {
    name: "Daniel Foster",
    business: "Foster HVAC Solutions",
    location: "Manchester, UK",
    quote:
      "They understand local business marketing better than any agency we've worked with. Highly recommend Paid Growth Hub.",
    rating: 5,
  },
];

export const industries = [
  { icon: "Stethoscope", name: "Healthcare & Dental" },
  { icon: "Wrench", name: "Home Services" },
  { icon: "Scale", name: "Legal Services" },
  { icon: "Sparkles", name: "Beauty & Med Spas" },
  { icon: "Home", name: "Real Estate" },
  { icon: "Car", name: "Automotive" },
  { icon: "UtensilsCrossed", name: "Restaurants & Cafes" },
  { icon: "Dumbbell", name: "Fitness & Wellness" },
  { icon: "Hammer", name: "Construction & Trades" },
  { icon: "PawPrint", name: "Veterinary & Pet Care" },
];

export const faqs = [
  {
    question: "How quickly will I see results?",
    answer:
      "Most clients see measurable improvements in Google Business Profile visibility and website inquiries within 30–60 days. Local SEO ranking gains typically compound between months 3–6, while Google Ads and Facebook Ads can generate leads within the first week of launch.",
  },
  {
    question: "Do you require long-term contracts?",
    answer:
      "No. We work on a month-to-month basis for most services because we believe in earning your business through results, not locking you into a contract. Website design projects require an upfront deposit to begin work.",
  },
  {
    question: "Which locations do you work with?",
    answer:
      "We specialize in local businesses across the United Kingdom, United States, Australia and Canada. Our strategies are built specifically around each region's local search behavior and competitive landscape.",
  },
  {
    question: "What makes Paid Growth Hub different from other agencies?",
    answer:
      "We work exclusively with local, small businesses — not enterprise brands. That means every strategy, every report and every recommendation is built specifically for how local customers search, call and buy. No cookie-cutter templates, no vanity metrics.",
  },
  {
    question: "Do I need a new website if I already have one?",
    answer:
      "Not necessarily. During your Free Growth Audit, we'll evaluate your current website's speed, mobile experience and conversion elements. If it's costing you leads, we'll recommend a rebuild — if it just needs optimization, we'll tell you that instead.",
  },
  {
    question: "How much should I budget for local marketing?",
    answer:
      "It depends on your goals, competition and location. During your free consultation, we'll recommend a budget based on what's realistic to hit your growth targets — with full transparency on where every dollar goes.",
  },
  {
    question: "Can you guarantee first-page rankings?",
    answer:
      "No ethical agency can guarantee specific rankings, as Google's algorithm considers hundreds of factors. What we can guarantee is a proven, transparent process and consistent month-over-month improvement, backed by our track record across hundreds of local campaigns.",
  },
];

export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "$697",
    period: "/month",
    description: "Perfect for local businesses ready to dominate Google search & maps.",
    features: [
      "Google Business Profile optimization",
      "Local SEO (up to 10 keywords)",
      "Monthly review generation strategy",
      "Citation building (25 directories)",
      "Monthly performance report",
      "Email & chat support",
    ],
    cta: "Book a Free Consultation",
  },
  {
    name: "Growth",
    price: "$1,497",
    period: "/month",
    description: "Our most popular plan for businesses ready to scale aggressively.",
    features: [
      "Everything in Starter, plus:",
      "Local SEO (up to 25 keywords)",
      "Google Ads management",
      "Facebook & Instagram Ads management",
      "Monthly social media content (12 posts)",
      "Dedicated account strategist",
      "Bi-weekly strategy calls",
    ],
    popular: true,
    cta: "Book a Free Consultation",
  },
  {
    name: "Domination",
    price: "$2,997",
    period: "/month",
    description: "Full-scale growth engine for businesses ready to lead their market.",
    features: [
      "Everything in Growth, plus:",
      "Custom website design & development",
      "Unlimited local SEO keywords",
      "Advanced multi-platform ad management",
      "Weekly social content & video editing",
      "Priority support & weekly reporting",
      "Quarterly competitor analysis",
    ],
    cta: "Book a Free Consultation",
  },
];

export const websitePricingAddOn = {
  name: "One-Time Website Design",
  price: "From $1,997",
  description: "A premium, conversion-focused website built and launched in 3–4 weeks.",
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "google-business-profile-ranking-factors-2026",
    title: "9 Google Business Profile Ranking Factors Every Local Business Must Know in 2026",
    excerpt:
      "Google's local algorithm has shifted significantly. Here's exactly what's driving Map Pack rankings this year — and how to use it to outrank your competitors.",
    category: "Google Business Profile",
    date: "June 18, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "local-seo-checklist-small-business",
    title: "The Complete Local SEO Checklist for Small Businesses",
    excerpt:
      "A step-by-step checklist covering everything from citation building to on-page optimization to help your business rank higher in local search.",
    category: "Local SEO",
    date: "June 5, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "website-speed-conversion-rate",
    title: "Why Your Slow Website Is Costing You Customers (And How to Fix It)",
    excerpt:
      "Every second of load time can cost you up to 7% in conversions. Here's how page speed directly impacts your bottom line — and what to do about it.",
    category: "Website Design",
    date: "May 22, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "google-ads-vs-facebook-ads-local-business",
    title: "Google Ads vs Facebook Ads: Which Is Right for Your Local Business?",
    excerpt:
      "Both platforms can drive serious growth — but they work very differently. Here's how to decide where to invest your ad budget first.",
    category: "Paid Advertising",
    date: "May 10, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "getting-more-google-reviews",
    title: "How to Get More 5-Star Google Reviews (Without Being Pushy)",
    excerpt:
      "Reviews are one of the biggest local ranking factors and trust signals. Here's our proven, ethical system for generating a steady stream of 5-star reviews.",
    category: "Reputation Management",
    date: "April 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "social-media-content-ideas-local-business",
    title: "30 Social Media Content Ideas for Local Businesses That Actually Drive Leads",
    excerpt:
      "Stuck on what to post? Here are 30 proven content ideas designed specifically to build trust and generate leads for local businesses.",
    category: "Social Media",
    date: "April 12, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop",
  },
];
