"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2 } from "lucide-react";
import { keyServices } from "../data/company";
import { ServiceIcon } from "./ServiceIcon";

export function Services() {
  const aiService = keyServices.find((service) => service.id === "ai-services");
  const coreServices = keyServices.filter((service) => service.id !== "ai-services");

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

  return (
    <section id="services" className="relative py-12 sm:py-16 lg:py-20 border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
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

                <Link
                  href="/ai-solutions"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-card px-4 py-2.5 text-xs font-semibold text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <span>Explore AI Solutions</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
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
          {coreServices.map((service) => (
            <Link
              key={service.id}
              id={service.id}
              href={`/services/${service.id}`}
              className="group scroll-mt-28 rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-primary/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div>
                {/* Header line with Category & SLA */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-bold tracking-wider uppercase text-muted-foreground">
                    {service.category}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-muted border border-border text-foreground shrink-0">
                    {service.sla}
                  </span>
                </div>

                {/* Icon & Title */}
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <ServiceIcon id={service.id} className="h-5 w-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight leading-snug group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                </div>

                {/* Compact 2-Line Description */}
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {service.summary}
                </p>
              </div>

              {/* Click prompt footer */}
              <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between text-xs font-semibold text-primary">
                <span>View full details</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
