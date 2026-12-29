import Link from "next/link";
import { ArrowRight, Cpu, ShieldCheck, Users2 } from "lucide-react";
import { companyProfile, partnershipPillars, VERIFIED_ACCURACY } from "../../data/company";
import { SectionHeading } from "../site/SectionHeading";
import { Reveal } from "../site/Reveal";

const stats = [
  { value: "140+", label: "Global Clients", sub: "US, UK, EU & APAC" },
  { value: "450+", label: "Projects Delivered", sub: "Zero SLA breaches" },
  { value: "24/7", label: "Active Operations", sub: "Round-the-clock hub" },
  { value: VERIFIED_ACCURACY, label: "Data Accuracy SLA", sub: "Measured per batch and reported daily" },
];

const pillarIcons = [Users2, ShieldCheck, Cpu];

/** `intro` is off on the About page, where the hero already carries that text. */
export function HomeAbout({ intro = true }: { intro?: boolean }) {
  return (
    <section id="about" className="section-band bg-card sm:col-4 lg:col-6">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          <div>
            <SectionHeading layout="stacked" eyebrow="About Velantrio" title="Your Extended Team. Your Growth Partner." />
            <Reveal className="mt-7 space-y-5 text-lg leading-relaxed text-muted-foreground">
              {intro && (
                <>
                  <p className="text-foreground">{companyProfile.headlineLead}</p>
                  <p>{companyProfile.globalDelivery}</p>
                </>
              )}
              <p>{companyProfile.partnershipStatement}</p>
              {intro && <Link
                href="/about"
                className="group inline-flex items-center gap-2 pt-2 text-base font-semibold text-primary"
              >
                <span className="border-b border-primary/40 pb-1 group-hover:border-primary transition-colors">
                  Explore Our Company &amp; Leadership
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Link>}
            </Reveal>
          </div>

          <Reveal delay={120}>
            <dl className="grid grid-cols-2 gap-x-5 sm:gap-x-10">
              {stats.map((s) => (
                <div key={s.label} className="border-t border-border py-6 sm:py-8">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block whitespace-nowrap text-[clamp(1.25rem,7vw,2.25rem)] sm:text-4xl lg:text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] text-primary">
                      {s.value}
                    </span>
                    <span aria-hidden className="mt-3 block text-base font-semibold text-foreground">{s.label}</span>
                    <span className="mt-1 block text-[15px] text-muted-foreground">{s.sub}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 lg:mt-24 grid md:grid-cols-3 gap-10 lg:gap-14">
          {partnershipPillars.map((pillar, i) => {
            const Icon = pillarIcons[i];
            return (
              <Reveal key={pillar.title} delay={i * 90}>
                <Icon className="h-7 w-7 text-primary" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">{pillar.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{pillar.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
