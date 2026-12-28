import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

const styles = {
  // Coral is reserved for the main action on a page, so keep it off decoration.
  coral: "bg-coral text-[#081833] hover:bg-coral-hover focus-visible:outline-coral",
  // For navy backgrounds.
  outline: "border border-white/40 text-white hover:bg-white/10 hover:border-white/80 focus-visible:outline-white",
};

export function ButtonLink({
  href,
  children,
  variant = "coral",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-lg px-6 py-4 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${styles[variant]}`}
    >
      {children}
      {variant === "coral" && (
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      )}
    </Link>
  );
}
