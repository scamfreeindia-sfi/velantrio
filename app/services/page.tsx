import { Metadata } from "next";
import { Header } from "../Components/Header";
import { Services as ServicesSection } from "../Components/Services";
import { Footer } from "../Components/Footer";

export const metadata: Metadata = {
  title: "Our Key Services | Velantrio Ventures",
  description: "Dedicated Offshore Teams, Business Process Outsourcing (BPO), IT Consulting, Web & CRM Development, Digital Operations, and Data Management & Validation from India.",
  alternates: {
    canonical: "/services/",
  },
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-24">
        <div className="py-14 sm:py-18 border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              Our Key <span className="text-primary">Services & Solutions</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
              We partner with international businesses to deliver dedicated offshore teams, BPO, IT consulting, web &amp; CRM development, digital operations, and high-accuracy data validation from India.
            </p>
          </div>
        </div>
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
}
