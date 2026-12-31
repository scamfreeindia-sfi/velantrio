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
    desc: "A 4-stage migration protocol (Discovery, Parallel Pilot, Quality Calibration, Full Go-Live) supporting seamless transitions for critical workflows.",
  },
  {
    icon: TrendingDown,
    title: "Lower Operating Overhead",
    desc: "Avoid the cost of recruiting, equipping and housing a team while retaining final decision authority, audit rights, and real-time SLA transparency.",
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
    velantrio: "One monthly rate covering people, workplace and supervision",
  },
  {
    metric: "Operational Coverage",
    inHouse: "Standard 8-hour single shift",
    velantrio: "24/7/365 continuous multi-shift production",
  },
  {
    metric: "Scale Elasticity",
    inHouse: "Slow, expensive hiring or painful layoffs",
    velantrio: "Scale up or down within the notice period in your contract",
  },
];

export function WhyUs() {
  return (
    <>
      <section
        id="why"
        className="section-band bg-graphite text-white facet-dark edge-rise"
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
                  <f.icon className="h-7 w-7 text-silver" strokeWidth={1.5} aria-hidden />
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-3 text-base text-silver leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="compare" className="section-band bg-card">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            title="In-House Operations vs. Velantrio Managed Pods"
            subtitle="A transparent breakdown of how our delivery model eliminates infrastructure drag and operational risk."
          />
          <Reveal className="mt-14">
            <table className="w-full table-fixed text-left text-xs min-[400px]:text-[13px] sm:text-sm md:text-base border-separate border-spacing-0">
              <thead className="align-bottom">
                <tr>
                  <th scope="col" className="w-[30%] md:w-[26%] px-1.5 py-3 sm:p-4 md:p-6 font-semibold text-foreground">Operational Dimension</th>
                  <th scope="col" className="w-[33%] md:w-[34%] px-1.5 py-3 sm:p-4 md:p-6 font-medium text-muted-foreground">Traditional In-House Ops</th>
                  <th scope="col" className="w-[37%] md:w-[40%] px-1.5 py-3 sm:p-4 md:p-6 font-semibold text-white bg-cobalt">Velantrio Managed Pods</th>
                </tr>
              </thead>
              <tbody className="align-top md:align-middle">
                {comparisons.map((row) => (
                  <tr key={row.metric}>
                    <th scope="row" className="px-1.5 py-3 sm:p-4 md:p-6 font-semibold text-foreground border-t border-border">
                      {row.metric}
                    </th>
                    <td className="px-1.5 py-3 sm:p-4 md:p-6 text-muted-foreground border-t border-border">
                      <span className="flex items-start gap-3">
                        <X className="mt-1 hidden h-4 w-4 shrink-0 sm:block" aria-hidden />
                        <span>{row.inHouse}</span>
                      </span>
                    </td>
                    <td className="px-1.5 py-3 sm:p-4 md:p-6 font-medium text-white bg-cobalt border-t border-white/15">
                      <span className="flex items-start gap-3">
                        <Check className="mt-1 hidden h-4 w-4 shrink-0 sm:block text-silver" aria-hidden />
                        <span>{row.velantrio}</span>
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
