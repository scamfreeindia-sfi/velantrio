import { VERIFIED_ACCURACY } from "../data/company";
import { ButtonLink } from "./site/ButtonLink";
import { HeroGlobe } from "./home/HeroGlobe";

const stats = [
  { value: VERIFIED_ACCURACY, label: "Validation accuracy" },
  { value: "40–60%", label: "Direct cost savings" },
  { value: "< 2h", label: "SLA response" },
  { value: "24/7", label: "Operations hub" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white bg-[radial-gradient(70%_90%_at_85%_100%,#1450b8_0%,transparent_70%)]">
      <HeroGlobe className="pointer-events-none absolute -right-48 top-16 w-[34rem] opacity-25 sm:-right-32 lg:right-[max(-4rem,calc(50%-44rem))] lg:top-24 lg:w-[38rem] lg:opacity-100" />

      <div className="relative mx-auto flex min-h-[min(100svh,58rem)] max-w-7xl flex-col px-5 sm:px-6 pt-32 pb-20 lg:pb-24">
        <div className="my-auto max-w-2xl">
          <p className="text-base font-medium text-ice animate-fade-up motion-reduce:animate-none">
            Mohali &amp; Chandigarh Delivery Center
          </p>
          <h1 className="mt-5 text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-balance">
            Business Solutions &amp; Dedicated Offshore Teams Built for Scale
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ice text-pretty">
            Velantrio helps international businesses streamline operations, access skilled talent in India,
            and scale efficiently across IT consulting, AI solutions, web &amp; CRM development, digital operations, Business Process Outsourcing and tele data validation.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <ButtonLink href="/contact">Request a Custom Proposal</ButtonLink>
            <ButtonLink href="/case-studies" variant="outline">View Proven Case Studies</ButtonLink>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 border-t border-white/20 pt-7">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-sm text-ice">{s.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
