import { Metadata } from "next";
import { Header } from "@/app/Components/Header";
import { Footer } from "@/app/Components/Footer";
import { SectionHeader } from "@/app/Components/SectionHeader";
import { ShieldCheck, Lock, Activity, Globe, CheckCircle2 } from "lucide-react";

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
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-32 pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            as="h1"
            eyebrow="Security & Governance"
            title={<>Operational Security &amp; <span className="text-primary">Governance</span></>}
            subtitle="Giving risk-aware procurement and operations teams confidence through mutual NDAs, role-based access control, and transparent daily reporting."
          />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {complianceFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-card p-7 shadow-xs hover:border-primary/40 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-5">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground tracking-tight mb-2">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
