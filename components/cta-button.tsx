import Link from "next/link";
import { ReactNode } from "react";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  secondary?: boolean;
  className?: string;
};

export function CtaButton({ href, children, secondary = false, className = "" }: CtaButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-[48px] items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition sm:px-6 ${
        secondary
          ? "border border-brand-gold text-brand-gold hover:bg-brand-gold/10"
          : "bg-brand-gold text-brand-navy hover:bg-brand-gold-soft"
      } ${className}`}
    >
      {children}
    </Link>
  );
}
