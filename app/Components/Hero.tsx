import { VERIFIED_ACCURACY } from "../data/company";
import { ButtonLink } from "./site/ButtonLink";
import { HeroMark } from "./home/HeroMark";

const stats = [
  { value: VERIFIED_ACCURACY, label: "Validation accuracy" },
  { value: "40–60%", label: "Direct cost savings" },
  { value: "< 2h", label: "SLA response" },
  { value: "24/7", label: "Operations hub" },
];

export function Hero() {
  return (
    <section>
      <div className="facet-light overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 pt-32 pb-16 lg:min-h-[min(calc(100svh-8.5rem),50rem)] lg:grid-cols-[1.2fr_0.8fr] lg:pt-28">
          <div>
            <p className="flex items-center gap-3 text-base font-semibold text-primary">
              <span aria-hidden className="h-4 w-1.5 -skew-x-[30deg] bg-action" />
              Mohali &amp; Chandigarh Delivery Center
            </p>
            <h1 className="font-display-wide mt-6 text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground text-balance">
              Business Solutions &amp; Dedicated Offshore Teams Built for Scale
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Velantrio helps international businesses streamline operations, access skilled talent in India,
              and scale efficiently across IT consulting, AI solutions, web &amp; CRM development, digital operations, Business Process Outsourcing and tele data validation.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <ButtonLink href="/contact">Request a Custom Proposal</ButtonLink>
              <ButtonLink href="/case-studies" variant="outline">View Proven Case Studies</ButtonLink>
            </div>
          </div>
          <HeroMark className="mx-auto hidden w-full max-w-72 md:block lg:max-w-none" />
        </div>
      </div>

      <div className="bg-graphite text-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7 px-5 sm:px-6 py-9">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-[15px] text-silver">{s.label}</dt>
              <dd className="font-display-wide whitespace-nowrap text-[clamp(1.125rem,6vw,1.375rem)] sm:text-[1.75rem] font-semibold tracking-tight">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
