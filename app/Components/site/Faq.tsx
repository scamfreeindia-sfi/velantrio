import { Plus } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { PageSection } from "./PageSection";
import { SectionHeading } from "./SectionHeading";

export interface FaqItem {
  question: string;
  answer: string;
}

/** The FAQ markup lives here so search engines only see it where the questions are visible. */
export function Faq({ items, title = "Common questions" }: { items: FaqItem[]; title?: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <PageSection beforeRise>
      <JsonLd data={jsonLd} />
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
        <SectionHeading layout="stacked" title={title} />
        <div className="border-b border-border">
          {items.map((f) => (
            <details key={f.question} className="group border-t border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-semibold tracking-tight text-foreground [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-primary">
                <h3>{f.question}</h3>
                <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
