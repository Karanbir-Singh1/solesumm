import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateCard } from "@/components/AffiliateCard";
import { TOOLS } from "@/lib/site";
import { UK_INCOME_PROFILES, US_STATE_TAX_PROFILES } from "@/lib/seo-pages";

const FEATURED_GUIDES = [
  {
    slug: "us-1099-quarterly-taxes",
    region: "US Guide",
    title: "US 1099 Quarterly Taxes: Deadlines, Safe Harbor & How Much to Save",
    excerpt:
      "Avoid IRS underpayment penalties with a simple percentage rule and quarterly calendar.",
  },
  {
    slug: "uk-sole-trader-vs-limited-company",
    region: "UK Guide",
    title: "UK Sole Trader vs. Limited Company: When Does Incorporating Pay Off?",
    excerpt:
      "Compare Class 4 NI, Corporation Tax, dividend allowances, and admin costs side by side.",
  },
  {
    slug: "freelance-tax-deductions-us-uk",
    region: "US & UK",
    title: "The Freelance Tax Deductions Checklist (US Schedule C & UK Allowable Expenses)",
    excerpt:
      "Home office, software, mileage, and equipment write-offs freelancers commonly miss.",
  },
  {
    slug: "how-to-set-freelance-rates",
    region: "US & UK",
    title: "How to Set Your Freelance Hourly & Day Rate Without Undercharging",
    excerpt:
      "Why dividing your old salary by 2,080 hours costs you thousands — and the formula to use instead.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <Globe2 className="h-3.5 w-3.5" />
              Built for US 1099 Contractors &amp; UK Sole Traders
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Know your real rates, taxes, and take-home pay in seconds.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Free interactive calculators and plain-English guides designed to help self-employed
              professionals in the United States and United Kingdom price confidently and keep
              more of what they earn.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/tools/freelance-rate-calculator"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Calculate Your Rate
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tools/us-1099-tax-calculator"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                US 1099 Tax Estimator
              </Link>
              <Link
                href="/tools/uk-self-assessment-calculator"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                UK Self-Assessment
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-4 border-t border-slate-100 pt-8 sm:grid-cols-3">
            {[
              {
                icon: Calculator,
                title: "100% Free & Instant",
                text: "No account walls or email gates—live results as you type.",
              },
              {
                icon: Globe2,
                title: "US ($) & UK (£) Native",
                text: "Tailored for IRS 1099 rules and HMRC Self-Assessment thresholds.",
              },
              {
                icon: ShieldCheck,
                title: "Private by Default",
                text: "All calculations run locally in your browser. Your numbers stay yours.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-emerald-700">
                  <item.icon className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">{item.title}</h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
        <AdSlot slotId="home-top" format="horizontal" />

        {/* Tools Grid */}
        <section>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Free Freelancer &amp; Contractor Calculators
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Pick a tool below to estimate taxes, compare full-time offers, or generate an
                invoice.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {tool.badge}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {tool.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {tool.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  Open tool
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <AffiliateCard region="both" />

        {/* Popular US State & UK Profit Shortcuts */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              US 1099 Tax Calculators by State
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Pre-filled with each state&apos;s estimated income tax rate and local 1099 rules.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {US_STATE_TAX_PROFILES.map((s) => (
                <Link
                  key={s.slug}
                  href={`/tools/us-1099-tax-calculator/${s.slug}`}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                >
                  {s.name} 1099 Tax
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              UK Sole Trader Tax by Profit Level
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Instant HMRC Income Tax, Class 4 NI &amp; Payments on Account breakdowns.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {UK_INCOME_PROFILES.map((p) => (
                <Link
                  key={p.slug}
                  href={`/tools/uk-self-assessment-calculator/${p.slug}`}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                >
                  {p.label} UK Tax
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Guides Section */}
        <section>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Plain-English US &amp; UK Money Guides
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Actionable tax and pricing playbooks written without accountant jargon.
              </p>
            </div>
            <Link
              href="/guides"
              className="hidden items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 sm:inline-flex"
            >
              All guides <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {FEATURED_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-300 hover:shadow-md"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{guide.region}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Trust strip */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900">
            Why self-employed professionals use SoleSum
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              "Transparent formulas with worked examples below every calculator",
              "Separate US IRS and UK HMRC assumptions so you never mix up tax rules",
              "Fast, print-ready outputs designed for real client quotes and tax prep",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-sm text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
