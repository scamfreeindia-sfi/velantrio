import { Metadata } from "next";
import { ResourceList } from "@/app/Components/ResourceList";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";

export const metadata: Metadata = {
  title: "Outsourcing Guides & Resources",
  description: "Free guides to outsourcing costs, data validation, BPO, offshore teams and AI automation. Every guide can be read in full on this site.",
  alternates: {
    canonical: "/resources/",
  },
};

export default function ResourcesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resources & Guides"
        title="Outsourcing Guides You Can Read Now"
        subtitle="Practical answers on cost, data quality, team models and automation. No form to fill in."
      />
      <PageSection tone="steel">
        <ResourceList />
      </PageSection>
    </PageShell>
  );
}
