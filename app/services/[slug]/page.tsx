import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Cpu, ShieldCheck, Users2 } from "lucide-react";
import { ServiceIcon } from "@/app/Components/ServiceIcon";
import { ButtonLink } from "@/app/Components/site/ButtonLink";
import { ClosingCta } from "@/app/Components/site/ClosingCta";
import { Feature } from "@/app/Components/site/Feature";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";
import { Reveal } from "@/app/Components/site/Reveal";
import { SectionHeading } from "@/app/Components/site/SectionHeading";
import { companyProfile, keyServices, partnershipPillars } from "@/app/data/company";

const pillarIcons = [Users2, ShieldCheck, Cpu];

const coreServices = keyServices.filter((service) => service.id !== "ai-services");

export function generateStaticParams() {
  return coreServices.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = coreServices.find((item) => item.id === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title}`,
    description: service.desc,
    alternates: {
      canonical: `/services/${slug}/`,
    },
    openGraph: {
      images: ["/og-image.png"],
      title: `${service.title} | Velantrio`,
      description: service.summary,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = coreServices.find((item) => item.id === slug);

  if (!service) {
    notFound();
  }

  const otherServices = coreServices.filter((item) => item.id !== service.id);

  return (
    <PageShell>
      <PageHero
        back={{ href: "/services", label: "Back to all services" }}
        eyebrow={`${service.category} · ${service.sla}`}
        title={service.title}
        subtitle={service.summary}
      >
        <ButtonLink href="/contact">Request Consultation</ButtonLink>
        <ButtonLink href="/services" variant="outline">Explore All Services</ButtonLink>
      </PageHero>

      <PageSection beforeRise>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          <div>
            <SectionHeading layout="stacked" title="Key Capabilities & Deliverables" />
            <Reveal className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>{service.desc}</p>
              <p>Delivered from our managed hub in {companyProfile.location}.</p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <ul className="border-b border-border">
              {service.points.map((point) => (
                <li key={point} className="flex items-start gap-4 border-t border-border py-7 text-lg font-medium text-foreground">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </PageSection>

      <PageSection tone="graphite">
        <SectionHeading onDark eyebrow="How We Deliver" title="Built on Structured Execution" subtitle={companyProfile.partnershipStatement} />
        <div className="mt-14 lg:mt-20 grid md:grid-cols-3 gap-10">
          {partnershipPillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 90}>
              <Feature onDark icon={pillarIcons[i]} title={pillar.title}>{pillar.desc}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection tone="steel" beforeRise>
        <SectionHeading eyebrow="More Solutions" title="Explore Other Services" />
        <div className="mt-14 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...otherServices, ...keyServices.filter((item) => item.id === "ai-services")].map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 90}>
              <Link
                href={item.id === "ai-services" ? "/ai-solutions" : `/services/${item.id}`}
                className="home-card home-card-lift group flex flex-col p-7 sm:p-8 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
              >
                <ServiceIcon id={item.id} className="h-8 w-8 text-primary" />
                <h3 className="mt-7 text-[1.375rem] font-semibold leading-snug tracking-tight text-foreground">{item.shortTitle}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.summary}</p>
                <span className="mt-auto pt-7 flex items-center justify-between text-base font-semibold text-primary">
                  Open service page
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
