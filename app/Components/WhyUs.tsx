import {
  Workflow,
  Database,
  TrendingDown,
  ShieldCheck,
  Landmark,
  Users2,
  Check,
  X,
} from "lucide-react";
import { SectionHeading } from "./site/SectionHeading";
import { Reveal } from "./site/Reveal";
import { VERIFIED_ACCURACY } from "../data/company";

const features = [
  {
    icon: Workflow,
    title: "Zero-Disruption Migration Blueprint",
    desc: "A proven 4-stage migration protocol (Discovery, Parallel Pilot, Quality Calibration, Full Go-Live) supporting seamless transitions for critical workflows.",
  },
  {
    icon: TrendingDown,
    title: "40–60% Direct Operational Savings",
    desc: "Significantly lower your overhead while retaining final decision authority, audit rights, and real-time SLA transparency.",
  },
  {
    icon: ShieldCheck,
    title: "Governance",
    desc: "Strict data confidentiality, clean-desk policy, role-based access control, and mutual NDA on every engagement.",
  },
  {
    icon: Database,
    title: `${VERIFIED_ACCURACY} Data Accuracy`,
    desc: "Dual-layer human validation combined with verification workflows ensures invalid records and disconnected entries are filtered out, measured per batch and reported daily.",
  },
  {
    icon: Landmark,
    title: "Dedicated Operational Pods",
    desc: "Named Account Directors and daily QA reporting ensure consistent alignment with your operational KPIs and organizational milestones.",
  },
  {
    icon: Users2,
    title: "Skilled Domain Talent in Mohali",
    desc: "Direct access to educated, fluent professionals trained specifically in international BPO, financial analysis, and customer care.",
  },
];

const comparisons = [
  {
    metric: "Onboarding & Ramp-Up Time",
    inHouse: "2 to 4 months (recruiting, training, hardware)",
    velantrio: "5 to 14 business days (pre-trained dedicated pods)",
  },
  {
    metric: "Data Accuracy & QA SLA",
    inHouse: "Variable (dependent on internal turnover)",
    velantrio: `${VERIFIED_ACCURACY} multi-stage QA, measured per batch and reported daily`,
  },
  {
    metric: "Cost & Overhead Structure",
    inHouse: "High fixed salaries, real estate, hardware & benefits",
    velantrio: "40–60% lower all-inclusive scalable monthly rate",
  },
  {
    metric: "Operational Coverage",
    inHouse: "Standard 8-hour single shift",
    velantrio: "24/7/365 continuous multi-shift production",
  },
  {
    metric: "Scale Elasticity",
    inHouse: "Slow, expensive hiring or painful layoffs",
    velantrio: "Scale up or down in 48 hours without friction",
  },
];

export function WhyUs() {
  return (
    <>
      <section
        id="why"
        className="section-stack bg-navy text-white bg-[radial-gradient(90%_80%_at_50%_100%,#1450b8_0%,transparent_75%)]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            onDark
            eyebrow="The Velantrio Advantage"
            title="Institutional Reliability. Measurable ROI."
            subtitle="Why COOs, Operations Directors, and Founders choose Velantrio over expensive in-house overhead or generic agencies."
          />
          <div className="mt-14 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 90}>
                <div className="border-t border-white/20 pt-7">
                  <f.icon className="h-7 w-7 text-ice" strokeWidth={1.5} aria-hidden />
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-3 text-base text-ice leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="compare" className="section-stack bg-card">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading
            title="In-House Operations vs. Velantrio Managed Pods"
            subtitle="A transparent breakdown of how our delivery model eliminates infrastructure drag and operational risk."
          />
          <Reveal className="mt-14">
            <table className="block md:table w-full text-left text-base border-separate border-spacing-0">
              <thead className="sr-only md:not-sr-only md:table-header-group">
                <tr>
                  <th scope="col" className="w-[26%] p-6 font-semibold text-foreground">Operational Dimension</th>
                  <th scope="col" className="w-[34%] p-6 font-medium text-muted-foreground">Traditional In-House Ops</th>
                  <th scope="col" className="w-[40%] p-6 font-semibold text-white bg-navy-soft rounded-t-3xl">Velantrio Managed Pods</th>
                </tr>
              </thead>
              <tbody className="block md:table-row-group">
                {comparisons.map((row, i) => (
                  <tr key={row.metric} className="block md:table-row mb-6 md:mb-0 overflow-hidden rounded-3xl md:rounded-none border border-border md:border-0">
                    <th scope="row" className="block md:table-cell p-5 md:p-6 font-semibold text-foreground md:border-t border-border">
                      {row.metric}
                    </th>
                    <td className="block md:table-cell px-5 pb-5 md:p-6 text-muted-foreground md:border-t border-border">
                      <span className="flex items-start gap-3">
                        <X className="mt-1 h-4 w-4 shrink-0" aria-hidden />
                        <span><span className="md:hidden font-medium">In-house: </span>{row.inHouse}</span>
                      </span>
                    </td>
                    <td className={`block md:table-cell p-5 md:p-6 font-medium text-white bg-navy-soft md:border-t border-white/15 ${i === comparisons.length - 1 ? "md:rounded-b-3xl" : ""}`}>
                      <span className="flex items-start gap-3">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-ice" aria-hidden />
                        <span><span className="md:hidden">Velantrio: </span>{row.velantrio}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>
    </>
  );
}
