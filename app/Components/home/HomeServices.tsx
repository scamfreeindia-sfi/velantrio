import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { keyServices } from "../../data/company";
import { ServiceIcon } from "../ServiceIcon";
import { SectionHeading } from "../site/SectionHeading";
import { Reveal } from "../site/Reveal";

export function HomeServices({ heading = true }: { heading?: boolean }) {
  const ai = keyServices.find((s) => s.id === "ai-services");
  const core = keyServices.filter((s) => s.id !== "ai-services");

  return (
    <section id="services" className="section-stack bg-tint">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {heading && (
          <div className="mb-14 lg:mb-20">
            <SectionHeading eyebrow="Our Key Services" title="End-to-End Business & Technology Capabilities" />
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ai && (
            <Reveal className="sm:col-span-2 lg:col-span-3">
              <div
                id={ai.id}
                className="scroll-mt-28 grid lg:grid-cols-2 gap-10 lg:gap-16 lg:items-center rounded-3xl bg-navy p-7 sm:p-10 lg:p-14 text-white bg-[radial-gradient(90%_130%_at_100%_100%,#1450b8_0%,transparent_70%)]"
              >
                <div>
                  <h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-balance">
                    {ai.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-ice">{ai.desc}</p>
                  <Link
                    href="/ai-solutions"
                    className="group mt-8 inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-base font-semibold transition-colors hover:bg-white/10 hover:border-white/80"
                  >
                    Explore AI Solutions
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                </div>
                <ul className="divide-y divide-white/20">
                  {ai.points.map((point) => (
                    <li key={point} className="flex items-start gap-4 py-5 text-base sm:text-lg">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-ice" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          {core.map((service, i) => (
            <Reveal key={service.id} delay={(i % 3) * 90}>
              <Link
                id={service.id}
                href={`/services/${service.id}`}
                className="home-card home-card-lift group scroll-mt-28 flex flex-col p-7 sm:p-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <ServiceIcon id={service.id} className="h-8 w-8 text-primary" />
                <h3 className="mt-8 text-[1.375rem] font-semibold leading-snug tracking-[-0.015em] text-foreground text-balance">
                  {service.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{service.summary}</p>
                <span className="mt-auto pt-7 flex items-center justify-between text-base font-semibold text-primary">
                  View full details
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
