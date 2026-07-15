"use client";

import Link from "next/link";
import { clsx } from "clsx";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: boolean;
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  icon = true,
}: ButtonProps) {
  const base =
    "btn-shine inline-flex items-center justify-center gap-2 font-display font-semibold rounded-full transition-all duration-300 ease-out group";

  const variants = {
    primary:
      "bg-brand-yellow text-brand-black hover:bg-brand-yellow-light hover:shadow-[0_0_35px_rgba(255,193,7,0.45)] hover:-translate-y-0.5",
    secondary:
      "bg-brand-black text-white hover:bg-brand-charcoal hover:-translate-y-0.5 border border-white/10",
    outline:
      "border-2 border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-brand-black hover:-translate-y-0.5",
    ghost:
      "text-white hover:text-brand-yellow",
  };

  const sizes = {
    sm: "text-sm px-5 py-2.5",
    md: "text-base px-7 py-3.5",
    lg: "text-lg px-9 py-4.5",
  };

  return (
    <Link href={href} className={clsx(base, variants[variant], sizes[size], className)}>
      {children}
      {icon && (
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Link>
  );
}
