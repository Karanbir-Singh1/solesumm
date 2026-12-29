import type { MetadataRoute } from "next";
import { SITE_CONFIG, TOOLS } from "@/lib/site";
import { GUIDES } from "@/lib/guides";
import { UK_INCOME_PROFILES, US_STATE_TAX_PROFILES } from "@/lib/seo-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/guides", "/about", "/contact", "/privacy-policy", "/disclaimer"].map(
    (path) => ({
      url: `${SITE_CONFIG.url}${path}`,
      lastModified: "2026-12-29",
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })
  );

  const toolRoutes = TOOLS.map((tool) => ({
    url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
    lastModified: "2026-12-29",
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const usStateRoutes = US_STATE_TAX_PROFILES.map((s) => ({
    url: `${SITE_CONFIG.url}/tools/us-1099-tax-calculator/${s.slug}`,
    lastModified: "2026-12-29",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const ukIncomeRoutes = UK_INCOME_PROFILES.map((p) => ({
    url: `${SITE_CONFIG.url}/tools/uk-self-assessment-calculator/${p.slug}`,
    lastModified: "2026-12-29",
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const guideRoutes = GUIDES.map((guide) => ({
    url: `${SITE_CONFIG.url}/guides/${guide.slug}`,
    lastModified: "2026-12-29",
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...toolRoutes, ...usStateRoutes, ...ukIncomeRoutes, ...guideRoutes];
}
