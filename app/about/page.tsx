import { Metadata } from "next";
import { About } from "../Components/About";
import { ClosingCta } from "../Components/site/ClosingCta";
import { PageHero } from "../Components/site/PageHero";
import { PageSection } from "../Components/site/PageSection";
import { PageShell } from "../Components/site/PageShell";
import { SectionHeading } from "../Components/site/SectionHeading";
import { companyFacts, companyProfile, keyServices } from "../data/company";
import { industriesData } from "../data/industries";

const facts = [
  { label: "Company", value: `${companyFacts.name} (also known as ${companyFacts.alternateName})` },
  { label: "Founded", value: companyFacts.founded },
  { label: "What we do", value: "Outsourcing, dedicated offshore teams, IT consulting, software development and data validation" },
  { label: "Delivery center", value: `${companyFacts.street}, ${companyFacts.city}, ${companyFacts.region} ${companyFacts.postalCode}, India` },
  { label: "Leadership", value: companyFacts.leaders.map((leader) => `${leader.name}, ${leader.role}`).join("; ") },
  { label: "Services", value: keyServices.map((service) => service.shortTitle).join(", ") },
  { label: "Industries", value: Object.values(industriesData).map((industry) => industry.title).join(", ") },
  { label: "Hours of operation", value: "24 hours a day, 7 days a week" },
  { label: "GSTIN", value: companyFacts.gstin },
  { label: "Contact", value: `${companyFacts.email}, ${companyFacts.phone}` },
];

export const metadata: Metadata = {
  title: "About Us: Outsourcing Company in Mohali",
  description: `${companyProfile.headlineLead} ${companyProfile.tagline}`,
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow={companyProfile.shortTagline}
        title="About Velantrio"
        subtitle={
          <>
            <p>{companyProfile.headlineLead}</p>
            <p>{companyProfile.globalDelivery}</p>
          </>
        }
      />
      <PageSection>
        <SectionHeading title="Velantrio at a glance" />
        <dl className="mt-10 border-b border-border">
          {facts.map((fact) => (
            <div key={fact.label} className="grid gap-1 border-t border-border py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="text-base font-semibold text-foreground">{fact.label}</dt>
              <dd className="text-base leading-relaxed text-muted-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </PageSection>
      <About />
      <ClosingCta />
    </PageShell>
  );
}
