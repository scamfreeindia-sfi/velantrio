"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SectionHeader } from "./SectionHeader";
import {
  ShieldCheck,
  UserCheck2,
  Building2,
  Wifi,
  Lock,
  Clock,
  Users2,
  Cpu,
  Globe2,
  ArrowRight,
  Handshake,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { OfficeGallery } from "./OfficeGallery";
import { companyProfile, keyServices, partnershipPillars, VERIFIED_ACCURACY } from "../data/company";

const stats: Array<{
  value?: number;
  displayValue?: string;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}> = [
  {
    displayValue: VERIFIED_ACCURACY,
    label: "Data Accuracy SLA",
    sub: "SLA-backed, measured per batch and reported daily",
  },
  { value: 140, decimals: 0, suffix: "+", label: "Global Clients", sub: "US, UK, EU & APAC" },
  { value: 450, decimals: 0, suffix: "+", label: "Projects Delivered", sub: "Zero SLA breaches" },
  { value: 24, decimals: 0, suffix: "/7", label: "Active Operations", sub: "Round-the-clock hub" },
];

const pillarIcons = [Users2, ShieldCheck, Cpu];

const leaders = [
  {
    name: "Pardeep Singh",
    role: "Founder",
    badge: "Strategic Leadership",
    initials: "PS",
    bio: "Driving Velantrio's strategic expansion, institutional client partnerships, and offshore delivery frameworks. Committed to high-trust governance, data security, and long-term client value across BPO and technology verticals.",
    focus: ["Enterprise Partnerships", "Strategic Expansion", "Institutional Trust"],
  },
  {
    name: "Ankit Sharma",
    role: "Co-Founder & CEO",
    badge: "Operations & Delivery",
    initials: "AS",
    bio: "Spearheading day-to-day operational execution, technology integration, and client SLA compliance. Leading cross-functional teams in Mohali to maintain rigorous quality benchmarks and 24/7 international delivery standards.",
    focus: ["Operational Governance", "Quality Assurance & QA", "SLA Management"],
  },
];

function useCounter(target: number, active: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const dur = 1400;
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active]);
  return v;
}

function StatCard({
  value = 0,
  displayValue,
  decimals = 0,
  suffix = "",
  label,
  sub,
  active,
}: {
  value?: number;
  displayValue?: string;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
  active: boolean;
}) {
  const v = useCounter(value, active && !displayValue);
  const display = displayValue
    ? displayValue
    : `${decimals === 0 ? Math.round(v).toString() : v.toFixed(decimals)}${suffix}`;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-primary/30 transition-colors">
      <div>
        <div
          className={`font-extrabold text-foreground tracking-tight ${
            displayValue ? "text-xl sm:text-2xl" : "text-3xl sm:text-4xl"
          }`}
        >
          {display}
        </div>
        <div className="mt-1.5 text-sm font-semibold text-foreground/90">{label}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
      </div>
    </div>
  );
}

