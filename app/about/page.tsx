import { Metadata } from "next";
import { Header } from "../Components/Header";
import { About as AboutSection } from "../Components/About";
import { Footer } from "../Components/Footer";
import { companyProfile } from "../data/company";

export const metadata: Metadata = {
  title: "About Us | Velantrio Ventures",
  description: `${companyProfile.headlineLead} ${companyProfile.tagline}`,
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-24">
        <div className="py-14 sm:py-18 border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3.5 py-1 text-xs font-semibold text-primary mb-4">
              {companyProfile.shortTagline}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              About <span className="text-primary">Velantrio Ventures</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
              {companyProfile.headlineLead} {companyProfile.globalDelivery}
            </p>
          </div>
        </div>
        <AboutSection variant="full" />
      </main>
      <Footer />
    </div>
  );
}
