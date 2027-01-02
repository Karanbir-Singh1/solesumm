import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested SoleSum page could not be found.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <section className="space-y-6 rounded-2xl border border-stone-200/90 bg-white p-8 shadow-xs sm:p-10">
        <div className="space-y-2">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            404 — Page Not Found
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0B132B]">
            We couldn&apos;t find that page.
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            The link you followed may be outdated or mistyped. Use one of the popular US &amp; UK
            freelancer tools or guides below to get back on track.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Back to Homepage
          </Link>
          <Link
            href="/guides"
            className="inline-flex items-center rounded-xl border border-stone-200 bg-[#FAF9F6] px-5 py-2.5 text-sm font-semibold text-[#0B132B] transition hover:border-emerald-400 hover:text-emerald-800"
          >
            Explore Guides
          </Link>
        </div>

        <div className="border-t border-stone-100 pt-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Popular Calculators
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            <li>
              <Link
                href="/tools/us-1099-tax-calculator"
                className="block rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm font-semibold text-[#0B132B] transition hover:border-emerald-400 hover:bg-emerald-50/50 hover:text-emerald-800"
              >
                US 1099 Tax Calculator
              </Link>
            </li>
            <li>
              <Link
                href="/tools/uk-self-assessment-calculator"
                className="block rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm font-semibold text-[#0B132B] transition hover:border-emerald-400 hover:bg-emerald-50/50 hover:text-emerald-800"
              >
                UK Self-Assessment Calculator
              </Link>
            </li>
            <li>
              <Link
                href="/tools/freelance-rate-calculator"
                className="block rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm font-semibold text-[#0B132B] transition hover:border-emerald-400 hover:bg-emerald-50/50 hover:text-emerald-800"
              >
                Freelance Rate Calculator
              </Link>
            </li>
            <li>
              <Link
                href="/guides"
                className="block rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm font-semibold text-[#0B132B] transition hover:border-emerald-400 hover:bg-emerald-50/50 hover:text-emerald-800"
              >
                All US &amp; UK Tax Guides
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
