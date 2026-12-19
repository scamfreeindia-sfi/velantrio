import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/app/Components/Header";
import { Footer } from "@/app/Components/Footer";
import { SectionHeader } from "@/app/Components/SectionHeader";
import {
  companyProfile,
  keyServices,
  partnershipPillars,
} from "@/app/data/company";
import { ServiceIcon } from "@/app/Components/ServiceIcon";

const coreServices = keyServices.filter((service) => service.id !== "ai-services");

export function generateStaticParams() {
  return coreServices.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = coreServices.find((item) => item.id === slug);

  if (!service) {
    return { title: "Service Not Found | Velantrio" };
  }

  return {
    title: `${service.title} | Velantrio`,
    description: service.desc,
    alternates: {
      canonical: `/services/${slug}/`,
    },
    openGraph: {
      title: `${service.title} | Velantrio`,
      description: service.summary,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = coreServices.find((item) => item.id === slug);

  if (!service) {
    notFound();
  }

  const otherServices = coreServices.filter((item) => item.id !== service.id);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-32 pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors mb-8 group"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to all services</span>
          </Link>

          {/* Hero Section */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-xl border border-border bg-card p-3 shadow-xs">
                <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <ServiceIcon id={service.id} className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {service.category}
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-muted border border-border text-foreground">
                  {service.sla}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg font-medium text-foreground/90 leading-relaxed">
                {service.summary}
              </p>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {service.desc}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground hover:border-primary/40 transition-colors"
                >
                  <span>Explore All Services</span>
                </Link>
              </div>
            </div>

            {/* Key Deliverables Panel */}
            <div className="lg:col-span-5 rounded-2xl border border-primary/25 bg-card p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-border">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Key Capabilities &amp; Deliverables
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{service.sla}</span>
                </span>
              </div>

              <ul className="space-y-3">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-3.5 text-xs sm:text-sm text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 border-t border-border flex items-start gap-3 text-xs text-muted-foreground">
                <Building2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>
                  Delivered from our managed hub in {companyProfile.location}.
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Pillars */}
          <section className="mt-16 sm:mt-20 pt-14 border-t border-border">
            <SectionHeader
              eyebrow="How We Deliver"
              align="left"
              title={
                <>
                  Built on <span className="text-primary">Structured Execution</span>
                </>
              }
              subtitle={companyProfile.partnershipStatement}
            />

            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {partnershipPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-xs"
                >
                  <h2 className="text-base font-bold text-foreground">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Other Services */}
          <section className="mt-16 sm:mt-20 pt-14 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  More Solutions
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  Explore Other <span className="text-primary">Services</span>
                </h2>
              </div>
              <Link
                href="/ai-solutions"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline"
              >
                <span>Explore AI Solutions</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  href={`/services/${item.id}`}
                  className="group rounded-2xl border border-border bg-card p-5 shadow-xs hover:border-primary/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold tracking-wider uppercase text-muted-foreground">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-muted border border-border text-foreground">
                        {item.sla}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <ServiceIcon id={item.id} className="h-4 w-4" />
                      </div>
                      <h3 className="text-base font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">
                        {item.shortTitle}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between text-xs font-semibold text-primary">
                    <span>Open service page</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
