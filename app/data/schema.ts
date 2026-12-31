import { type KeyServiceItem, SITE_URL } from "./company";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function servicePath(id: string) {
  return id === "ai-services" ? "/ai-solutions/" : `/services/${id}/`;
}

/** Home is added automatically as the first step. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.name,
      item: `${SITE_URL}${step.path}`,
    })),
  };
}

export function serviceJsonLd(service: KeyServiceItem, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.shortTitle,
    description,
    url: `${SITE_URL}${servicePath(service.id)}`,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
  };
}
