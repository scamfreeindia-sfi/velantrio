import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

const styles = {
  solid: "bg-action text-white hover:bg-action-hover focus-visible:outline-action",
  outline: "border border-foreground/35 text-foreground hover:border-foreground hover:bg-foreground/5 focus-visible:outline-foreground",
};

export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-sm px-6 py-4 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${styles[variant]}`}
    >
      {children}
      {variant === "solid" && (
        <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      )}
    </Link>
  );
}
