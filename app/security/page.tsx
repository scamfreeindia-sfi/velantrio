import { Metadata } from "next";
import { PageShell } from "../Components/site/PageShell";
import { PageHero } from "../Components/site/PageHero";
import { Feature } from "../Components/site/Feature";
import { Reveal } from "../Components/site/Reveal";
import { PageSection } from "../Components/site/PageSection";
import { ShieldCheck, Lock, Eye, Database } from "lucide-react";

export const metadata: Metadata = {
  title: "Security & Governance",
  description: "Learn about Velantrio's information security practices, role-based access control, clean-desk policy, and mutual NDA governance.",
  alternates: {
    canonical: "/security/",
  },
};

export default function SecurityPage() {
  return (
    <PageShell>
      <PageHero title="Security & Data Governance" subtitle="Information security is the foundational pillar of Velantrio. We implement enterprise-grade protocols to ensure all client data remains strictly confidential, tamper-proof, and fully compliant with global standards." />
      <PageSection tone="steel">
          <div className="grid sm:grid-cols-2 gap-x-14 gap-y-12">
            <Reveal><Feature icon={ShieldCheck} title="Clean-Desk & Endpoint Policy">No external recording devices on the floor, clean-desk policy enforcement, and scheduled internal security reviews.</Feature></Reveal>
            <Reveal><Feature icon={Lock} title="Encrypted Data Transfers">Data in transit (TLS 1.3) and stored project files are protected with encrypted channels and managed key access.</Feature></Reveal>
            <Reveal><Feature icon={Eye} title="Role-Based Access Control">Strict Least-Privilege access principles ensure only designated analysts can view authorized project partitions.</Feature></Reveal>
            <Reveal><Feature icon={Database} title="Access-Controlled Facility">Delivery teams work in physically secured offices with biometric entry logging and 24/7 operational oversight.</Feature></Reveal>
          </div>

          </PageSection>
      <PageSection width="narrow">
          <div className="space-y-10 text-lg text-muted-foreground leading-relaxed">
            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">Contractual Confidentiality &amp; Governance</h2>
              <p>
                Velantrio executes a mutual NDA on every engagement and follows client-defined data handling instructions, role-based access control, and internal operational reviews to support audit readiness.
              </p>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">Personnel Screening & Training</h2>
              <p>
                Every employee undergoes background verification and mandatory confidentiality training before accessing any operational system. Clean-desk policies and zero-recording rules are strictly enforced across our delivery floor.
              </p>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">Security Point of Contact</h2>
              <p>
                For security inquiries, audit requests, or vulnerability disclosures, contact our security officer directly at:
                <br />
                <a href="mailto:security@velantrio.com" className="text-primary font-semibold hover:underline mt-1 inline-block">security@velantrio.com</a>
              </p>
            </section>
          </div>
      </PageSection>
    </PageShell>
  );
}
