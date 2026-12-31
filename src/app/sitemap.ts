import type { MetadataRoute } from "next";
import { SITE_CONFIG, TOOLS } from "@/lib/site";
import { GUIDES } from "@/lib/guides";
import { UK_INCOME_PROFILES, US_STATE_TAX_PROFILES } from "@/lib/seo-pages";

const US_STATE_PAGES_LASTMOD = "2026-12-31";
const UK_INCOME_PAGES_LASTMOD = "2026-12-31";

const STATIC_ROUTE_DATES: Array<{
  path: string;
  lastModified: string;
  priority: number;
}> = [
  { path: "", lastModified: "2026-12-31", priority: 1 },
  { path: "/guides", lastModified: "2026-12-29", priority: 0.85 },
  { path: "/about", lastModified: "2026-12-31", priority: 0.6 },
  { path: "/contact", lastModified: "2026-12-31", priority: 0.6 },
  { path: "/editorial-policy", lastModified: "2026-12-31", priority: 0.6 },
  { path: "/privacy-policy", lastModified: "2026-12-29", priority: 0.6 },
  { path: "/cookie-policy", lastModified: "2026-12-31", priority: 0.6 },
  { path: "/terms-of-use", lastModified: "2026-12-31", priority: 0.6 },
  { path: "/affiliate-disclosure", lastModified: "2026-12-31", priority: 0.6 },
  { path: "/disclaimer", lastModified: "2026-12-31", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = STATIC_ROUTE_DATES.map(({ path, lastModified, priority }) => ({
    url: `${SITE_CONFIG.url}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));

  const toolRoutes = TOOLS.map((tool) => ({
    url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
    lastModified: tool.lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const usStateRoutes = US_STATE_TAX_PROFILES.map((s) => ({
    url: `${SITE_CONFIG.url}/tools/us-1099-tax-calculator/${s.slug}`,
    lastModified: US_STATE_PAGES_LASTMOD,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const ukIncomeRoutes = UK_INCOME_PROFILES.map((p) => ({
    url: `${SITE_CONFIG.url}/tools/uk-self-assessment-calculator/${p.slug}`,
    lastModified: UK_INCOME_PAGES_LASTMOD,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const guideRoutes = GUIDES.map((guide) => ({
    url: `${SITE_CONFIG.url}/guides/${guide.slug}`,
    lastModified: guide.lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...toolRoutes, ...usStateRoutes, ...ukIncomeRoutes, ...guideRoutes];
}
