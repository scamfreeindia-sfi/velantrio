import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { keyServices } from "@/app/data/company";
import { industriesData } from "@/app/data/industries";
import { industryContent } from "@/app/data/industryContent";
import { breadcrumbJsonLd, servicePath } from "@/app/data/schema";
import { ButtonLink } from "@/app/Components/site/ButtonLink";
import { ClosingCta } from "@/app/Components/site/ClosingCta";
import { Faq } from "@/app/Components/site/Faq";
import { Feature } from "@/app/Components/site/Feature";
import { JsonLd } from "@/app/Components/site/JsonLd";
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
    description: industryContent[slug].metaDescription,
    alternates: {
      canonical: `/industries/${slug}/`,
    },
    openGraph: {
      images: ["/og-image.png"],
      url: `/industries/${slug}/`,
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

  const content = industryContent[slug];
  const relatedServices = keyServices.filter((service) => content.relatedServices.includes(service.id));

  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Industries", path: "/industries/" }, { name: industry.title, path: `/industries/${slug}/` }])} />
      <PageHero
        back={{ href: "/industries", label: "Back to all industries" }}
        title={`${industry.title} Outsourcing Solutions`}
        subtitle={industry.fullDescription}
      >
        <ButtonLink href="/contact">Request Custom Sector SLA</ButtonLink>
      </PageHero>

      <PageSection>
        <div className="mb-16 grid lg:grid-cols-2 gap-8 lg:gap-24 lg:mb-24">
          <SectionHeading layout="stacked" title={content.question} />
          <Reveal className="text-lg leading-relaxed text-muted-foreground">
            <p>{content.answer}</p>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-10 lg:gap-14">
          {industry.benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 90}>
              <Feature icon={benefit.icon} title={benefit.title}>{benefit.desc}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection tone="steel">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          <SectionHeading layout="stacked" eyebrow="Specialized Capabilities" title={`${industry.title} tasks we can take on`} />
          <Reveal>
            <ul className="border-b border-foreground/15">
              {industry.services.map((service, i) => (
                <li key={service} className="flex items-start gap-4 border-t border-foreground/15 py-6">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{service}</h3>
                    <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">{content.serviceDetails[i]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </PageSection>

      <PageSection>
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24">
          <div>
            <SectionHeading layout="stacked" title="What should stay with your team?" />
            <ul className="mt-8 border-b border-border">
              {content.staysWithYou.map((item) => (
                <li key={item} className="border-t border-border py-5 text-lg font-medium text-foreground">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading layout="stacked" title="Services used in this sector" />
            <ul className="mt-8 border-b border-border">
              {relatedServices.map((service) => (
                <li key={service.id} className="border-t border-border py-5">
                  <Link href={servicePath(service.id)} className="text-lg font-semibold text-primary underline-offset-4 hover:underline">
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageSection>
      <Faq items={content.faqs} title={`${industry.title} outsourcing questions`} />
      <ClosingCta />
    </PageShell>
  );
}
