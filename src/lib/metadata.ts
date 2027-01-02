import type { Metadata } from "next";
import { SITE_CONFIG, canonicalUrl } from "@/lib/site";

export const DEFAULT_OG_IMAGE = {
  url: "/solesum-logo.jpg",
  width: 1024,
  height: 1024,
  alt: "SoleSum — US & UK Freelancer Tax & Rate Calculators",
};

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  socialTitle?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Builds consistent page-level metadata (canonical, OpenGraph, and Twitter)
 * so subpages never inherit homepage OG/Twitter tags from the root layout.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  socialTitle,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetadataOptions): Metadata {
  const fullSocialTitle = socialTitle ?? `${title} | ${SITE_CONFIG.name}`;
  const url = canonicalUrl(path);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_US",
      siteName: SITE_CONFIG.name,
      url,
      title: fullSocialTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
      ...(type === "article"
        ? {
            ...(publishedTime ? { publishedTime } : {}),
            ...(modifiedTime ? { modifiedTime } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
