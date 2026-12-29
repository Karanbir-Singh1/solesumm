import type { MetadataRoute } from "next";
import { SITE_CONFIG, TOOLS } from "@/lib/site";
import { GUIDES } from "@/lib/guides";
import { UK_INCOME_PROFILES, US_STATE_TAX_PROFILES } from "@/lib/seo-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/guides",
    "/about",
    "/contact",
    "/editorial-policy",
    "/privacy-policy",
    "/cookie-policy",
    "/terms-of-use",
    "/affiliate-disclosure",
    "/disclaimer",
  ].map((path) => ({
    url: `${SITE_CONFIG.url}${path}`,
    lastModified: SITE_CONFIG.lastReviewed,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/guides" ? 0.85 : 0.6,
  }));

  const toolRoutes = TOOLS.map((tool) => ({
    url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
    lastModified: SITE_CONFIG.lastReviewed,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const usStateRoutes = US_STATE_TAX_PROFILES.map((s) => ({
    url: `${SITE_CONFIG.url}/tools/us-1099-tax-calculator/${s.slug}`,
    lastModified: SITE_CONFIG.lastReviewed,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const ukIncomeRoutes = UK_INCOME_PROFILES.map((p) => ({
    url: `${SITE_CONFIG.url}/tools/uk-self-assessment-calculator/${p.slug}`,
    lastModified: SITE_CONFIG.lastReviewed,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const guideRoutes = GUIDES.map((guide) => ({
    url: `${SITE_CONFIG.url}/guides/${guide.slug}`,
    lastModified: SITE_CONFIG.lastReviewed,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...toolRoutes, ...usStateRoutes, ...ukIncomeRoutes, ...guideRoutes];
}
