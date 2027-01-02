import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy",
  description:
    "Understand how SoleSum handles browser-side storage, zero account cookies, future advertising cookies, and UK/EEA GDPR consent management.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Cookie Policy</h1>
        <p className="text-xs text-slate-500">Last updated: {SITE_CONFIG.lastReviewed}</p>

        <p className="text-sm leading-relaxed text-slate-600">
          This Cookie Policy explains how <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url})
          uses cookies and similar browser technologies.
        </p>

        <h2 className="text-lg font-bold text-slate-900">1. Browser-Side Calculators</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Our financial calculators and invoice generator run locally in your browser without
          requiring user accounts or storing your financial figures in server cookies.
        </p>

        <h2 className="text-lg font-bold text-slate-900">2. Advertising &amp; Consent (UK &amp; EEA)</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          {SITE_CONFIG.name} does not currently serve third-party display advertising. If we enable
          Google AdSense or other advertising networks in the future, those partners may use
          cookies to serve and measure ads. Before personalized advertising cookies are set for
          visitors in the United Kingdom and European Economic Area (EEA), we will present a
          Google-certified Consent Management Platform (CMP) allowing you to accept, reject, or
          customize consent preferences.
        </p>

        <h2 className="text-lg font-bold text-slate-900">3. Managing Cookies</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          You can clear or block cookies anytime in your browser settings. For more information on
          how we handle data, see our{" "}
          <Link href="/privacy-policy" className="font-semibold text-emerald-700 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
