#!/usr/bin/env node

/**
 * SoleSum Automated Security Regression & Hygiene Test Suite.
 * Verifies headers/CSP, JSON-LD XSS escaping, numeric input bounds,
 * static secret/sink hygiene, workflow injection safety, and SEO preservation.
 */

import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import {
  calculateUs1099Tax,
  calculateUkSelfAssessment,
  calculateUkSoleTraderVsLtd,
  calculateUkDividendTax,
} from "../src/lib/tax-engine.ts";
import { SITE_CONFIG } from "../src/lib/site.ts";

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  PASS: ${name}`);
}

function walkFiles(dir, exts) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walkFiles(full, exts));
    else if (exts.some((ext) => full.endsWith(ext))) out.push(full);
  }
  return out;
}

console.log("Running SoleSum Security Regression Tests...\n");

test("next.config.ts enforces hardened security headers and strict CSP", () => {
  const cfg = readFileSync("next.config.ts", "utf8");
  for (const required of [
    "poweredByHeader: false",
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload",
    "X-Content-Type-Options",
    "nosniff",
    "X-Frame-Options",
    '"DENY"',
    "Cross-Origin-Opener-Policy",
    "Cross-Origin-Resource-Policy",
    "X-DNS-Prefetch-Control",
    "object-src 'none'",
    "frame-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ]) {
    assert.ok(cfg.includes(required), `Missing security directive in next.config.ts: ${required}`);
  }
  assert.ok(!cfg.includes("unsafe-eval"), "CSP must not allow unsafe-eval");
});

test("JsonLd serializer neutralizes script breakout and HTML injection characters", () => {
  const src = readFileSync("src/components/JsonLd.tsx", "utf8");
  assert.ok(src.includes("\\u003c"), "Must escape <");
  assert.ok(src.includes("\\u003e"), "Must escape >");
  assert.ok(src.includes("\\u0026"), "Must escape &");
  assert.ok(src.includes("\\u2028"), "Must escape U+2028");
  assert.ok(src.includes("\\u2029"), "Must escape U+2029");
});

test("Tax engine safely handles NaN, Infinity, negative, and extreme numeric inputs", () => {
  for (const bad of [NaN, Infinity, -Infinity, -999999, 1e308]) {
    const us = calculateUs1099Tax({
      grossIncome: bad,
      expenses: bad,
      filingStatus: "single",
      taxYear: "2026",
      stateCode: "CA",
      includeQbi: true,
    });
    assert.ok(Number.isFinite(us.totalTax) && us.totalTax >= 0);
    assert.ok(Number.isFinite(us.takeHomePay) && us.takeHomePay >= 0);

    const uk = calculateUkSelfAssessment({
      grossTurnover: bad,
      allowableExpenses: bad,
      pensionContribution: bad,
      studentLoanPlan: "plan2",
      taxYear: "2026/27",
      taxRegion: "scotland",
    });
    assert.ok(Number.isFinite(uk.totalBill) && uk.totalBill >= 0);
    assert.ok(Number.isFinite(uk.takeHomePay) && uk.takeHomePay >= 0);

    const ltd = calculateUkSoleTraderVsLtd({
      annualProfit: bad,
      directorSalary: bad,
      extraLtdAccountancy: bad,
      taxYear: "2026/27",
    });
    assert.ok(Number.isFinite(ltd.ltdTakeHome) && ltd.ltdTakeHome >= 0);

    const div = calculateUkDividendTax({
      salary: bad,
      dividends: bad,
      taxYear: "2026/27",
    });
    assert.ok(Number.isFinite(div.dividendTax) && div.dividendTax >= 0);
  }
});

test("Source tree contains zero unsafe sinks, leaked secrets, or unapproved AdSense code", () => {
  const files = walkFiles("src", [".ts", ".tsx"]);
  const forbidden = [
    /\beval\s*\(/,
    /new\s+Function\s*\(/,
    /document\.write\s*\(/,
    /\.innerHTML\s*=/,
    /googlesyndication\.com/,
    /adsbygoogle/,
    /sk_live_[A-Za-z0-9]+/,
    /ghp_[A-Za-z0-9]{20,}/,
    /AKIA[0-9A-Z]{16}/,
    /BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/,
  ];

  for (const file of files) {
    const content = readFileSync(file, "utf8");
    for (const pattern of forbidden) {
      assert.ok(!pattern.test(content), `Forbidden pattern ${pattern} found in ${file}`);
    }
    // Every target="_blank" must include rel with noopener and noreferrer
    if (content.includes('target="_blank"')) {
      assert.ok(
        content.includes("noopener") && content.includes("noreferrer"),
        `target="_blank" without noopener noreferrer in ${file}`
      );
    }
  }
  assert.equal(SITE_CONFIG.adsEnabled, false, "AdSense must remain disabled pre-application");
  assert.equal(SITE_CONFIG.adsensePublisherId, "", "AdSense publisher ID must remain empty");
  assert.ok(!existsSync("public/ads.txt"), "public/ads.txt must not exist pre-application");
});

test("GitHub Actions workflows enforce least-privilege permissions and avoid shell injection", () => {
  const workflows = walkFiles(".github/workflows", [".yml", ".yaml"]);
  assert.ok(workflows.length >= 2, "Expected security and indexnow workflows");
  for (const wf of workflows) {
    const content = readFileSync(wf, "utf8");
    assert.ok(content.includes("permissions:"), `Missing permissions block in ${wf}`);
    // Disallow direct ${{ inputs.* }} inside run: lines
    const lines = content.split(/\r?\n/);
    let inRun = false;
    for (const line of lines) {
      if (/^\s*run:\s*/.test(line)) {
        inRun = true;
        assert.ok(!/\$\{\{\s*inputs\./.test(line), `Shell injection risk in ${wf}: ${line}`);
      } else if (inRun && /^\s+[a-z_-]+:\s*/.test(line) && !/^\s{10,}/.test(line)) {
        inRun = false;
      } else if (inRun) {
        assert.ok(!/\$\{\{\s*inputs\./.test(line), `Shell injection risk in ${wf}: ${line}`);
      }
    }
  }
});

test("SEO IndexNow verification file and RFC 9116 security.txt exist and are valid", () => {
  const keyPath = "public/1c6f24c29e9041998d234ecda124cc4f.txt";
  assert.ok(existsSync(keyPath), "IndexNow key file missing");
  assert.equal(readFileSync(keyPath, "utf8").trim(), "1c6f24c29e9041998d234ecda124cc4f");

  const secTxt = "public/.well-known/security.txt";
  assert.ok(existsSync(secTxt), "security.txt missing");
  const secContent = readFileSync(secTxt, "utf8");
  assert.ok(secContent.includes("Contact: mailto:hello@solesum.com"));
  assert.ok(secContent.includes("Expires:"));
});

console.log(`\nAll ${passed} security regression tests passed.`);
