import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industriesData } from "@/app/data/industries";
import { ClosingCta } from "@/app/Components/site/ClosingCta";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";
import { Reveal } from "@/app/Components/site/Reveal";

export const metadata: Metadata = {
  title: "Industry Outsourcing Solutions",
  description: "Explore how Velantrio's specialized outsourcing services empower businesses across Banking, E-commerce, Healthcare, and more.",
  alternates: {
    canonical: "/industries/",
  },
};

export default function IndustriesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Sector Specializations"
        title="Tailored Solutions for Every Industry"
        subtitle="Explore how Velantrio's dedicated operational pods empower global enterprises across specialized verticals."
      />
      <PageSection tone="steel" beforeRise>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.values(industriesData).map((industry, i) => (
            <Reveal key={industry.slug} delay={(i % 3) * 90}>
              <Link
                href={`/industries/${industry.slug}`}
                className="home-card home-card-lift group flex flex-col p-7 sm:p-8 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
              >
                <industry.icon className="h-8 w-8 text-primary" strokeWidth={1.75} aria-hidden />
                <h2 className="font-display-wide mt-8 text-[1.375rem] font-semibold tracking-tight text-foreground">{industry.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{industry.description}</p>
                <span className="mt-auto pt-7 flex items-center justify-between text-base font-semibold text-primary">
                  Explore sector blueprint
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </PageSection>
      <ClosingCta />
    </PageShell>
  );
}
