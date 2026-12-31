#!/usr/bin/env node

/**
 * Submit new, modified, or deleted URLs to the IndexNow API (Bing, Yandex, etc.).
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs                       # Submits all URLs from https://www.solesum.com/sitemap.xml
 *   node scripts/submit-indexnow.mjs --dry-run             # Prints payload without sending
 *   INPUT_URLS="https://www.solesum.com/tools/uk-vat-calculator" node scripts/submit-indexnow.mjs
 */

const HOST = "www.solesum.com";
const CANONICAL_ORIGIN = `https://${HOST}`;
const SITEMAP_URL = `${CANONICAL_ORIGIN}/sitemap.xml`;
const INDEXNOW_KEY = "1c6f24c29e9041998d234ecda124cc4f";
const KEY_LOCATION = `${CANONICAL_ORIGIN}/${INDEXNOW_KEY}.txt`;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const REQUEST_TIMEOUT_MS = 15000;
const MAX_URLS_PER_BATCH = 500;

function normalizeCanonicalUrl(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return null;
  const candidate = trimmed.startsWith("http://") || trimmed.startsWith("https://")
    ? trimmed
    : `${CANONICAL_ORIGIN}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error(`Invalid URL rejected: ${trimmed}`);
  }
  if (parsed.protocol !== "https:" || parsed.hostname !== HOST) {
    throw new Error(`URL outside canonical host (${CANONICAL_ORIGIN}) rejected: ${trimmed}`);
  }
  return parsed.toString();
}

function extractSitemapUrls(xml) {
  const urls = [];
  const regex = /<loc>([^<]+)<\/loc>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    const url = match[1].trim();
    if (url.startsWith(CANONICAL_ORIGIN)) {
      urls.push(url);
    }
  }
  return [...new Set(urls)];
}

async function getUrlsToSubmit(cliUrls) {
  if (cliUrls.length > 0) {
    const normalized = cliUrls.map(normalizeCanonicalUrl).filter(Boolean);
    return [...new Set(normalized)].slice(0, MAX_URLS_PER_BATCH);
  }

  console.log(`Fetching sitemap from ${SITEMAP_URL}...`);
  const res = await fetch(SITEMAP_URL, {
    headers: { "User-Agent": "SoleSum-IndexNow-Submitter/1.0" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap (${res.status} ${res.statusText})`);
  }

  const xml = await res.text();
  const urls = extractSitemapUrls(xml);
  if (urls.length === 0) {
    throw new Error("No canonical URLs found in sitemap.xml");
  }
  return urls.slice(0, MAX_URLS_PER_BATCH);
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const envUrls = (process.env.INPUT_URLS || "")
    .split(/\s+/)
    .map((u) => u.trim())
    .filter(Boolean);
  const cliUrls = [...args.filter((a) => !a.startsWith("--")), ...envUrls];

  const urlList = await getUrlsToSubmit(cliUrls);
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Prepared ${urlList.length} URL(s) for IndexNow (${HOST}).`);

  if (dryRun) {
    console.log("Dry run enabled. Payload preview:");
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  // Verify key file is reachable before submitting
  const keyCheck = await fetch(KEY_LOCATION, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!keyCheck.ok) {
    throw new Error(
      `IndexNow key file not reachable at ${KEY_LOCATION} (${keyCheck.status}). Ensure the latest deployment is live first.`
    );
  }
  const keyText = (await keyCheck.text()).trim();
  if (keyText !== INDEXNOW_KEY) {
    throw new Error(`Key file content mismatch at ${KEY_LOCATION}.`);
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (response.status === 200 || response.status === 202) {
    console.log(
      `IndexNow submission succeeded (HTTP ${response.status}) for ${urlList.length} URL(s).`
    );
  } else {
    const body = await response.text().catch(() => "");
    throw new Error(`IndexNow API returned HTTP ${response.status}: ${body}`);
  }
}

main().catch((err) => {
  console.error("IndexNow error:", err.message);
  process.exit(1);
});
