import { Metadata } from "next";
import { Check } from "lucide-react";
import { ClosingCta } from "@/app/Components/site/ClosingCta";
import { ButtonLink } from "@/app/Components/site/ButtonLink";
import { EmptyState } from "@/app/Components/site/EmptyState";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";
import { Reveal } from "@/app/Components/site/Reveal";
import { VERIFIED_ACCURACY } from "@/app/data/company";

// Set to true once the client, figures and permission behind every case study below are documented.
// Then add "/case-studies/" back to app/sitemap.ts and the footer.
const SHOW_CASE_STUDIES: boolean = false;

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Read how Velantrio solves complex back-office and data challenges across various industries.",
  alternates: {
    canonical: "/case-studies/",
  },
  ...(SHOW_CASE_STUDIES ? {} : { robots: { index: false, follow: true } }),
};

const caseStudies = [
  {
    title: "Scaling Customer Support for a Global Fintech",
    industry: "Banking & Finance",
    challenge: "The client faced a 300% surge in support tickets during a product launch, causing SLA breaches and customer dissatisfaction.",
    solution: "Deployed a trained team of 50 omnichannel support agents within 14 days, implementing our proprietary multi-tier triage protocol.",
    results: [
      "Reduced average response time from 4 hours to 15 minutes.",
      "Achieved 98% CSAT score within the first month.",
      "Zero SLA breaches maintained after week 2."
    ]
  },
  {
    title: "Streamlining Medical Billing for a Healthcare Network",
    industry: "Healthcare",
    challenge: "High claim denial rates (18%) and a backlog of 45 days in medical coding, severely impacting cash flow.",
    solution: "Integrated a dedicated team of trained medical coders and implemented a rigorous 3-tier quality assurance process for all outgoing claims.",
    results: [
      "Reduced claim denial rate from 18% to 2.1%.",
      "Cleared the 45-day backlog in 3 weeks.",
      "Improved monthly cash flow by 32%."
    ]
  },
  {
    title: "Accelerating Catalog Management for an E-Commerce Giant",
    industry: "E-Commerce",
    challenge: "The client needed to onboard 100,000 new SKUs with localized descriptions across 5 regions ahead of the holiday season.",
    solution: "Mobilized a catalog management team working 24/7. Utilized automated data scraping combined with human-in-the-loop QA.",
    results: [
      "100,000 SKUs successfully published 10 days ahead of schedule.",
      `Maintained ${VERIFIED_ACCURACY.toLowerCase()} data accuracy across all languages, measured per batch and reported daily.`,
      "Contributed to a record 40% YoY increase in holiday sales."
    ]
  }
];

export default function CaseStudiesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Case Studies"
        title="Client Case Studies"
        subtitle="Results from real projects, published with the client's permission."
      />
      <PageSection tone="steel" beforeRise>
        {!SHOW_CASE_STUDIES && (
          <EmptyState title="No case studies published yet" text="We only publish results that a client has approved. Until then, see how each service works.">
            <ButtonLink href="/services">View Our Services</ButtonLink>
          </EmptyState>
        )}
        <div className="space-y-8">
          {SHOW_CASE_STUDIES && caseStudies.map((study) => (
            <Reveal key={study.title}>
              <article className="home-card grid lg:grid-cols-[1.1fr_0.9fr] overflow-hidden">
                <div className="p-7 sm:p-10 lg:p-12">
                  <p className="text-sm font-semibold text-primary">{study.industry}</p>
                  <h2 className="font-display-wide mt-3 text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-foreground text-balance">
                    {study.title}
                  </h2>
                  <h3 className="mt-8 text-lg font-semibold text-foreground">The Challenge</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{study.challenge}</p>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">Our Solution</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{study.solution}</p>
                </div>
                <div className="bg-cobalt p-7 sm:p-10 lg:p-12 text-white">
                  <h3 className="text-lg font-semibold">Measurable Results</h3>
                  <ul className="mt-4 divide-y divide-white/20">
                    {study.results.map((result) => (
                      <li key={result} className="flex items-start gap-4 py-5 text-lg leading-snug">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-silver" aria-hidden />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </PageSection>
      <ClosingCta />
    </PageShell>
  );
}
