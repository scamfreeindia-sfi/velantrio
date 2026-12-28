import type { ReactNode } from "react";

const tones = {
  card: "bg-card",
  tint: "bg-tint",
  navy: "bg-navy text-white bg-[radial-gradient(90%_80%_at_50%_100%,#1450b8_0%,transparent_75%)]",
};

/** Rounded block that overlaps the section above it. */
export function PageSection({
  id,
  tone = "card",
  width = "wide",
  children,
}: {
  id?: string;
  tone?: keyof typeof tones;
  width?: "wide" | "narrow";
  children: ReactNode;
}) {
  return (
    <section id={id} className={`section-stack scroll-mt-10 ${tones[tone]}`}>
      <div className={`mx-auto px-5 sm:px-6 ${width === "narrow" ? "max-w-4xl" : "max-w-7xl"}`}>{children}</div>
    </section>
  );
}
