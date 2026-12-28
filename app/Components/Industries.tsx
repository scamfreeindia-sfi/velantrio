import { Landmark, ShieldCheck, Home, HeartPulse, Phone, ShoppingBag, Cloud, Scale, ArrowRight } from "lucide-react";
import { SectionHeading } from "./site/SectionHeading";
import { Reveal } from "./site/Reveal";
import Link from "next/link";

const items = [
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
    <section id="industries" className="section-stack bg-card">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Sector Specializations"
          title="Tailored Operations Across Key Sectors"
          subtitle="Specialized domain knowledge and stringent compliance frameworks customized for each industry."
        />
        <Reveal className="mt-14 lg:mt-20">
          <ul className="grid md:grid-cols-2 gap-x-12 border-b border-border">
            {items.map((it) => (
              <li key={it.slug} className="border-t border-border">
                <Link
                  href={`/industries/${it.slug}`}
                  className="group flex items-center gap-5 py-7 rounded-lg focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <it.icon className="h-7 w-7 shrink-0 text-primary" strokeWidth={1.5} aria-hidden />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {it.name}
                    </h3>
                    <p className="mt-1 text-base text-muted-foreground leading-relaxed">{it.desc}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
