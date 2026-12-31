import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ServiceIcon } from "@/app/Components/ServiceIcon";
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
import { ServiceFit } from "@/app/Components/site/ServiceFit";
import { ServiceTerms } from "@/app/Components/site/ServiceTerms";
import { blogPosts } from "@/app/data/blog";
import { keyServices } from "@/app/data/company";
import { breadcrumbJsonLd, serviceJsonLd, servicePath } from "@/app/data/schema";
import { serviceContent } from "@/app/data/serviceContent";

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

  const { metaTitle, metaDescription } = serviceContent[service.id];

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: `/services/${slug}/`,
    },
    openGraph: {
      images: ["/og-image.png"],
      url: `/services/${slug}/`,
      title: `${metaTitle} | Velantrio`,
      description: metaDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = coreServices.find((item) => item.id === slug);

  if (!service) {
    notFound();
  }

  const content = serviceContent[service.id];
  const relatedServices = keyServices.filter((item) => content.related.includes(item.id));
  const relatedPosts = blogPosts.filter((post) => content.relatedPosts.includes(post.slug));

  return (
    <PageShell>
      <JsonLd data={serviceJsonLd(service, content.answer[0])} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services/" },
          { name: service.shortTitle, path: servicePath(service.id) },
        ])}
      />
      <PageHero
        back={{ href: "/services", label: "Back to all services" }}
        eyebrow={`${service.category} · ${service.sla}`}
        title={service.title}
        subtitle={service.summary}
      >
        <ButtonLink href="/contact">Request Consultation</ButtonLink>
        <ButtonLink href="/services" variant="outline">Explore All Services</ButtonLink>
      </PageHero>

      <PageSection>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          <div>
            <SectionHeading layout="stacked" title={content.question} />
            <Reveal className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
              {content.answer.map((text) => (
                <p key={text}>{text}</p>
              ))}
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

      <PageSection tone="steel" beforeRise>
        <SectionHeading title="What is included?" subtitle={service.desc} />
        <div className="mt-14 lg:mt-20 grid sm:grid-cols-2 gap-x-14 gap-y-12">
          {content.included.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 90}>
              <Feature title={item.title}>{item.text}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection tone="graphite">
        <SectionHeading onDark title="How does it work?" />
        <ol className="mt-14 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {content.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 90}>
                <Feature onDark title={`${i + 1}. ${step.title}`}>{step.text}</Feature>
              </Reveal>
            </li>
          ))}
        </ol>
      </PageSection>

      <ServiceFit content={content} name={service.shortTitle} />
      <ServiceTerms id={service.id} />
      <Faq items={content.faqs} title={`Questions about ${service.shortTitle}`} />

      <PageSection tone="steel" beforeRise>
        <SectionHeading title="Related services and guides" />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedServices.map((item, i) => (
            <Reveal key={item.id} delay={i * 90}>
              <Link
                href={servicePath(item.id)}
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
        <ul className="mt-12 border-b border-foreground/15">
          {relatedPosts.map((post) => (
            <li key={post.slug} className="border-t border-foreground/15 py-5">
              <Link href={`/blog/${post.slug}`} className="text-lg font-semibold text-primary underline-offset-4 hover:underline">
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </PageSection>

      <ClosingCta />
    </PageShell>
  );
}
