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
    <section className="section-stack bg-navy text-white bg-[radial-gradient(80%_120%_at_50%_0%,#1450b8_0%,transparent_75%)]">
      <Reveal className="mx-auto max-w-3xl px-5 sm:px-6 text-center">
        <h2 className="text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-balance">
          {title}
        </h2>
        {text && <p className="mt-6 text-lg leading-relaxed text-ice text-pretty">{text}</p>}
        <div className="mt-10">
          <ButtonLink href={href}>{label}</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
