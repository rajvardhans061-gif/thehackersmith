import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/site-config";
import { programs } from "@/data/programs";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.6 },
    { path: "/programs", priority: 0.9 },
    { path: "/testimonials", priority: 0.6 },
    { path: "/enroll", priority: 0.8 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
    { path: "/refund-policy", priority: 0.2 },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route.path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route.priority,
    })),
    ...programs.map((program) => ({
      url: `${siteConfig.url}/programs/${program.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...programs
      .filter((program) => program.brochure.status === "available")
      .map((program) => ({
        url: `${siteConfig.url}/programs/${program.slug}/brochure`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
  ];
}
