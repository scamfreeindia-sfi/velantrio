"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, BookOpen, Download, FileText } from "lucide-react";
import { EmptyState } from "./site/EmptyState";
import { Reveal } from "./site/Reveal";

const categories = [
  { name: "All Resources", value: "all" },
  { name: "Whitepapers", value: "whitepapers" },
  { name: "Outsourcing Guides", value: "guides" },
  { name: "Industry Articles", value: "articles" },
  { name: "Compliance Updates", value: "updates" },
];

const resources = [
  {
    type: "Whitepaper",
    category: "whitepapers",
    icon: Download,
    title: "The Future of BPO: AI Integration & Human QA Benchmarks",
    desc: "How dual-layer verification models outperform pure AI or pure manual data operations in enterprise accuracy and cost savings.",
    date: "Aug 12, 2026",
    readTime: "15 min read"
  },
  {
    type: "Guide",
    category: "guides",
    icon: BookOpen,
    title: "Complete Guide to Healthcare & Medical Billing Outsourcing",
    desc: "A practical checklist for healthcare operations looking to streamline billing backlogs under strict confidentiality and mutual NDA protocols.",
    date: "Jul 28, 2026",
    readTime: "10 min read"
  },
  {
    type: "Article",
    category: "articles",
    icon: FileText,
    title: "5 Hidden Operational Costs of In-House Data Validation",
    desc: "Why scaling internal validation teams incurs high attrition, infrastructure drag, and supervisory overhead.",
    date: "Jul 15, 2026",
    readTime: "6 min read"
  },
  {
    type: "Update",
    category: "updates",
    icon: Bell,
    title: "Velantrio Strengthens Clean-Desk and Access Control Protocols",
    desc: "An overview of our updated role-based access control, clean-desk policy, and physical entry measures at our Mohali hub.",
    date: "Jun 30, 2026",
    readTime: "3 min read"
  },
  {
    type: "Guide",
    category: "guides",
    icon: BookOpen,
    title: "SLA Structuring: Best Practices for Procurement Teams",
    desc: "How operations and procurement leaders structure vendor SLAs for SLA-backed accuracy, measured per batch and reported daily.",
    date: "Jun 14, 2026",
    readTime: "8 min read"
  },
  {
    type: "Article",
    category: "articles",
    icon: FileText,
    title: "Data Governance & Confidentiality in Offshore Delivery Hubs",
    desc: "A strategic overview of maintaining role-based access control, encryption standards, and mutual NDA governance.",
    date: "May 22, 2026",
    readTime: "5 min read"
  }
];

export function ResourceList() {
  const [category, setCategory] = useState("all");
  const visible = resources.filter((r) => category === "all" || r.category === category);

  return (
    <>
      <div role="group" aria-label="Filter resources" className="mb-12 flex flex-wrap gap-3">
        {categories.map((c) => (
          <button
            key={c.value}
            type="button"
            aria-pressed={category === c.value}
            onClick={() => setCategory(c.value)}
            className="cursor-pointer rounded-sm border border-foreground/20 bg-card px-5 py-2.5 text-[15px] font-medium text-foreground transition-colors hover:border-foreground aria-pressed:border-graphite aria-pressed:bg-graphite aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {c.name}
          </button>
        ))}
      </div>
      {visible.length === 0 && (
        <EmptyState title="Nothing here yet" text="We have not published anything in this category. Take a look at our other resources.">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className="cursor-pointer rounded-sm bg-action px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-action"
          >
            Show all resources
          </button>
        </EmptyState>
      )}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((res, i) => (
          <Reveal key={res.title} delay={(i % 3) * 90}>
            <article className="home-card flex flex-col p-7 sm:p-8">
              <res.icon className="h-7 w-7 text-primary" strokeWidth={1.75} aria-hidden />
              <p className="mt-6 text-sm font-medium text-muted-foreground">{res.type} · {res.readTime}</p>
              <h2 className="font-display-wide mt-2 text-xl font-semibold leading-snug tracking-tight text-foreground">{res.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{res.desc}</p>
              <div className="mt-auto pt-7 flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">{res.date}</span>
                <Link href={`/contact?topic=${encodeURIComponent(res.title)}`} className="group inline-flex items-center gap-2 text-base font-semibold text-primary">
                  Request this
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
