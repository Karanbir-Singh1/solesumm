import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial & Content Correction Policy",
  description:
    "How SoleSum researches, tests, verifies against IRS and HMRC primary sources, updates tax years, and corrects US and UK freelancer calculators.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-6 rounded-2xl border border-stone-200/90 bg-white p-8 shadow-xs">
        <header className="space-y-2 border-b border-stone-100 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0B132B]">
            Editorial &amp; Content Correction Policy
          </h1>
          <p className="text-xs text-slate-500">
            Maintained by {SITE_CONFIG.editorialTeam} · Last updated: {SITE_CONFIG.lastReviewed}
          </p>
        </header>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">1. Primary Source Standards</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Every tax rate, allowance, and threshold published on {SITE_CONFIG.name} is checked
            against official government publications before release:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
            <li>
              <strong>United States:</strong>{" "}
              <a
                href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-emerald-700 hover:underline"
              >
                IRS Rev. Proc. 2025-32
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              , Form 1040-ES / Schedule SE instructions,{" "}
              <a
                href="https://www.ssa.gov/oact/cola/cbb.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-emerald-700 hover:underline"
              >
                SSA wage base notices
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              , and state tax agency schedules (such as California FTB and NY DTF).
            </li>
            <li>
              <strong>United Kingdom:</strong>{" "}
              <a
                href="https://www.gov.uk/income-tax-rates"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-emerald-700 hover:underline"
              >
                GOV.UK Income Tax &amp; NI rates
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              ,{" "}
              <a
                href="https://www.gov.scot/policies/taxes/income-tax/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-emerald-700 hover:underline"
              >
                gov.scot Scottish Income Tax bands
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              , HMRC Corporation Tax marginal relief rules, Dividend Tax rates, Payments on Account
              exemptions, and Student Loans Company thresholds.
            </li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">2. Calculator Testing &amp; Methodology</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Our US and UK tax calculation engine is verified with automated unit tests checking
            bracket boundaries, Personal Allowance tapering, Social Security wage base caps,
            Scottish 6-band Income Tax rates, HMRC Payments on Account exemptions (&lt;£1,000 and
            &gt;80% PAYE collected at source), SIPP relief-at-source net cash outlay, and extreme
            edge cases.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Where state-specific progressive brackets are not yet modeled (outside CA, NY, IL, TX,
            FL, and WA), calculators clearly label the editable flat-rate estimate and remind users
            to account for local city or county taxes.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">3. Editorial Independence</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Calculator formulas and plain-English guides are never influenced by advertising or
            affiliate relationships. See our{" "}
            <Link
              href="/affiliate-disclosure"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Affiliate Disclosure
            </Link>{" "}
            and{" "}
            <Link href="/disclaimer" className="font-semibold text-emerald-700 hover:underline">
              Financial &amp; Tax Disclaimer
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">4. Content Correction Policy</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Tax rules evolve every year. If you spot an outdated threshold, calculation bug, or
            unclear explanation, email{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-emerald-700 hover:underline"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            or visit our{" "}
            <Link href="/contact" className="font-semibold text-emerald-700 hover:underline">
              Contact page
            </Link>{" "}
            with the page URL and official reference. Verified corrections are prioritized, covered
            by regression tests, and reflected in the page&apos;s last-reviewed date. Learn more{" "}
            <Link href="/about" className="font-semibold text-emerald-700 hover:underline">
              About SoleSum
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