export function About({ variant = "full" }: { variant?: "full" | "home" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setActive(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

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
    <section
      id="about"
      className={`relative py-12 sm:py-16 lg:py-20 border-b border-border ${
        variant === "home" ? "bg-muted/20" : "bg-card"
      }`}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Split Section: Brand Story + Live Metrics */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow="About Velantrio"
              align="left"
              title={
                <>
                  Your Extended Team. <span className="text-primary">Your Growth Partner.</span>
                </>
              }
            />

            <p className="text-base text-foreground/90 font-medium leading-relaxed">
              {companyProfile.headlineLead}
            </p>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {companyProfile.globalDelivery}
            </p>

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 sm:p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Handshake className="h-4 w-4 shrink-0" />
                <span>Long-Term Partnership Philosophy</span>
              </div>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                {companyProfile.partnershipStatement}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground shadow-2xs">
                <Globe2 className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>India Delivery Hub · Serving Global Businesses</span>
              </div>

              {variant === "home" && (
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors shadow-xs"
                >
                  <span>Explore Our Company &amp; Leadership</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          <div ref={ref} className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} active={active} />
              ))}
            </div>

            {/* Signature Tagline Strip */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Global Outsourcing &amp; Tech Partner
                </div>
                <div className="text-sm font-bold text-foreground">
                  {companyProfile.tagline}
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline shrink-0"
              >
                <span>Partner With Us</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Core Partnership Pillars */}
        <div className="mt-12 sm:mt-14 grid sm:grid-cols-3 gap-5">
          {partnershipPillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-primary/40 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground tracking-tight">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Full-Page Only Sections */}
        {variant === "full" && (
          <>
            {/* Key Services Matrix */}
            <div className="mt-16 sm:mt-20 pt-14 border-t border-border">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-semibold text-foreground/85 shadow-2xs mb-3">
                    <Layers className="h-3.5 w-3.5 text-primary" />
                    <span>Our Key Services</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                    End-to-End <span className="text-primary">Business &amp; Technology</span> Capabilities
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    Six specialized service pillars designed to streamline your operations, strengthen data integrity, and scale dedicated offshore teams from India.
                  </p>
                </div>
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card hover:bg-muted/60 px-4 py-2.5 text-xs sm:text-sm font-semibold text-foreground transition-colors shrink-0"
                >
                  <span>View Full Service Specs</span>
                  <ArrowRight className="h-3.5 w-3.5 text-primary" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {keyServices.map((service, index) => (
                  <Link
                    key={service.id}
                    href={`/services#${service.id}`}
                    className="group rounded-2xl border border-border bg-muted/20 hover:bg-card p-6 shadow-xs hover:border-primary/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-mono font-bold text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                          0{index + 1}
                        </span>
                        <span className="text-[11px] font-semibold text-muted-foreground">
                          {service.category}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">
                        {service.title}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-border/80 flex items-center justify-between text-xs font-semibold text-primary">
                      <span className="flex items-center gap-1.5 text-foreground/80">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                        {service.sla}
                      </span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Details <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Infrastructure & Facility Showcase */}
            <div className="mt-16 sm:mt-20 rounded-2xl border border-border bg-muted/30 p-6 sm:p-8">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                    <Building2 className="h-4 w-4" />
                    <span>Primary Delivery Hub</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                    Mohali Delivery Infrastructure
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Located in Sector 83, JLPL Industrial Area, SAS Nagar (Mohali), Punjab. Built with role-based access control, clean-desk policy, power redundancies, and 24/7 physical access control.
                  </p>
                  <div className="text-xs font-mono text-muted-foreground">
                    GSTIN: 03IHZPS5878A1ZK
                  </div>
                </div>

                <div className="lg:col-span-8 grid sm:grid-cols-3 gap-4">
                  <div className="rounded-xl border border-border bg-card p-4 shadow-2xs">
                    <Wifi className="h-5 w-5 text-primary mb-2" />
                    <div className="text-xs font-bold text-foreground">Dual Gigabit Fiber</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      Redundant carrier links for high-availability connectivity
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-4 shadow-2xs">
                    <Lock className="h-5 w-5 text-primary mb-2" />
                    <div className="text-xs font-bold text-foreground">Clean-Desk &amp; Biometrics</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      Zero external recording devices allowed on the floor
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-4 shadow-2xs">
                    <Clock className="h-5 w-5 text-primary mb-2" />
                    <div className="text-xs font-bold text-foreground">24/7/365 Production</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">
                      Continuous dual-shift supervisor coverage
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Photo Gallery */}
            <div className="mt-16 sm:mt-20">
              <OfficeGallery />
            </div>

            {/* Executive Leadership Showcase */}
            <div id="leadership" className="mt-20 sm:mt-24 pt-16 scroll-mt-28 border-t border-border">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-semibold text-foreground/80 shadow-xs mb-3">
                  <UserCheck2 className="h-3.5 w-3.5 text-primary" />
                  Executive Governance
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                  Guided by <span className="text-primary">Experienced Leadership</span>
                </h3>
                <p className="mt-3 text-muted-foreground text-sm sm:text-base">
                  Meet the executive leadership ensuring operational discipline, client success, and strict quality governance.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {leaders.map((leader) => (
                  <div
                    key={leader.name}
                    className="rounded-2xl border border-border bg-card p-7 sm:p-8 shadow-xs hover:border-primary/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-4 mb-5">
                        <div className="h-14 w-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-lg font-bold text-primary shrink-0">
                          {leader.initials}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-lg font-bold text-foreground tracking-tight">
                              {leader.name}
                            </h4>
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-muted border border-border text-foreground/80">
                              {leader.badge}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-primary mt-0.5">
                            {leader.role}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {leader.bio}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-2">
                      {leader.focus.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-muted/70 border border-border px-2.5 py-1 text-xs text-muted-foreground font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
