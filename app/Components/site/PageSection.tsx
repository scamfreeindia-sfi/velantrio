import type { ReactNode } from "react";

const tones = {
  white: "bg-card",
  steel: "bg-steel",
  graphite: "bg-graphite text-white facet-dark edge-rise",
};

/** Full-width band. Graphite bands overlap the one above, so give that one `beforeRise`. */
export function PageSection({
  id,
  tone = "white",
  width = "wide",
  beforeRise = false,
  children,
}: {
  id?: string;
  tone?: keyof typeof tones;
  width?: "wide" | "narrow";
  beforeRise?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`section-band scroll-mt-10 ${tones[tone]} ${beforeRise ? "before-rise" : ""}`}>
      <div className={`mx-auto px-5 sm:px-6 ${width === "narrow" ? "max-w-4xl" : "max-w-7xl"}`}>{children}</div>
    </section>
  );
}
