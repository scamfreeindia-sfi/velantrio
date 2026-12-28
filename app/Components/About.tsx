import { Clock, Lock, Wifi } from "lucide-react";
import { OfficeGallery } from "./OfficeGallery";
import { Feature } from "./site/Feature";
import { PageSection } from "./site/PageSection";
import { Reveal } from "./site/Reveal";
import { SectionHeading } from "./site/SectionHeading";

const facility = [
  { icon: Wifi, title: "Dual Gigabit Fiber", desc: "Redundant carrier links for high-availability connectivity" },
  { icon: Lock, title: "Clean-Desk & Biometrics", desc: "Zero external recording devices allowed on the floor" },
  { icon: Clock, title: "24/7/365 Production", desc: "Continuous dual-shift supervisor coverage" },
];

const leaders = [
  {
    name: "Pardeep Singh",
    role: "Founder",
    initials: "PS",
    bio: "Driving Velantrio's strategic expansion, institutional client partnerships, and offshore delivery frameworks. Committed to high-trust governance, data security, and long-term client value across BPO and technology verticals.",
    focus: ["Enterprise Partnerships", "Strategic Expansion", "Institutional Trust"],
  },
  {
    name: "Ankit Sharma",
    role: "Co-Founder & CEO",
    initials: "AS",
    bio: "Spearheading day-to-day operational execution, technology integration, and client SLA compliance. Leading cross-functional teams in Mohali to maintain rigorous quality benchmarks and 24/7 international delivery standards.",
    focus: ["Operational Governance", "Quality Assurance & QA", "SLA Management"],
  },
];

/** Facility, office photos and leadership for the About page. */
export function About() {
  return (
    <>
      <PageSection tone="graphite">
        <SectionHeading
          onDark
          eyebrow="Primary Delivery Hub"
          title="Mohali Delivery Infrastructure"
          subtitle="Located in Sector 83, JLPL Industrial Area, SAS Nagar (Mohali), Punjab. Built with role-based access control, clean-desk policy, power redundancies, and 24/7 physical access control."
        />
        <div className="mt-14 lg:mt-20 grid md:grid-cols-3 gap-10">
          {facility.map((f, i) => (
            <Reveal key={f.title} delay={i * 90}>
              <Feature onDark icon={f.icon} title={f.title}>{f.desc}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <OfficeGallery />
      </PageSection>

      <PageSection id="leadership" tone="steel">
        <SectionHeading
          eyebrow="Executive Governance"
          title="Guided by Experienced Leadership"
          subtitle="Meet the executive leadership ensuring operational discipline, client success, and strict quality governance."
        />
        <div className="mt-14 lg:mt-20 grid md:grid-cols-2 gap-6">
          {leaders.map((leader, i) => (
            <Reveal key={leader.name} delay={i * 90}>
              <div className="home-card p-7 sm:p-10">
                <div className="flex items-center gap-5">
                  <div aria-hidden className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-cobalt text-xl font-semibold text-white">
                    {leader.initials}
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-foreground">{leader.name}</h3>
                    <p className="mt-1 text-base font-medium text-primary">{leader.role}</p>
                  </div>
                </div>
                <p className="mt-7 text-base leading-relaxed text-muted-foreground">{leader.bio}</p>
                <p className="mt-6 text-[15px] font-medium text-foreground">{leader.focus.join(" · ")}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </PageSection>
    </>
  );
}
