import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OfficeGallery } from "@/app/Components/OfficeGallery";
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
import { companyFacts, SITE_URL } from "@/app/data/company";
import { mohaliPages, mohaliPath } from "@/app/data/mohaliPages";
import { breadcrumbJsonLd, ORGANIZATION_ID } from "@/app/data/schema";

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${companyFacts.street}, Mohali, ${companyFacts.region} ${companyFacts.postalCode}`,
)}`;

export const dynamicParams = false;

export function generateStaticParams() {
  return mohaliPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = mohaliPages.find((item) => item.slug === slug);

  if (!page) return { title: "Page Not Found" };

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: mohaliPath(slug) },
    openGraph: {
      images: ["/og-image.png"],
      url: mohaliPath(slug),
      title: `${page.metaTitle} | Velantrio`,
      description: page.metaDescription,
    },
  };
}

export default async function MohaliServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = mohaliPages.find((item) => item.slug === slug);

  if (!page) notFound();

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.name,
          serviceType: page.serviceType,
          description: page.answer[0],
          url: `${SITE_URL}${mohaliPath(slug)}`,
          provider: { "@id": ORGANIZATION_ID },
          areaServed: ["Mohali", "Chandigarh"].map((name) => ({ "@type": "City", name })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services/" },
          { name: page.name, path: mohaliPath(slug) },
        ])}
      />
      <PageHero
        back={{ href: "/services", label: "Back to all services" }}
        eyebrow="Sector 83, Mohali"
        title={page.heading}
        subtitle={page.subtitle}
      >
        <ButtonLink href="/contact">Get a Quote</ButtonLink>
        <ButtonLink href={page.more.href} variant="outline">{page.more.label}</ButtonLink>
      </PageHero>

      <PageSection>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-24">
          <SectionHeading layout="stacked" title={page.question} />
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {page.answer.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Reveal>
        </div>
      </PageSection>

      <PageSection tone="steel" beforeRise>
        <SectionHeading title={page.servicesTitle} />
        <div className="mt-14 lg:mt-20 grid sm:grid-cols-2 gap-x-14 gap-y-12">
          {page.services.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 90}>
              <Feature title={item.title}>{item.text}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection tone="graphite">
        <SectionHeading onDark title={page.chooseTitle} />
        <div className="mt-14 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {page.choose.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <Feature onDark title={item.title}>{item.text}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <SectionHeading title={page.localTitle} subtitle={page.localText} />
        <OfficeGallery showHeader={false} className="mt-14 lg:mt-20" />
        <p className="mt-6 text-center">
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2 text-base font-semibold text-primary underline-offset-4 hover:underline"
          >
            Open in Google Maps
          </a>
        </p>
      </PageSection>

      <PageSection tone="steel">
        <SectionHeading title="Other services in Mohali" />
        <ul className="mt-10 border-b border-foreground/15">
          {mohaliPages
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <li key={item.slug} className="border-t border-foreground/15 py-5">
                <Link href={mohaliPath(item.slug)} className="text-lg font-semibold text-primary underline-offset-4 hover:underline">
                  {item.name}
                </Link>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">{item.subtitle}</p>
              </li>
            ))}
        </ul>
      </PageSection>

      <Faq items={page.faqs} title={`Questions about ${page.serviceType} in Mohali`} />
      <ClosingCta
        title="Tell us what you need done"
        text="Share the task, the volume and the hours you need covered. We will reply with questions or a quote."
        label="Contact Our Mohali Team"
      />
    </PageShell>
  );
}
