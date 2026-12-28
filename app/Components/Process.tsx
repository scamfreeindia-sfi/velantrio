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
    <section id="process" className="section-stack bg-tint">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Operational Blueprint"
          title={<>A Structured, <span className="whitespace-nowrap">Zero-Disruption</span> Onboarding</>}
          subtitle="How we calibrate, onboard, and execute your operations with institutional precision and zero downtime."
        />
        <ol className="mt-14 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
          {steps.map((s, i) => (
            <li key={s.step} className="relative">
              {i < steps.length - 1 && (
                <span aria-hidden className="hidden lg:block absolute left-14 -right-8 top-7 h-px bg-primary/35" />
              )}
              <Reveal delay={i * 110}>
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-navy-soft text-base font-semibold text-white">
                  {s.step}
                </span>
                <p className="mt-6 text-sm font-medium text-primary">{s.phase}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{s.title}</h3>
                <p className="mt-3 text-base text-muted-foreground leading-relaxed">{s.desc}</p>
                <ul className="mt-5 space-y-2.5">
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
