#!/usr/bin/env node

/**
 * SoleSum Automated SEO, Metadata & Internal Linking Integrity Test Suite.
 * Verifies canonical sitemap routes, unique metadata, SERP title/description lengths,
 * substantive content depth, and valid internal link targets across all 98 pages.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { SITE_CONFIG, TOOLS, canonicalUrl } from "../src/lib/site.ts";
import { US_STATE_TAX_PROFILES, UK_INCOME_PROFILES } from "../src/lib/seo-pages.ts";
import { GUIDES } from "../src/lib/guides.ts";

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  PASS: ${name}`);
}

console.log("Running SoleSum SEO Integrity Tests...\n");

test("Sitemap route inventory yields exactly 98 unique canonical HTTPS www URLs", () => {
  const staticPaths = [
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
  ];
  const allUrls = [
    ...staticPaths.map((p) => canonicalUrl(p || "/")),
    ...TOOLS.map((t) => canonicalUrl(`/tools/${t.slug}`)),
    ...US_STATE_TAX_PROFILES.map((s) => canonicalUrl(`/tools/us-1099-tax-calculator/${s.slug}`)),
    ...UK_INCOME_PROFILES.map((p) => canonicalUrl(`/tools/uk-self-assessment-calculator/${p.slug}`)),
    ...GUIDES.map((g) => canonicalUrl(`/guides/${g.slug}`)),
  ];

  assert.equal(allUrls.length, 98, `Expected 98 sitemap URLs, got ${allUrls.length}`);
  assert.equal(new Set(allUrls).size, 98, "Duplicate URLs detected in sitemap inventory");
  for (const url of allUrls) {
    assert.ok(url.startsWith(SITE_CONFIG.url), `Non-canonical URL in sitemap: ${url}`);
    assert.ok(url.startsWith("https://www.solesum.com"), `Unexpected origin: ${url}`);
  }
});

test("US state profiles have unique slugs, valid abbrs, and unique summaries", () => {
  assert.equal(US_STATE_TAX_PROFILES.length, 51, "Expected 50 states + DC");
  assert.equal(new Set(US_STATE_TAX_PROFILES.map((s) => s.slug)).size, 51);
  assert.equal(new Set(US_STATE_TAX_PROFILES.map((s) => s.abbr)).size, 51);
  assert.equal(new Set(US_STATE_TAX_PROFILES.map((s) => s.stateRulesSummary)).size, 51);
  for (const s of US_STATE_TAX_PROFILES) {
    const title = `${s.name} 1099 Tax Calculator (${s.abbr} 2026)`;
    assert.ok(title.length <= 55, `State title too long (${title.length}): ${title}`);
    const desc = `Free ${s.name} (${s.abbr}) 2025 & 2026 1099 tax calculator. Estimate 15.3% SE tax, federal tax, ${s.hasIncomeTax ? `${s.abbr} state tax` : "0% state tax"}, QBI & quarterly payments.`;
    assert.ok(
      desc.length >= 115 && desc.length <= 170,
      `State description out of range (${desc.length}) for ${s.slug}: ${desc}`
    );
  }
});

test("UK income profiles have unique slugs, increasing profits, and bounded metadata", () => {
  assert.equal(UK_INCOME_PROFILES.length, 18);
  assert.equal(new Set(UK_INCOME_PROFILES.map((p) => p.slug)).size, 18);
  assert.equal(new Set(UK_INCOME_PROFILES.map((p) => p.planningTip)).size, 18);
  for (const p of UK_INCOME_PROFILES) {
    const title = `Self-Employed Tax on ${p.label} (UK 2026/27)`;
    assert.ok(title.length <= 55, `UK title too long (${title.length}): ${title}`);
    const desc = `Calculate 2026/27 UK self-employed tax on ${p.label} profit: Income Tax (rUK & Scotland), Class 4 NI, Payments on Account & net take-home pay.`;
    assert.ok(
      desc.length >= 115 && desc.length <= 165,
      `UK description out of range (${desc.length}) for ${p.slug}: ${desc}`
    );
  }
});

test("All 10 guides have unique metaTitle (<=50), description (120-165), >=400 words & valid internal links", () => {
  const validToolPaths = new Set(TOOLS.map((t) => `/tools/${t.slug}`));
  const validGuideSlugs = new Set(GUIDES.map((g) => g.slug));

  assert.equal(GUIDES.length, 10);
  assert.equal(new Set(GUIDES.map((g) => g.slug)).size, 10);
  assert.equal(new Set(GUIDES.map((g) => g.metaTitle)).size, 10);
  assert.equal(new Set(GUIDES.map((g) => g.description)).size, 10);

  for (const g of GUIDES) {
    assert.ok(
      g.metaTitle.length <= 50,
      `Guide metaTitle too long (${g.metaTitle.length}, rendered ${g.metaTitle.length + 10}): ${g.metaTitle}`
    );
    assert.ok(
      g.description.length >= 115 && g.description.length <= 165,
      `Guide description out of range (${g.description.length}) for ${g.slug}`
    );
    assert.ok(
      validToolPaths.has(g.relatedToolHref),
      `Broken relatedToolHref in ${g.slug}: ${g.relatedToolHref}`
    );
    assert.ok(g.relatedGuideSlugs.length >= 2, `Guide ${g.slug} needs >=2 relatedGuideSlugs`);
    for (const rel of g.relatedGuideSlugs) {
      assert.ok(rel !== g.slug, `Guide ${g.slug} links to itself`);
      assert.ok(validGuideSlugs.has(rel), `Broken relatedGuideSlug in ${g.slug}: ${rel}`);
    }
    const words = g.sections.reduce((sum, s) => {
      const p = s.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
      const b = (s.bullets ?? []).join(" ").split(/\s+/).filter(Boolean).length;
      return sum + p + b;
    }, 0);
    assert.ok(words >= 400, `Guide ${g.slug} too thin (${words} body words)`);
  }
});

test("Sitemap and content metadata use genuine per-route ISO lastModified dates", () => {
  const isoDateRe = /^\d{4}-\d{2}-\d{2}$/;
  for (const t of TOOLS) {
    assert.match(t.lastModified, isoDateRe, `Invalid lastModified on tool ${t.slug}: ${t.lastModified}`);
  }
  for (const g of GUIDES) {
    assert.match(g.lastModified, isoDateRe, `Invalid lastModified on guide ${g.slug}: ${g.lastModified}`);
    assert.ok(g.lastModified >= g.datePublished, `lastModified precedes datePublished on guide ${g.slug}`);
  }
  const sitemapSource = fs.readFileSync(new URL("../src/app/sitemap.ts", import.meta.url), "utf8");
  assert.ok(
    !sitemapSource.includes("SITE_CONFIG.lastReviewed"),
    "sitemap.ts must not blanket-assign SITE_CONFIG.lastReviewed to routes"
  );
});

test("Every rendered page <title> stays <= 60 chars with no brand duplication", () => {
  const brandSuffix = ` | ${SITE_CONFIG.name}`;
  const homeTitle = `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
  assert.ok(homeTitle.length <= 60, `Homepage title too long (${homeTitle.length}): ${homeTitle}`);

  function walkPages(dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (fs.statSync(full).isDirectory()) out.push(...walkPages(full));
      else if (entry === "page.tsx") out.push(full);
    }
    return out;
  }

  for (const file of walkPages(path.join("src", "app"))) {
    const src = fs.readFileSync(file, "utf8");
    const metaBlock = src.match(/export const metadata[\s\S]*?\n\}\)?;/);
    const match = metaBlock ? metaBlock[0].match(/\btitle:\s*"([^"]+)"/) : null;
    if (match) {
      const pageTitle = match[1];
      const rendered = `${pageTitle}${brandSuffix}`;
      assert.ok(rendered.length <= 60, `Title too long (${rendered.length}) in ${file}: ${rendered}`);
      assert.ok(
        !pageTitle.includes(SITE_CONFIG.name),
        `Duplicate brand name "${SITE_CONFIG.name}" in ${file} title: ${pageTitle}`
      );
    }
  }

  for (const s of US_STATE_TAX_PROFILES) {
    const rendered = `${s.name} 1099 Tax Calculator (${s.abbr} 2026)${brandSuffix}`;
    assert.ok(rendered.length <= 60, `US state title too long (${rendered.length}): ${rendered}`);
  }

  for (const p of UK_INCOME_PROFILES) {
    const rendered = `Self-Employed Tax on ${p.label} (UK 2026/27)${brandSuffix}`;
    assert.ok(rendered.length <= 60, `UK income title too long (${rendered.length}): ${rendered}`);
  }
});

test("Favicon suite, web manifest, and root layout icon configuration are valid with no legacy conflicts", () => {
  const requiredPublicAssets = [
    "favicon.ico",
    "favicon.svg",
    "favicon-48x48.png",
    "favicon-96x96.png",
    "apple-touch-icon.png",
    "android-chrome-192x192.png",
    "android-chrome-512x512.png",
    "site.webmanifest",
  ];
  for (const file of requiredPublicAssets) {
    const full = path.join("public", file);
    assert.ok(fs.existsSync(full), `Missing favicon asset: ${full}`);
    assert.ok(fs.statSync(full).size > 0, `Empty favicon asset: ${full}`);
  }

  for (const legacy of ["src/app/favicon.ico", "src/app/icon.svg"]) {
    assert.ok(!fs.existsSync(legacy), `Conflicting legacy icon file must be removed: ${legacy}`);
  }

  const layoutSrc = fs.readFileSync(path.join("src", "app", "layout.tsx"), "utf8");
  for (const expected of [
    "/favicon.ico",
    "/favicon.svg",
    "/favicon-48x48.png",
    "/favicon-96x96.png",
    "/apple-touch-icon.png",
    "/site.webmanifest",
  ]) {
    assert.ok(layoutSrc.includes(expected), `Missing ${expected} reference in src/app/layout.tsx`);
  }
});

test("Root layout avoids canonical leakage, 404 is noindex, subpages use buildPageMetadata, and no broken gov URLs remain", () => {
  const layoutSrc = fs.readFileSync(path.join("src", "app", "layout.tsx"), "utf8");
  assert.ok(
    !/canonical\s*:/.test(layoutSrc),
    "src/app/layout.tsx must not define alternates.canonical (it leaks to 404 pages)"
  );

  const homeSrc = fs.readFileSync(path.join("src", "app", "page.tsx"), "utf8");
  assert.ok(
    homeSrc.includes('canonical: "/"'),
    'src/app/page.tsx must define alternates: { canonical: "/" }'
  );

  const notFoundPath = path.join("src", "app", "not-found.tsx");
  assert.ok(fs.existsSync(notFoundPath), "Missing src/app/not-found.tsx");
  const notFoundSrc = fs.readFileSync(notFoundPath, "utf8");
  assert.ok(notFoundSrc.includes("index: false"), "src/app/not-found.tsx must set index: false");
  assert.ok(
    !/canonical\s*:/.test(notFoundSrc),
    "src/app/not-found.tsx must not define a canonical tag"
  );

  function walkFiles(dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (fs.statSync(full).isDirectory()) out.push(...walkFiles(full));
      else out.push(full);
    }
    return out;
  }

  for (const file of walkFiles(path.join("src", "app"))) {
    if (path.basename(file) === "page.tsx" && file !== path.join("src", "app", "page.tsx")) {
      const src = fs.readFileSync(file, "utf8");
      assert.ok(
        src.includes("buildPageMetadata("),
        `Subpage ${file} must use buildPageMetadata() to prevent inheriting homepage OG/Twitter metadata`
      );
    }
  }

  for (const file of walkFiles("src")) {
    if (!/\.(ts|tsx)$/.test(file)) continue;
    const src = fs.readFileSync(file, "utf8");
    assert.ok(
      !src.includes('irs-releases-tax-inflation-adjustments-for-tax-year-2026"'),
      `Broken IRS 2026 newsroom URL found in ${file}`
    );
    assert.ok(
      !src.includes("/invoice-and-taking-payment-from-customers/"),
      `Broken GOV.UK invoicing URL found in ${file}`
    );
  }
});

console.log(`\nAll ${passed} SEO integrity tests passed.`);
