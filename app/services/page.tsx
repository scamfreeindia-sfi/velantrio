import { Metadata } from "next";
import { HomeServices } from "../Components/home/HomeServices";
import { ClosingCta } from "../Components/site/ClosingCta";
import { Faq } from "../Components/site/Faq";
import { PageHero } from "../Components/site/PageHero";
import { PageShell } from "../Components/site/PageShell";

export const metadata: Metadata = {
  title: "Our Key Services",
  description: "Dedicated Offshore Teams, BPO, IT Consulting, Web & CRM Development, Digital Operations, AI Solutions, and Tele Data Validation from Mohali, India.",
  alternates: {
    canonical: "/services/",
  },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        title="Our Key Services & Solutions"
        subtitle="We partner with international businesses to deliver dedicated offshore teams, BPO, IT consulting, web & CRM development, digital operations, AI solutions, and high-accuracy data validation from India."
      />
      <HomeServices heading={false} beforeRise={false} />
      <Faq />
      <ClosingCta />
    </PageShell>
  );
}
