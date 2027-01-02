import type { MetadataRoute } from "next";
import { blogPosts } from "./data/blog";
import { keyServices, SITE_URL } from "./data/company";
import { industriesData } from "./data/industries";
import { mohaliPages, mohaliPath } from "./data/mohaliPages";

export const dynamic = "force-static";

const baseUrl = SITE_URL;

const staticRoutes = [
  "/",
  "/about/",
  "/services/",
  "/ai-solutions/",
  "/industries/",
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
    ...mohaliPages.map((page) => ({ url: `${baseUrl}${mohaliPath(page.slug)}` })),
    ...Object.keys(industriesData).map((slug) => ({ url: `${baseUrl}/industries/${slug}/` })),
    ...blogPosts.map((post) => ({ url: `${baseUrl}/blog/${post.slug}/`, lastModified: post.updated ?? post.date })),
  ];
}
