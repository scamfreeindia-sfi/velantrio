import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

/** Navy page opener. Sits behind the fixed header and under the first PageSection. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  back,
  aside,
  width = "wide",
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  back?: { href: string; label: string };
  aside?: ReactNode;
  width?: "wide" | "narrow";
  children?: ReactNode;
}) {
  return (
    <section className="bg-navy text-white bg-[radial-gradient(70%_110%_at_90%_100%,#1450b8_0%,transparent_70%)]">
      <div className={`mx-auto px-5 sm:px-6 pt-36 pb-24 lg:pt-44 lg:pb-32 ${width === "narrow" ? "max-w-4xl" : "max-w-7xl"}`}>
        {back && (
          <Link
            href={back.href}
            className="group mb-10 inline-flex items-center gap-2 text-base font-medium text-ice hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
            {back.label}
          </Link>
        )}
        <div className={aside ? "grid lg:grid-cols-[1.15fr_0.85fr] gap-14 lg:gap-20 items-center" : ""}>
          <div className="max-w-3xl">
            {eyebrow && <p className="mb-5 text-base font-medium text-ice">{eyebrow}</p>}
            <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance">
              {title}
            </h1>
            {subtitle && <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-ice text-pretty">{subtitle}</div>}
            {children && <div className="mt-9 flex flex-col sm:flex-row flex-wrap gap-4">{children}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
