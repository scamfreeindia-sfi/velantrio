import { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/app/Components/Header";
import { Footer } from "@/app/Components/Footer";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  GraduationCap,
  Heart,
  MapPin,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers | Velantrio",
  description: "Join the Velantrio team. We are looking for passionate individuals to help us scale and deliver outsourcing and technology operations from Mohali.",
  alternates: {
    canonical: "/careers/",
  },
};

const benefits = [
  { icon: GraduationCap, title: "Learn as you grow", desc: "Build practical expertise through role-specific training, live coaching, and clear skill progression." },
  { icon: Zap, title: "Real responsibility", desc: "Own meaningful work for enterprise clients and see the direct impact of your contribution." },
  { icon: Heart, title: "People first", desc: "Work in a respectful, merit-based culture that values collaboration and work-life balance." },
];

const openRoles = [
  {
    title: "Senior Operations Delivery Manager",
    department: "Operations",
    location: "Mohali, India (On-site)",
    type: "Full-time"
  },
  {
    title: "Tele Data Quality Analyst",
    department: "Quality Assurance",
    location: "Mohali / Chandigarh (On-site)",
    type: "Full-time"
  },
  {
    title: "KPO Financial Research Analyst",
    department: "Knowledge Services",
    location: "Mohali, India (Hybrid)",
    type: "Full-time"
  },
  {
    title: "Enterprise Client Account Manager",
    department: "Client Success",
    location: "Mohali, India (Hybrid)",
    type: "Full-time"
  }
];

const hiringSteps = [
  { number: "01", title: "Application", desc: "Share your profile and tell us where you would make the biggest impact." },
  { number: "02", title: "Conversation", desc: "Meet the team, discuss the role, and explore the experience you bring." },
  { number: "03", title: "Assessment", desc: "Complete a practical, role-related activity that demonstrates your strengths." },
  { number: "04", title: "Onboarding", desc: "Join with a structured introduction, training plan, and support from day one." },
];

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-24">
        <section className="border-b border-border bg-card/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-bold text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  Careers at Velantrio
                </div>
                <h1 className="mt-5 max-w-2xl text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight leading-[1.08] text-foreground">
                  Do work that <span className="text-primary">moves businesses forward.</span>
                </h1>
                <p className="mt-5 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                  Join our delivery hub in Mohali and help ambitious organizations solve complex operational challenges.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#open-roles" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors">
                    Explore open roles
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a href="mailto:careers@velantrio.com" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-bold text-foreground hover:border-primary/40 transition-colors">
                    Send your CV
                  </a>
                </div>
                <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-6">
                  <div>
                    <div className="text-xl font-extrabold text-foreground">Mohali</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">Our delivery hub</div>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-foreground">Growth</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">Built into every role</div>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-foreground">Global</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">Enterprise exposure</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-border bg-muted shadow-lg">
                  <Image
                    src="/image2.png"
                    alt="Velantrio team working at the Mohali delivery hub"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-5 left-5 right-5 sm:left-auto sm:right-[-18px] sm:w-[270px] rounded-xl border border-border bg-card/95 backdrop-blur-md p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">Modern delivery hub</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">Sector 83, Mohali, Punjab</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-18 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Life at Velantrio</div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">More than a place to work</h2>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">We give capable people the trust, training, and support to build lasting careers.</p>
            </div>
            <div className="mt-8 grid sm:grid-cols-3 gap-5">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="rounded-2xl border border-border bg-card p-6 shadow-xs">
                    <div className="h-11 w-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-bold text-foreground">{benefit.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{benefit.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      

        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Our hiring process</div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">Clear, respectful, and timely</h2>
            </div>
            <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {hiringSteps.map((step) => (
                <div key={step.number} className="relative rounded-2xl border border-border bg-card p-6">
                  <div className="text-3xl font-extrabold text-primary/25">{step.number}</div>
                  <h3 className="mt-3 text-base font-bold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-primary/20 bg-primary text-primary-foreground px-6 py-8 sm:px-9 sm:py-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/75">
                  <CheckCircle2 className="h-4 w-4" />
                  Ready to build with us?
                </div>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight">Bring your ambition. We&apos;ll help you grow.</h2>
              </div>
              <a href="mailto:info@velantrio.com" className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-primary hover:bg-white/90 transition-colors">
                info@velantrio.com
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
