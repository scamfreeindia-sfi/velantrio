import { Plus } from "lucide-react";
import { PageSection } from "./PageSection";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    question: "What outsourcing services does Velantrio provide?",
    answer: "Velantrio provides dedicated offshore teams, Business Process Outsourcing (BPO), IT consulting, web & CRM development, digital operations support, and data management & validation from Mohali, India.",
  },
  {
    question: "What is Tele Data Validation?",
    answer: "Tele Data Validation is a multi-stage verification process where we validate and clean customer or lead records, filtering out disconnected or invalid entries with SLA-backed accuracy, measured per batch and reported daily.",
  },
  {
    question: "How can BPO and KPO services help my business grow?",
    answer: "By partnering with Velantrio for dedicated offshore teams, data validation, and customer support operations, businesses can focus on core growth while maintaining quality and productivity.",
  },
];

/** The FAQ markup lives here so search engines only see it where the questions are visible. */
export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <PageSection beforeRise>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
        <SectionHeading layout="stacked" title="Common questions" />
        <div className="border-b border-border">
          {faqs.map((f) => (
            <details key={f.question} className="group border-t border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-semibold tracking-tight text-foreground [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-primary">
                {f.question}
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
