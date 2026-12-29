import { Check } from "lucide-react";
import { SectionHeading } from "./site/SectionHeading";
import { Reveal } from "./site/Reveal";

const steps = [
  {
    step: "01",
    phase: "Phase 1: Week 1",
    title: "Discovery & Security Protocol",
    desc: "We analyze your existing workflows, establish strict SLA parameters, sign mutual NDAs, and configure encrypted API/SFTP data intake channels.",
    highlights: ["SLA & KPI benchmark definition", "Encrypted 256-bit data pipelines", "Mutual NDA & compliance sign-off"],
  },
  {
    step: "02",
    phase: "Phase 2: Week 2",
    title: "Parallel Pilot & QA Calibration",
    desc: "A controlled pilot phase is executed alongside your team to calibrate accuracy standards, benchmark turnaround, and train dedicated analysts.",
    highlights: ["Batch QA audit on pilot records", "Workflow & error-rate calibration", "Zero disruption to existing ops"],
  },
  {
    step: "03",
    phase: "Phase 3: Ongoing",
    title: "Full-Scale 24/7 Operations",
    desc: "Live production shifts to our Mohali delivery hub with automated pipelines and dual-layer human verification running seamlessly around the clock.",
    highlights: ["24/7/365 active shift coverage", "Dual analyst verification loop", "Real-time ticket & lead ingestion"],
  },
  {
    step: "04",
    phase: "Phase 4: Governance",
    title: "SLA Delivery & Reporting",
    desc: "Outputs are delivered on schedule with daily performance reports, statistical QA audits, and regular executive governance reviews.",
    highlights: ["Daily accuracy scorecards", "Dedicated Account Manager", "Continuous efficiency optimization"],
  },
];

export function Process() {
  return (
    <section id="process" className="section-band bg-steel">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Operational Blueprint"
          title={<>A Structured, <span className="whitespace-nowrap">Zero-Disruption</span> Onboarding</>}
          subtitle="How we calibrate, onboard, and execute your operations with institutional precision and zero downtime."
        />
        <ol className="mt-10 sm:mt-14 lg:mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 sm:gap-y-14 lg:items-start">
          {steps.map((s, i) => (
            // On phones the steps form a vertical timeline.
            // On wide screens each step starts higher than the last, so the row climbs like the logo arrow.
            <li key={s.step} className={["lg:mt-48", "lg:mt-32", "lg:mt-16", "lg:mt-0"][i]}>
              <Reveal delay={i * 110} className={`relative max-sm:pl-15 ${i < steps.length - 1 ? "max-sm:pb-10" : ""}`}>
                {i < steps.length - 1 && (
                  <span aria-hidden className="absolute left-5 top-11 bottom-0 w-0.5 -translate-x-1/2 bg-cobalt/25 sm:hidden" />
                )}
                <span aria-hidden className={`mb-7 hidden sm:block h-2 -skew-x-[30deg] ${["bg-foreground/25", "bg-foreground/50", "bg-cobalt", "bg-action"][i]}`} />
                <span className="font-display-wide font-semibold tracking-tight max-sm:absolute max-sm:left-0 max-sm:top-0 max-sm:flex max-sm:h-10 max-sm:w-10 max-sm:items-center max-sm:justify-center max-sm:rounded-sm max-sm:bg-cobalt max-sm:text-base max-sm:text-white sm:block sm:text-5xl sm:text-primary">
                  {s.step}
                </span>
                <p className="sm:mt-6 text-sm font-medium text-primary">{s.phase}</p>
                <h3 className="mt-1 sm:mt-2 text-lg sm:text-xl font-semibold leading-snug tracking-tight text-foreground">{s.title}</h3>
                <p className="mt-2 sm:mt-3 text-[15px] sm:text-base text-muted-foreground leading-relaxed">{s.desc}</p>
                <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-2.5">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[15px] text-foreground">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-1" aria-hidden />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
