import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  onDark = false,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  onDark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className={`mb-4 text-sm font-semibold ${onDark ? "text-ice" : "text-primary"}`}>{eyebrow}</p>
      )}
      <h2
        className={`text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-balance ${
          onDark ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-lg leading-relaxed text-pretty ${onDark ? "text-ice" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
