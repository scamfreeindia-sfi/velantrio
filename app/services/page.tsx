import { Metadata } from "next";
import { HomeServices } from "../Components/home/HomeServices";
import { ClosingCta } from "../Components/site/ClosingCta";
import { Faq } from "../Components/site/Faq";
import { JsonLd } from "../Components/site/JsonLd";
import { PageHero } from "../Components/site/PageHero";
import { PageShell } from "../Components/site/PageShell";
import { keyServices, SITE_URL } from "../data/company";
import { serviceFaqs } from "../data/faqs";
import { breadcrumbJsonLd, servicePath } from "../data/schema";

export const metadata: Metadata = {
  title: "Outsourcing, IT & AI Services from India",
  description: "Dedicated Offshore Teams, BPO, IT Consulting, Web & CRM Development, Digital Operations, AI Solutions, and Tele Data Validation from Mohali, India.",
  alternates: {
    canonical: "/services/",
  },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Velantrio services",
          itemListElement: keyServices.map((service, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: service.title,
            url: `${SITE_URL}${servicePath(service.id)}`,
          })),
        }}
      />
      <PageHero
        title="Our Key Services & Solutions"
        subtitle="We partner with international businesses to deliver dedicated offshore teams, BPO, IT consulting, web & CRM development, digital operations, AI solutions, and high-accuracy data validation from India."
      />
      <HomeServices heading={false} beforeRise={false} />
      <Faq items={serviceFaqs} title="Questions about our services" />
      <ClosingCta />
    </PageShell>
  );
}
