import { Metadata } from "next";
import { About } from "../Components/About";
import { HomeAbout } from "../Components/home/HomeAbout";
import { HomeServices } from "../Components/home/HomeServices";
import { ClosingCta } from "../Components/site/ClosingCta";
import { PageHero } from "../Components/site/PageHero";
import { PageShell } from "../Components/site/PageShell";
import { companyProfile } from "../data/company";

export const metadata: Metadata = {
  title: "About Us | Velantrio",
  description: `${companyProfile.headlineLead} ${companyProfile.tagline}`,
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow={companyProfile.shortTagline}
        title="About Velantrio"
        subtitle={
          <>
            <p>{companyProfile.headlineLead}</p>
            <p>{companyProfile.globalDelivery}</p>
          </>
        }
      />
      <HomeAbout intro={false} />
      <HomeServices />
      <About />
      <ClosingCta />
    </PageShell>
  );
}
