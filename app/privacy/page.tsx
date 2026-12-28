import { Metadata } from "next";
import { PageShell } from "../Components/site/PageShell";
import { PageHero } from "../Components/site/PageHero";
import { PageSection } from "../Components/site/PageSection";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Our commitment to protecting your data and privacy. Learn how Velantrio handles information in compliance with global standards.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero width="narrow" title="Privacy Policy" subtitle="Effective Date: May 4, 2026" />
      <PageSection width="narrow">
          <div className="space-y-10 text-lg text-muted-foreground leading-relaxed">
            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">1. Introduction</h2>
              <p>
                At Velantrio (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), we respect your privacy and are committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you when you visit velantrio.com and our practices for collecting, using, and safeguarding that data.
              </p>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">2. Information We Collect</h2>
              <p>We collect information you explicitly provide when submitting inquiries or requesting SLA proposals:</p>
              <ul className="list-disc pl-5 mt-3 space-y-2">
                <li>Contact details (name, corporate email address, phone number, company name).</li>
                <li>Project requirements, record volume estimates, and operational specifications.</li>
                <li>Technical logs and standard analytics regarding website traffic and performance.</li>
              </ul>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">3. Use of Information</h2>
              <p>Information gathered is utilized exclusively to evaluate service requirements, provide customized proposals, manage active client workflows, and fulfill contractual SLA commitments. We never sell, lease, or monetize your contact or business information.</p>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">4. Security & Data Protection</h2>
              <p>
                We employ industry-standard administrative, physical, and technical safeguards (including TLS 1.3 encryption and access-controlled databases) to protect against unauthorized disclosure or loss of information.
              </p>
            </section>

            <section className="border-t border-border pt-8">
              <h2 className="font-display-wide mb-3 text-2xl font-semibold tracking-tight text-foreground">5. Inquiries & Data Rights</h2>
              <p>
                To request data deletion, review collected information, or ask questions regarding our privacy practices, please contact our data governance team at:
                <br />
                <a href="mailto:info@velantrio.com" className="text-primary font-semibold hover:underline mt-1 inline-block">info@velantrio.com</a>
              </p>
            </section>
          </div>
      </PageSection>
    </PageShell>
  );
}
