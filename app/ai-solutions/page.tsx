import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  FileText,
  MessageSquareText,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Header } from "@/app/Components/Header";
import { Footer } from "@/app/Components/Footer";

export const metadata: Metadata = {
  title: "AI Solutions & Workflow Automation | Velantrio",
  description:
    "Practical AI chatbots, virtual assistants, document intelligence, LLM integrations, and human-controlled workflow automation from Velantrio.",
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

export default function AISolutionsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-24">
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20">
            <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
                  <SparkIcon />
                  Applied AI &amp; Human-Controlled Automation
                </div>
                <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.05]">
                  AI solutions built for{" "}
                  <span className="text-primary">real business work</span>
                </h1>
                <p className="mt-5 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                  Velantrio designs, integrates, and manages practical AI systems that improve speed,
                  reduce repetitive effort, and keep human oversight at the center of important decisions.
                </p>
                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    Discuss an AI Use Case
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground hover:border-primary/40 transition-colors"
                  >
                    View All Services
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-primary/25 bg-muted/30 p-5 sm:p-6 shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <MessageSquareText className="h-4 w-4 text-primary" />
                    AI Operations Console
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    HUMAN QA ACTIVE
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    "Incoming request classified",
                    "Approved knowledge retrieved",
                    "Response drafted with citations",
                    "Human approval or escalation",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-3"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                        {index + 1}
                      </span>
                      <span className="text-xs font-medium text-foreground">{item}</span>
                      <CheckCircle2 className="ml-auto h-4 w-4 text-primary" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Core capabilities</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                AI where it creates measurable value
              </h2>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {capabilities.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-primary/40 transition-colors"
                >
                  <div className="h-11 w-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">Responsible delivery</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                  Automation with guardrails
                </h2>
                <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  We do not treat AI as a black box. Every solution is scoped around data permissions,
                  quality thresholds, fallback behavior, and clear ownership.
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    "Approved data sources and access controls",
                    "Prompt, output, and process-level guardrails",
                    "Human review for sensitive or uncertain outcomes",
                    "Monitoring, reporting, and measurable quality KPIs",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                      <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {process.map((step, index) => (
                  <div key={step.title} className="rounded-xl border border-border bg-background p-5">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-primary">0{index + 1}</span>
                      <h3 className="font-bold text-foreground">{step.title}</h3>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-2xl border border-primary/25 bg-primary/[0.035] px-6 py-8 sm:px-9 sm:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  Ready to identify the right AI use case?
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Start with a focused discovery conversation and a practical implementation roadmap.
                </p>
              </div>
              <Link
                href="/contact"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Talk to Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function SparkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5L12 3Z" />
      <path d="M5 15l-.75 2.25L2 18l2.25.75L5 21l.75-2.25L8 18l-2.25-.75L5 15Z" />
    </svg>
  );
}
