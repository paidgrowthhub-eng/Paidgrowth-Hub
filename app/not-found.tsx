import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-brand-ink pt-32 pb-20 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-yellow/10 rounded-full blur-[160px]" />
      <Container className="relative text-center">
        <p className="font-display font-bold text-brand-yellow text-sm tracking-[0.3em] uppercase mb-4">
          404 Error
        </p>
        <h1 className="font-display font-bold text-5xl sm:text-6xl text-white mb-6">
          This Page Went Missing
        </h1>
        <p className="text-white/55 max-w-md mx-auto mb-10 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-yellow text-brand-black font-display font-semibold hover:bg-brand-yellow-light transition-colors"
        >
          <Home className="w-4 h-4" /> Back to Homepage <ArrowRight className="w-4 h-4" />
        </Link>
      </Container>
    </section>
  );
}
