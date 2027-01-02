import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Financial & Tax Disclaimer",
  description:
    "Important educational-use disclaimer covering SoleSum's US 1099 and UK sole trader tax estimates, assumptions, and professional advice guidance.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-6 rounded-2xl border border-stone-200/90 bg-white p-8 shadow-xs">
        <header className="space-y-2 border-b border-stone-100 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0B132B]">
            Financial &amp; Tax Disclaimer
          </h1>
          <p className="text-xs text-slate-500">Last updated: {SITE_CONFIG.lastReviewed}</p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">1. Educational Planning Only</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            All calculators, worked examples, invoice templates, and articles on {SITE_CONFIG.name}{" "}
            are provided strictly for general informational and educational planning purposes. They
            do not constitute professional tax, accounting, financial, or legal advice, and using
            this website does not create an advisor-client relationship.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">2. Tax Year Scope &amp; Limitations</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Tax rates, allowances, and thresholds in the United States (IRS, SSA, and state tax
            agencies) and the United Kingdom (HMRC and devolved Scottish/Welsh provisions) change
            regularly and depend on your full personal circumstances. For transparency:
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600">
            <li>
              US 1099 calculators model single-member Schedule C income for 2025 and 2026. CA, NY,
              IL, TX, FL, and WA use state-specific rules; other states use an editable estimated
              effective flat rate and do not automatically include local city or county taxes.
            </li>
            <li>
              UK calculators model 2025/26 and 2026/27 rates for England/Wales/NI and Scotland, but
              do not model W-2/PAYE dual-employment tax codes, benefits in kind, or Capital Gains
              Tax unless explicitly noted.
            </li>
          </ul>
          <p className="text-sm leading-relaxed text-slate-600">
            Always verify final filing obligations with a qualified CPA, Enrolled Agent, or UK
            Chartered Accountant. See our{" "}
            <Link href="/editorial-policy" className="font-semibold text-emerald-700 hover:underline">
              Editorial &amp; Correction Policy
            </Link>{" "}
            for how we source and update rates.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">3. Browser-Side Privacy &amp; Affiliates</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Calculator inputs remain locally in your browser and are never transmitted to or stored
            on our servers. Some resource cards link to third-party software providers; read our{" "}
            <Link
              href="/affiliate-disclosure"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Affiliate Disclosure
            </Link>{" "}
            and{" "}
            <Link href="/terms-of-use" className="font-semibold text-emerald-700 hover:underline">
              Terms of Use
            </Link>{" "}
            for full details.
          </p>
        </section>
      </article>
    </div>
  );
}
