import { companyFacts, companyProfile, keyServices, PUBLIC_LINKEDIN_URL, PUBLIC_X_URL, SITE_URL } from "../data/company";
import { ORGANIZATION_ID } from "../data/schema";
import { JsonLd } from "./site/JsonLd";

/** Site-wide company identity. Page-specific markup lives on each page and points back to this by @id. */
export default function StructuredData() {
  const sameAs = [PUBLIC_LINKEDIN_URL, PUBLIC_X_URL].filter((url) => url?.startsWith("http"));
  const [founder, coFounder] = companyFacts.leaders.map((leader) => ({
    "@type": "Person",
    name: leader.name,
    jobTitle: leader.role,
  }));

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": ORGANIZATION_ID,
            name: companyFacts.name,
            alternateName: companyFacts.alternateName,
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/logo.png`,
            image: `${SITE_URL}/og-image.png`,
            slogan: companyProfile.shortTagline,
            description: companyProfile.headlineLead,
            telephone: companyFacts.phone,
            email: companyFacts.email,
            foundingDate: companyFacts.founded,
            taxID: companyFacts.gstin,
            founder: [founder, coFounder],
            address: {
              "@type": "PostalAddress",
              streetAddress: companyFacts.street,
              addressLocality: companyFacts.city,
              addressRegion: companyFacts.region,
              postalCode: companyFacts.postalCode,
              addressCountry: "IN",
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: companyFacts.phone,
              email: companyFacts.email,
              contactType: "sales",
              areaServed: "Worldwide",
              availableLanguage: "en",
            },
            knowsAbout: keyServices.map((service) => service.title),
            ...(sameAs.length > 0 ? { sameAs } : {}),
          },
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: companyFacts.name,
            alternateName: companyFacts.alternateName,
            inLanguage: "en",
            publisher: { "@id": ORGANIZATION_ID },
          },
        ],
      }}
    />
  );
}
