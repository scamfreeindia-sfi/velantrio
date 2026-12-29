import { Metadata } from "next";
import { Contact } from "../Components/Contact";
import { ContactHero } from "../Components/ContactHero";
import { PageShell } from "../Components/site/PageShell";

export const metadata: Metadata = {
  title: "Contact Us & Get an Outsourcing Quote",
  description: "Ready to scale? Contact Velantrio today for a personalized quote on our BPO, KPO, and data validation services.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <PageShell darkHero>
      <ContactHero
        title="Contact Our Delivery Center"
        subtitle="Connect directly with our operations team in Mohali to discuss your project requirements, request SLA specs, or schedule an operational discovery session."
      />
      <Contact />
    </PageShell>
  );
}
