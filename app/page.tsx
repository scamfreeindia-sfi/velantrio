import type { Metadata } from "next";
import { Header } from "./Components/Header";
import { Hero } from "./Components/Hero";
import { HomeAbout } from "./Components/home/HomeAbout";
import { HomeServices } from "./Components/home/HomeServices";
import { WhyUs } from "./Components/WhyUs";
import { Process } from "./Components/Process";
import { Industries } from "./Components/Industries";
import { Testimonials } from "./Components/Testimonials";
import { Faq } from "./Components/site/Faq";
import { companyFaqs } from "./data/faqs";
import { ClosingCta } from "./Components/site/ClosingCta";
import { Footer } from "./Components/Footer";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <HomeAbout />
        <HomeServices />
        <WhyUs />
        <Process />
        <Industries />
        <Testimonials />
        <Faq items={companyFaqs} title="Questions about Velantrio" />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
