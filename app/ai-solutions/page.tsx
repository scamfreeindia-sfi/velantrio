import { Metadata } from "next";
import { Bot, Check, Database, FileText, Workflow } from "lucide-react";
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
import { keyServices } from "@/app/data/company";
import { breadcrumbJsonLd, serviceJsonLd } from "@/app/data/schema";
import { serviceContent } from "@/app/data/serviceContent";

const service = keyServices.find((item) => item.id === "ai-services")!;
const content = serviceContent["ai-services"];

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  alternates: {
    canonical: "/ai-solutions/",
  },
};

const capabilities = [
  {
    icon: Bot,
    title: "AI Assistants & Chatbots",
    description:
      "Customer support and internal knowledge assistants trained on approved business information, with clear escalation paths.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Automate repetitive lead, document, approval, reporting, and operational processes across your existing systems.",
  },
  {
    icon: FileText,
    title: "Document Intelligence",
    description:
      "Extract, classify, summarize, validate, and route information from PDFs, forms, emails, and structured records.",
  },
  {
    icon: Database,
    title: "LLM Integrations",
    description:
      "Connect AI capabilities to CRMs, databases, APIs, support platforms, and custom business applications.",
  },
];

const process = [
  {
    title: "Discovery",
    description: "Identify high-value use cases, constraints, data sources, and success metrics.",
  },
  {
    title: "Pilot",
    description: "Build a focused prototype, test real workflows, and validate accuracy and return on investment.",
  },
  {
    title: "Integration",
    description: "Connect approved AI systems to your tools, permissions, policies, and operational processes.",
  },
  {
    title: "Human QA",
    description: "Add guardrails, monitoring, escalation, and ongoing quality review before and during rollout.",
  },
];

const requestFlow = [
  "Incoming request classified",
  "Approved knowledge retrieved",
  "Response drafted with citations",
  "Human approval or escalation",
];

const guardrails = [
  "Approved data sources and access controls",
  "Prompt, output, and process-level guardrails",
  "Human review for sensitive or uncertain outcomes",
  "Monitoring, reporting, and measurable quality KPIs",
];

export default function AISolutionsPage() {
  return (
    <PageShell>
      <JsonLd data={serviceJsonLd(service, content.answer[0])} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services/" }, { name: service.shortTitle, path: "/ai-solutions/" }])} />
      <PageHero
        eyebrow="Applied AI & Human-Controlled Automation"
        title="AI solutions built for real business work"
        subtitle="Velantrio designs, integrates, and manages practical AI systems that improve speed, reduce repetitive effort, and keep human oversight at the center of important decisions."
        aside={
          <ol className="relative">
            <span aria-hidden className="absolute left-6 top-8 bottom-8 w-px bg-foreground/25" />
            {requestFlow.map((item, i) => (
              <li key={item} className="relative flex items-center gap-5 py-4 text-lg font-medium">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-sm text-base font-semibold ${
                    i === requestFlow.length - 1 ? "bg-action text-white" : "bg-graphite text-white"
                  }`}
                >
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
        }
      >
        <ButtonLink href="/contact">Discuss an AI Use Case</ButtonLink>
        <ButtonLink href="/services" variant="outline">View All Services</ButtonLink>
      </PageHero>

      <PageSection>
        <div className="mb-20 grid lg:grid-cols-2 gap-8 lg:gap-24 lg:mb-28">
          <SectionHeading layout="stacked" title={content.question} />
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {content.answer.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Reveal>
        </div>
        <SectionHeading eyebrow="Core capabilities" title="AI where it creates measurable value" />
        <div className="mt-14 lg:mt-20 grid sm:grid-cols-2 gap-x-14 gap-y-12">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 90}>
              <Feature icon={c.icon} title={c.title}>{c.description}</Feature>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection tone="steel">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          <SectionHeading
            layout="stacked"
            eyebrow="Responsible delivery"
            title="Automation with guardrails"
            subtitle="We do not treat AI as a black box. Every solution is scoped around data permissions, quality thresholds, fallback behavior, and clear ownership."
          />
          <Reveal>
            <ul className="border-b border-foreground/15">
              {guardrails.map((item) => (
                <li key={item} className="flex items-start gap-4 border-t border-foreground/15 py-6 text-lg font-medium text-foreground">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <ol className="mt-16 lg:mt-24 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {process.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 90}>
                <span className="block font-display-wide text-5xl font-semibold tracking-tight text-primary">
                  0{i + 1}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </PageSection>

      <ServiceFit content={content} name="AI automation" />
      <ServiceTerms id="ai-services" />
      <Faq items={content.faqs} title="Questions about AI solutions" />
      <ClosingCta
        title="Ready to identify the right AI use case?"
        text="Start with a focused discovery conversation and a practical implementation roadmap."
        label="Talk to Our Team"
      />
    </PageShell>
  );
}
