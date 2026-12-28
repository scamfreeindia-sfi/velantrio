import { PUBLIC_LINKEDIN_URL, PUBLIC_X_URL } from "../data/company";

export default function StructuredData() {
  const isValidUrl = (url: string | null) =>
    Boolean(url && url.toLowerCase() !== "none" && url.startsWith("http"));
  const sameAs = [
    ...(isValidUrl(PUBLIC_LINKEDIN_URL) && PUBLIC_LINKEDIN_URL ? [PUBLIC_LINKEDIN_URL] : []),
    ...(isValidUrl(PUBLIC_X_URL) && PUBLIC_X_URL ? [PUBLIC_X_URL] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Velantrio",
    url: "https://velantrio.com",
    logo: "https://velantrio.com/logo.png",
    description:
      "Velantrio provides tele data validation, BPO, KPO, and dedicated offshore support from Mohali, India with SLA-backed accuracy and daily reporting.",
    telephone: "+91 8930071652",
    email: "info@velantrio.com",
    founder: {
      "@type": "Person",
      name: "Pardeep Singh",
      jobTitle: "Founder",
    },
    employee: [
      {
        "@type": "Person",
        name: "Pardeep Singh",
        jobTitle: "Founder",
      },
      {
        "@type": "Person",
        name: "Ankit Sharma",
        jobTitle: "Chief Executive Officer (CEO)",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. I-36, Sector 83, JLPL Industrial Area",
      addressLocality: "Sahibzada Ajit Singh Nagar (Mohali)",
      addressRegion: "Punjab",
      postalCode: "140306",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91 8930071652",
      email: "info@velantrio.com",
      contactType: "customer service",
      areaServed: "Worldwide",
      availableLanguage: "en",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Business Process Outsourcing & Tele Data Validation",
    provider: {
      "@type": "Organization",
      name: "Velantrio",
    },
    description:
      "Dedicated offshore teams, Business Process Outsourcing (BPO), IT consulting, web & CRM development, digital operations, and tele data validation from Mohali, India.",
    areaServed: ["Mohali", "Chandigarh", "India", "Worldwide"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Velantrio Key Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Dedicated Offshore Teams & Staffing Solutions",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Business Process Outsourcing (BPO)",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "IT Consulting & Technology Solutions",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web & CRM Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Operations & Business Support",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Data Management & Validation",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Solutions & Workflow Automation",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </>
  );
}
