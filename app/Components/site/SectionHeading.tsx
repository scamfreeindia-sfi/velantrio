import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** `split` puts the subtitle beside the title. Use `stacked` inside a column. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  onDark = false,
  layout = "split",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  onDark?: boolean;
  layout?: "split" | "stacked";
}) {
  const split = layout === "split" && subtitle;
  return (
    <Reveal className={split ? "grid lg:grid-cols-[1.35fr_1fr] gap-x-16 gap-y-6 lg:items-end" : "max-w-3xl"}>
      <div>
        {eyebrow && (
          <p className={`mb-5 flex items-center gap-3 text-base font-semibold ${onDark ? "text-silver" : "text-primary"}`}>
            <span aria-hidden className="h-4 w-1.5 -skew-x-[30deg] bg-action" />
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-display-wide text-[clamp(1.875rem,3.3vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-balance ${
            onDark ? "text-white" : "text-foreground"
          }`}
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className={`text-lg leading-relaxed text-pretty ${split ? "" : "mt-5"} ${onDark ? "text-silver" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
