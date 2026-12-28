import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { keyServices } from "../../data/company";
import { ServiceIcon } from "../ServiceIcon";
import { SectionHeading } from "../site/SectionHeading";
import { Reveal } from "../site/Reveal";

export function HomeServices({
  heading = true,
  beforeRise = true,
}: {
  heading?: boolean;
  beforeRise?: boolean;
}) {
  const ai = keyServices.find((s) => s.id === "ai-services");
  const core = keyServices.filter((s) => s.id !== "ai-services");

  return (
    <section id="services" className={`section-band bg-steel ${beforeRise ? "before-rise" : ""}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {heading && (
          <div className="mb-14 lg:mb-20">
            <SectionHeading eyebrow="Our Key Services" title="End-to-End Business & Technology Capabilities" />
          </div>
        )}

        <div>
          {ai && (
            <Reveal>
              <div
                id={ai.id}
                className="scroll-mt-28 grid lg:grid-cols-2 gap-10 lg:gap-16 lg:items-center rounded-sm bg-graphite p-7 sm:p-10 lg:p-14 text-white facet-dark"
              >
                <div>
                  <h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-balance">
                    {ai.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-silver">{ai.desc}</p>
                  <Link
                    href="/ai-solutions"
                    className="group mt-8 inline-flex items-center gap-2 rounded-sm border border-white/40 px-5 py-3 text-base font-semibold transition-colors hover:bg-white/10 hover:border-white/80"
                  >
                    Explore AI Solutions
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                </div>
                <ul className="divide-y divide-white/20">
                  {ai.points.map((point) => (
                    <li key={point} className="flex items-start gap-4 py-5 text-base sm:text-lg">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-silver" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

        </div>

        <ul className="mt-14 border-b border-foreground/20">
          {core.map((service) => (
            <li key={service.id} id={service.id} className="scroll-mt-28 border-t border-foreground/20">
              <Link
                href={`/services/${service.id}`}
                className="group relative grid grid-cols-[auto_1fr_auto] lg:grid-cols-[auto_1.1fr_1fr_auto] items-center gap-x-5 lg:gap-x-10 gap-y-3 overflow-hidden py-8 lg:py-10 lg:px-6 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 -inset-x-24 -translate-x-full -skew-x-[30deg] bg-cobalt transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
                />
                <ServiceIcon id={service.id} className="relative h-8 w-8 text-primary transition-colors duration-300 group-hover:text-white group-focus-visible:text-white" />
                <h3 className="relative font-display-wide text-xl lg:text-[1.625rem] font-semibold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-white group-focus-visible:text-white text-balance">
                  {service.title}
                </h3>
                <p className="relative col-span-3 lg:col-span-1 row-start-2 lg:row-start-auto text-base leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                  {service.summary}
                </p>
                <ArrowUpRight className="relative h-7 w-7 text-primary transition-[color,transform] duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white group-focus-visible:text-white" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
