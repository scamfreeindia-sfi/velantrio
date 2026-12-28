import { Metadata } from "next";
import { ResourceList } from "@/app/Components/ResourceList";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";

export const metadata: Metadata = {
  title: "Resources Hub",
  description: "Industry articles, whitepapers, guides, and company updates to help you navigate outsourcing and data operations.",
  alternates: {
    canonical: "/resources/",
  },
};

export default function ResourcesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Resources & Guides"
        title="Operational Knowledge & Executive Guides"
        subtitle="Explore our library of whitepapers, SLA blueprints, and case analysis designed for operations directors and COOs."
      />
      <PageSection tone="steel">
        <ResourceList />
      </PageSection>
    </PageShell>
  );
}
