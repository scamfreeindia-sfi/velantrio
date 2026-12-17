"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  Users2,
  Headphones,
  Cpu,
  Code2,
  Briefcase,
  Database,
  ArrowRight,
  CheckCircle2,
  Check,
  XCircle,
  FileCheck,
  Bot,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { keyServices, VERIFIED_ACCURACY } from "../data/company";

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "offshore-teams": Users2,
  bpo: Headphones,
  "it-consulting": Cpu,
  "web-crm": Code2,
  "digital-operations": Briefcase,
  "data-management": Database,
  "ai-services": Bot,
};

export function Services() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  const aiService = keyServices.find((service) => service.id === "ai-services");
  const coreServices = keyServices.filter((service) => service.id !== "ai-services");

  return (
    <section id="services" className="relative py-12 sm:py-16 lg:py-20 border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Our Key Services"
          title={
            <>
              Offshore Teams, <span className="text-primary">AI, BPO &amp; Technology</span> Solutions
            </>
          }
          subtitle="Velantrio helps international businesses streamline operations, access skilled talent, and scale efficiently from our Mohali & Chandigarh delivery hub."
        />

        {/* Featured Flagship Hero Card: Tele Data Validation & BPO */}
        <div
          id="tele-data-validation"
          className="mt-14 scroll-mt-28 rounded-2xl border border-primary/30 bg-muted/30 p-6 sm:p-10 shadow-xs"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground">
                  Flagship Capability
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                  {VERIFIED_ACCURACY} Accuracy
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Enterprise Tele Data Validation, BPO &amp; Dedicated Offshore Pods
              </h3>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                End-to-end dedicated teams, voice &amp; non-voice customer support, web &amp; CRM engineering, digital operations, and tele-data validation built for international growth.
                Accuracy is SLA-backed, measured per batch and reported daily through real-time QA governance.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                {[
                  "Dedicated Offshore Teams & Staffing Pods",
                  "24/7 Voice & Omnichannel BPO Support",
                  "IT Consulting, Web & CRM Development",
                  "SLA-Backed Data Management & Validation",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-semibold text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors shadow-2xs"
                >
                  <span>Explore BPO &amp; KPO Solutions</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Mockup Console (Anonymous Demo Data) */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-border text-xs font-bold text-foreground">
                  <div className="flex items-center gap-2">
                    <FileCheck className="h-4 w-4 text-primary" />
                    <span>Live Scrubbing Stream</span>
                  </div>
                  <span className="text-[10px] text-emerald-600 font-mono font-bold">Sample Batch View</span>
                </div>

                {/* Sample Record 1: Cleaned */}
                <div className="p-3 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 text-xs">
                  <div className="flex items-center justify-between font-mono text-[11px] gap-2">
                    <span className="font-bold text-foreground">+1 415 ••• 2134</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="h-3 w-3" /> Validated
                    </span>
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-1 flex items-center justify-between">
                    <span>Contact #1042 · Verified Record</span>
                    <span className="text-[10px]">Carrier: US Validated</span>
                  </div>
                </div>

                {/* Sample Record 2: Invalid filtered */}
                <div className="p-3 rounded-lg bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 text-xs">
                  <div className="flex items-center justify-between font-mono text-[11px] gap-2">
                    <span className="font-bold text-foreground">+1 555 ••• 8231</span>
                    <span className="text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1">
                      <XCircle className="h-3 w-3" /> Disconnected
                    </span>
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-1 flex items-center justify-between">
                    <span>Contact #1043 · Auto-Filtered</span>
                    <span className="text-[10px]">Flagged Invalid</span>
                  </div>
                </div>

                {/* Summary bar */}
                <div className="pt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>
                    Batch Integrity: <strong className="text-foreground">{VERIFIED_ACCURACY}</strong>
                  </span>
                  <span>
                    Reporting: <strong className="text-foreground">Daily</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {aiService && (
          <div
            id={aiService.id}
            className="mt-8 scroll-mt-28 rounded-2xl border border-primary/30 bg-primary/[0.035] p-6 sm:p-7 shadow-xs"
          >
            <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6 lg:items-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[11px] font-bold tracking-wider uppercase text-primary">
                    {aiService.category}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-muted border border-border text-foreground">
                    {aiService.sla}
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="h-11 w-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Bot className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                    {aiService.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xl">
                  {aiService.desc}
                </p>
              </div>

              <ul className="grid sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {aiService.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 rounded-lg border border-border bg-card px-3 py-3 text-xs text-foreground"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Core Key Services Grid */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreServices.map((service) => {
            const Icon = serviceIcons[service.id] ?? Database;
            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-xs hover:border-primary/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Header line with Category & SLA */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-bold tracking-wider uppercase text-muted-foreground">
                      {service.category}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-muted border border-border text-foreground">
                      {service.sla}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground tracking-tight leading-snug">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2">
                    {service.desc}
                  </p>

                  {/* Key feature points */}
                  <ul className="mt-4 pt-4 border-t border-border space-y-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs text-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
