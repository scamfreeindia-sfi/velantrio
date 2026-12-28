import type { MetadataRoute } from "next";
import { blogPosts } from "./data/blog";
import { keyServices } from "./data/company";
import { industriesData } from "./data/industries";

export const dynamic = "force-static";

const baseUrl = "https://velantrio.com";

const staticRoutes = [
  "/",
  "/about/",
  "/services/",
  "/ai-solutions/",
  "/industries/",
  "/case-studies/",
  "/careers/",
  "/resources/",
  "/blog/",
  "/contact/",
  "/compliance/",
  "/security/",
  "/privacy/",
  "/terms/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((route) => ({ url: `${baseUrl}${route}` })),
    ...keyServices
      .filter((service) => service.id !== "ai-services")
      .map((service) => ({ url: `${baseUrl}/services/${service.id}/` })),
    ...Object.keys(industriesData).map((slug) => ({ url: `${baseUrl}/industries/${slug}/` })),
    ...blogPosts.map((post) => ({ url: `${baseUrl}/blog/${post.slug}/`, lastModified: post.date })),
  ];
}
