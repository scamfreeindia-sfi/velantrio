import { companyProfile } from "../../data/company";
import { ButtonLink } from "./ButtonLink";
import { Reveal } from "./Reveal";

export function ClosingCta({
  title = companyProfile.shortTagline,
  text,
  href = "/contact",
  label = "Partner With Us",
}: {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="section-band bg-graphite text-white facet-dark edge-rise">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-6 grid lg:grid-cols-[1fr_auto] gap-10 lg:items-end">
        <div>
        <h2 className="font-display-wide text-[clamp(2.125rem,4.2vw,3.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-balance">
          {title}
        </h2>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-silver text-pretty">{text}</p>}
        </div>
        <div>
          <ButtonLink href={href}>{label}</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
