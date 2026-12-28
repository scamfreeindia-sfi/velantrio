import { Metadata } from "next";
import { Activity, CheckCircle2, Globe, Lock, ShieldCheck } from "lucide-react";
import { Feature } from "@/app/Components/site/Feature";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";
import { Reveal } from "@/app/Components/site/Reveal";

export const metadata: Metadata = {
  title: "Governance & Practices | Velantrio",
  description: "Learn about Velantrio's commitment to role-based access control, clean-desk policy, business continuity, and mutual NDA governance.",
  alternates: {
    canonical: "/compliance/",
  },
};

const complianceFeatures = [
  {
    icon: ShieldCheck,
    title: "Security-First Operating Model",
    description: "Operational security protocols designed to protect sensitive client workflows using encrypted transfer channels and restricted endpoint access.",
  },
  {
    icon: Lock,
    title: "Mutual NDA & Access Control",
    description: "Mutual NDA on every engagement paired with role-based access control so only authorized personnel access dedicated client partitions.",
  },
  {
    icon: Activity,
    title: "Business Continuity & Availability",
    description: "Dual internet feeds, redundant power backups, and failover protocols support continuous 24/7 delivery operations.",
  },
  {
    icon: Globe,
    title: "Client-Scoped Data Governance",
    description: "Clean-desk policy, documented data retention schedules, and client-specific handling workflows for international teams.",
  },
  {
    icon: CheckCircle2,
    title: "Multi-Stage QA Governance",
    description: "Structured dual-layer quality assurance with SLA-backed accuracy, measured per batch and reported daily.",
  },
];

export default function CompliancePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Security & Governance"
        title="Operational Security & Governance"
        subtitle="Giving risk-aware procurement and operations teams confidence through mutual NDAs, role-based access control, and transparent daily reporting."
      />
      <PageSection>
        <div className="grid sm:grid-cols-2 gap-x-14 gap-y-14">
          {complianceFeatures.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 2) * 90}>
              <Feature icon={feature.icon} title={feature.title}>{feature.description}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
