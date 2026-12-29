import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial & Content Correction Policy",
  description:
    "How SoleSum researches, verifies, updates, and corrects US and UK tax calculators and freelancer finance guides.",
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Editorial &amp; Content Correction Policy
        </h1>
        <p className="text-xs text-slate-500">Last updated: {SITE_CONFIG.lastReviewed}</p>

        <h2 className="text-lg font-bold text-slate-900">1. Primary Source Standards</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Every tax rate, allowance, and threshold published on {SITE_CONFIG.name} is checked
          against primary government publications before publication:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600">
          <li>
            <strong>United States:</strong> IRS Revenue Procedures, Form 1040-ES / Schedule SE
            instructions, Social Security Administration wage base notices, and state tax agency
            publications (such as California FTB and NY DTF).
          </li>
          <li>
            <strong>United Kingdom:</strong> HMRC and GOV.UK Income Tax rates, National Insurance
            thresholds, Corporation Tax marginal relief rules, Dividend Tax rates, and Student
            Loans Company repayment thresholds.
          </li>
        </ul>

        <h2 className="text-lg font-bold text-slate-900">2. Calculator Testing &amp; Methodology</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Our core US and UK tax calculation functions are covered by automated verification tests
          checking bracket boundaries, allowance tapering, wage base caps, and edge cases (zero,
          negative, and high-income inputs). Every calculator displays its tax year, key
          assumptions, and known limitations (such as Scottish devolved Income Tax bands or local
          US city taxes).
        </p>

        <h2 className="text-lg font-bold text-slate-900">3. Editorial Independence</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Calculator results and educational guides are never altered by advertising or affiliate
          relationships. Software recommendations are chosen for relevance to US 1099 contractors
          and UK sole traders.
        </p>

        <h2 className="text-lg font-bold text-slate-900">4. Content Correction Policy</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Tax rules evolve every tax year. If you spot an outdated threshold, calculation bug, or
          unclear explanation, email{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-semibold text-emerald-700 hover:underline"
          >
            {SITE_CONFIG.email}
          </a>{" "}
          with the page URL and details. Verified corrections are prioritized, updated in code, and
          reflected in the page&apos;s last-reviewed date.
        </p>
      </article>
    </div>
  );
}
