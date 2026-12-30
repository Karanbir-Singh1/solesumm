import Link from "next/link";
import { Calculator } from "lucide-react";
import { TOOLS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-[#0B132B] text-slate-300 print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Calculator className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg">
                Sole<span className="text-emerald-400">Sum</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Privacy-first tax estimators, freelance rate calculators, and plain-English guides
              for US 1099 contractors and UK sole traders.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Free Calculators
            </h3>
            <ul className="space-y-2 text-sm">
              {TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="text-slate-400 transition hover:text-emerald-400"
                  >
                    {tool.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              US &amp; UK Guides
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/guides/us-1099-quarterly-taxes"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  US 1099 Quarterly Taxes
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/uk-sole-trader-vs-limited-company"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  UK Sole Trader vs. Ltd
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/freelance-tax-deductions-us-uk"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  US &amp; UK Tax Deductions
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/how-to-set-freelance-rates"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  How to Set Freelance Rates
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/uk-making-tax-digital-mtd-guide"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  UK Making Tax Digital (MTD)
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/us-1099-tax-calculator#state-directory"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  US 50-State 1099 Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/uk-self-assessment-calculator#uk-income-directory"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  UK Profit Level Directory
                </Link>
              </li>
              <li>
                <Link href="/guides" className="font-semibold text-emerald-400 hover:underline">
                  View all 10 guides →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Company &amp; Policies
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-slate-400 transition hover:text-emerald-400">
                  About SoleSum
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 transition hover:text-emerald-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/editorial-policy"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  Editorial &amp; Correction Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-use"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliate-disclosure"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-slate-400 transition hover:text-emerald-400"
                >
                  Financial &amp; Tax Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex sm:items-center sm:justify-between">
          <p>© 2026 SoleSum. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            Estimates are for educational planning only and do not constitute formal tax or legal
            advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
