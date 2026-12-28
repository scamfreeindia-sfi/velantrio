import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { industriesData } from "@/app/data/industries";
import { ButtonLink } from "@/app/Components/site/ButtonLink";
import { ClosingCta } from "@/app/Components/site/ClosingCta";
import { Feature } from "@/app/Components/site/Feature";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";
import { Reveal } from "@/app/Components/site/Reveal";
import { SectionHeading } from "@/app/Components/site/SectionHeading";

export function generateStaticParams() {
  return Object.keys(industriesData).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = industriesData[slug as keyof typeof industriesData];
  
  if (!industry) return { title: "Industry Not Found" };

  return {
    title: `${industry.title} Outsourcing Solutions`,
    description: industry.description,
    alternates: {
      canonical: `/industries/${slug}/`,
    },
    openGraph: {
      images: ["/og-image.png"],
      title: `${industry.title} Outsourcing`,
      description: industry.description,
    },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = industriesData[slug as keyof typeof industriesData];

  if (!industry) {
    notFound();
  }

  return (
    <PageShell>
      <PageHero
        back={{ href: "/industries", label: "Back to all industries" }}
        title={`${industry.title} Outsourcing Solutions`}
        subtitle={industry.fullDescription}
      >
        <ButtonLink href="/contact">Request Custom Sector SLA</ButtonLink>
      </PageHero>

      <PageSection>
        <div className="grid md:grid-cols-3 gap-10 lg:gap-14">
          {industry.benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 90}>
              <Feature icon={benefit.icon} title={benefit.title}>{benefit.desc}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection tone="steel" beforeRise>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          <SectionHeading layout="stacked" eyebrow="Specialized Capabilities" title="Core Operational Deliverables" />
          <Reveal>
            <ul className="border-b border-foreground/15">
              {industry.services.map((service) => (
                <li key={service} className="flex items-center gap-4 border-t border-foreground/15 py-5 text-lg font-medium text-foreground">
                  <Check className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                  {service}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </PageSection>
      <ClosingCta />
    </PageShell>
  );
}
