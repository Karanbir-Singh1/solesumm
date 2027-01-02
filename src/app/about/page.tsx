import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn how SoleSum builds free, verified, privacy-first tax, rate, and invoicing calculators for US 1099 contractors and UK sole traders.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-6 rounded-2xl border border-stone-200/90 bg-white p-8 shadow-xs">
        <header className="space-y-2 border-b border-stone-100 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0B132B]">
            About SoleSum
          </h1>
          <p className="text-xs text-slate-500">
            Maintained by {SITE_CONFIG.editorialTeam} · Last reviewed {SITE_CONFIG.lastReviewed}
          </p>
        </header>

        <p className="text-sm leading-relaxed text-slate-600">
          SoleSum was built to give independent contractors, freelancers, and sole traders in the
          United States and United Kingdom fast, transparent, jargon-free financial calculators and
          practical tax guides—without requiring sign-ups, credit cards, or email walls.
        </p>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">
            How We Verify Every Calculation
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Financial tools are only useful when the math matches current law. Our calculation
            engine models official 2025 &amp; 2026 US IRS federal rules (Rev. Proc. 2025-32, Schedule
            SE, Section 199A QBI, SSA $184,500 wage base) alongside 2025/26 &amp; 2026/27 UK HMRC
            Income Tax (including both England/Wales/NI and devolved Scottish bands), Class 4
            National Insurance, Dividend Tax, Corporation Tax marginal relief, and Student Loan
            thresholds.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Every formula is covered by automated regression tests before release, and each tax
            calculator links directly to its primary government sources. Review our complete
            verification standards in our{" "}
            <Link href="/editorial-policy" className="font-semibold text-emerald-700 hover:underline">
              Editorial &amp; Content Correction Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">
            Privacy-First Browser Architecture
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            All tax calculations, rate conversions, and PDF invoices run 100% locally inside your
            web browser. SoleSum has no user database, no login accounts, and never uploads or
            stores your income figures, expenses, or client invoice details.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-[#0B132B]">How SoleSum Stays Free</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Every calculator and guide on SoleSum is free to use. We do not currently display
            third-party advertisements. In the future, the site may use clearly disclosed affiliate
            partnerships or advertising to cover hosting and tax-year maintenance costs—see our{" "}
            <Link
              href="/affiliate-disclosure"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Affiliate Disclosure
            </Link>
            . Partner relationships never affect calculator outputs or editorial recommendations.
          </p>
        </section>

        <section className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-5">
          <h2 className="text-sm font-bold text-[#0B132B]">Explore Our Core Tools &amp; Policies</h2>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
            <Link
              href="/tools/us-1099-tax-calculator"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-slate-700 hover:border-emerald-400 hover:text-emerald-800"
            >
              US 1099 Tax Calculator
            </Link>
            <Link
              href="/tools/uk-self-assessment-calculator"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-slate-700 hover:border-emerald-400 hover:text-emerald-800"
            >
              UK Self-Employed Tax Calculator
            </Link>
            <Link
              href="/tools/freelance-rate-calculator"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-slate-700 hover:border-emerald-400 hover:text-emerald-800"
            >
              Freelance Rate Calculator
            </Link>
            <Link
              href="/guides"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-slate-700 hover:border-emerald-400 hover:text-emerald-800"
            >
              US &amp; UK Guides
            </Link>
            <Link
              href="/disclaimer"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-slate-700 hover:border-emerald-400 hover:text-emerald-800"
            >
              Tax Disclaimer
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-slate-700 hover:border-emerald-400 hover:text-emerald-800"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}
