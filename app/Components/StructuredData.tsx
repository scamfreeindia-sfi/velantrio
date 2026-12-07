
export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Velantrio Ventures",
    "url": "https://velantrio.com",
    "logo": "https://velantrio.com/logo.png",
    "description": "Velantrio Ventures is a business solutions and outsourcing company helping international businesses streamline operations, access skilled talent, and build reliable offshore teams from India.",
    "founder": {
      "@type": "Person",
      "name": "Pardeep Singh",
      "jobTitle": "Founder",
      "sameAs": [
        "https://www.linkedin.com/company/143062273/admin/dashboard/",
        "https://x.com/Pardeepsin68085"
      ]
    },
    "employee": [
      {
        "@type": "Person",
        "name": "Pardeep Singh",
        "jobTitle": "Founder",
        "sameAs": [
          "https://www.linkedin.com/company/143062273/admin/dashboard/",
          "https://x.com/Pardeepsin68085"
        ]
      },
      {
        "@type": "Person",
        "name": "Ankit Sharma",
        "jobTitle": "Chief Executive Officer (CEO)",
        "sameAs": [
          "https://www.linkedin.com/company/velantrio"
        ]
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Plot no I - 36, Sector 83, JLPL Industrial Area",
      "addressLocality": "Sahibzada Ajit Singh Nagar (Mohali)",
      "addressRegion": "Punjab",
      "postalCode": "140306",
      "addressCountry": "India"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-XXXXXXXXXX",
      "contactType": "customer service",
      "areaServed": "Worldwide",
      "availableLanguage": "en"
    },
    "sameAs": [
      "https://www.linkedin.com/company/velantrio",
      "https://twitter.com/velantrio",
      "https://www.linkedin.com/company/143062273/admin/dashboard/",
      "https://x.com/Pardeepsin68085"
    ]
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Business Solutions & Offshore Outsourcing",
    "provider": {
      "@type": "Organization",
      "name": "Velantrio Ventures"
    },
    "description": "Dedicated offshore teams, Business Process Outsourcing (BPO), IT consulting, web & CRM development, digital operations, and data management & validation from India.",
    "areaServed": ["Mohali", "Chandigarh", "India", "Worldwide"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Velantrio Ventures Key Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Dedicated Offshore Teams & Staffing Solutions"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Business Process Outsourcing (BPO)"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "IT Consulting & Technology Solutions"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Web & CRM Development"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Digital Operations & Business Support"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Data Management & Validation"
          }
        }
      ]
    }
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What outsourcing services does Velantrio provide?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Velantrio provides high-performance outsourcing solutions including Tele Data Validation, BPO, KPO, Back Office Support, and Lead Generation engineered for accuracy and scale."
        }
      },
      {
        "@type": "Question",
        "name": "What is Tele Data Validation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tele Data Validation is a process where we verify and enrich your customer or lead data through tele-verification, ensuring high accuracy and conversion rates for your sales teams."
      }
      },
      {
        "@type": "Question",
        "name": "How can BPO and KPO services help my business grow?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "By outsourcing non-core processes like data management, customer support, and knowledge-based tasks to Velantrio, businesses can focus on core growth while reducing operational costs and increasing efficiency."
        }
      }
    ]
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
