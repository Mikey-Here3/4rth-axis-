import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { solutionConcepts } from "@/content/concepts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/services/",
    "/solutions/",
    "/industries/",
    "/about/",
    "/contact/",
    "/work/",
    "/faq/",
    "/privacy-policy/",
    "/terms/",
    "/cookie-policy/",
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${siteConfig.url}${r}`,
      lastModified: now,
      changeFrequency: r === "" ? ("weekly" as const) : ("monthly" as const),
      priority: r === "" ? 1.0 : 0.8,
    })),
    ...services.map((s) => ({
      url: `${siteConfig.url}/services/${s.slug}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...solutionConcepts.map((c) => ({
      url: `${siteConfig.url}/work/${c.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
