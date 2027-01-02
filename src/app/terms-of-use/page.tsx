import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Terms of Use governing access to SoleSum's free US 1099 and UK sole trader tax calculators, freelance rate estimators, invoice tools, and guides.",
  path: "/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Terms of Use</h1>
        <p className="text-xs text-slate-500">Last updated: {SITE_CONFIG.lastReviewed}</p>

        <p className="text-sm leading-relaxed text-slate-600">
          By accessing or using <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url}), you
          agree to these Terms of Use. If you do not agree, please discontinue use of the site.
        </p>

        <h2 className="text-lg font-bold text-slate-900">1. Educational Estimates Only</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          All calculators, rate estimators, invoice templates, and articles are provided strictly
          for general informational and planning purposes. Nothing on {SITE_CONFIG.name}{" "}
          constitutes tax, accounting, legal, or financial advice. See our{" "}
          <Link href="/disclaimer" className="font-semibold text-emerald-700 hover:underline">
            Financial &amp; Tax Disclaimer
          </Link>
          .
        </p>

        <h2 className="text-lg font-bold text-slate-900">2. Accuracy &amp; No Warranty</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          We work carefully to align our models with published IRS, US state, and HMRC/GOV.UK
          thresholds, but tax laws change frequently and individual circumstances vary. The site is
          provided &ldquo;as is&rdquo; without warranties of any kind. You are solely responsible
          for verifying tax filings and invoice figures with official agencies or a qualified
          accountant.
        </p>

        <h2 className="text-lg font-bold text-slate-900">3. Acceptable Use</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          You may use our free calculators and invoice generator for personal or commercial
          business planning. You may not scrape, mirror, or redistribute our content or code in a
          way that misrepresents ownership or disrupts site availability.
        </p>

        <h2 className="text-lg font-bold text-slate-900">4. External Links</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          {SITE_CONFIG.name} links to official government portals (IRS.gov, GOV.UK) and third-party
          software providers. We are not responsible for the content, privacy practices, or pricing
          of external websites.
        </p>

        <h2 className="text-lg font-bold text-slate-900">5. Contact</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Questions about these terms can be sent to{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-semibold text-emerald-700 hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </article>
    </div>
  );
}
