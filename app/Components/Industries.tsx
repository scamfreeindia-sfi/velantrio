import { Landmark, ShieldCheck, Home, HeartPulse, Phone, ShoppingBag, Cloud, Scale, Truck, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./site/SectionHeading";
import { Reveal } from "./site/Reveal";
import Link from "next/link";

const items = [
  { icon: Truck, name: "Logistics & Freight", desc: "Order entry, shipment tracking & delivery paperwork for UK and international operators", slug: "logistics" },
  { icon: Landmark, name: "Banking & Financial Services", desc: "KYC validation, loan document processing & compliance checks", slug: "banking" },
  { icon: ShieldCheck, name: "Insurance & Underwriting", desc: "Claims intake, policy data scrubbing & fraud mitigation", slug: "insurance" },
  { icon: Home, name: "Mortgage & Real Estate", desc: "Title review, escrow coordination & income verification", slug: "mortgage" },
  { icon: HeartPulse, name: "Healthcare Operations", desc: "Confidential billing, medical claims & patient intake under NDA", slug: "healthcare" },
  { icon: Phone, name: "Telecom & Utilities", desc: "Customer acquisition, dispute resolution & plan upgrades", slug: "telecom" },
  { icon: ShoppingBag, name: "E-Commerce & Retail", desc: "24/7 omnichannel care, return management & order support", slug: "ecommerce" },
  { icon: Cloud, name: "B2B SaaS & Tech", desc: "Lead enrichment, data cleaning & tier-1 technical support", slug: "saas" },
  { icon: Scale, name: "Legal & Professional Services", desc: "Contract transcription, research summaries & records management", slug: "legal-services" },
];

export function Industries() {
  return (
    <section id="industries" className="section-band before-rise bg-card">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Sector Specializations"
          title="Tailored Operations Across Key Sectors"
          subtitle="Specialized domain knowledge and stringent compliance frameworks customized for each industry."
        />
        <Reveal className="mt-14 lg:mt-20">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px [&>li:last-child]:max-lg:sm:col-span-2 bg-border border border-border">
            {items.map((it) => (
              <li key={it.slug} className="bg-card">
                <Link
                  href={`/industries/${it.slug}`}
                  className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-steel focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="flex items-start justify-between">
                    <it.icon className="h-7 w-7 text-primary" strokeWidth={1.5} aria-hidden />
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden />
                  </span>
                  <h3 className="mt-10 text-xl font-semibold leading-snug tracking-tight text-foreground">{it.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">{it.desc}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
