import { Metadata } from "next";
import { PageShell } from "../Components/site/PageShell";
import { PageHero } from "../Components/site/PageHero";
import { PageSection } from "../Components/site/PageSection";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read the terms and conditions for using Velantrio's services and website.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero width="narrow" title="Terms of Service" subtitle="Effective Date: May 4, 2026" />
      <PageSection width="narrow">
          <div className="space-y-10 text-lg text-muted-foreground leading-relaxed">
            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">1. Acceptance of Terms</h2>
              <p>
                By accessing and using velantrio.com, you agree to be bound by these Terms of Service. If you are entering into a commercial Master Services Agreement (MSA) or Statement of Work (SOW) with Velantrio, the terms of that agreement govern the specific operational deliverables and SLAs.
              </p>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">2. Service Delivery & Statements of Work</h2>
              <p>
                Velantrio provides BPO, KPO, tele-data validation, and technology development services. Commercial engagements are defined by written agreements specifying accuracy benchmarks, escalation paths, and delivery schedules.
              </p>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">3. Confidentiality & IP Ownership</h2>
              <p>
                All client proprietary data, customer records, and custom workflows remain the exclusive intellectual property of the client. Velantrio retains ownership of its underlying platform code, proprietary training methodologies, and delivery architectures.
              </p>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">4. Governing Jurisdiction</h2>
              <p>
                These Terms are governed by the laws of India. Any disputes arising in connection with website usage or general inquiries are subject to the exclusive jurisdiction of the competent courts in Sahibzada Ajit Singh Nagar (Mohali) / Chandigarh, India.
              </p>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">5. Legal Contact</h2>
              <p>
                For legal inquiries or notices, contact our compliance counsel at:
                <br />
                <a href="mailto:info@velantrio.com" className="text-primary font-semibold hover:underline mt-1 inline-block">info@velantrio.com</a>
              </p>
            </section>
          </div>
      </PageSection>
    </PageShell>
  );
}
