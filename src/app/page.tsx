import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateCard } from "@/components/AffiliateCard";
import { HomeInteractiveHero } from "@/components/HomeInteractiveHero";
import { ToolDirectoryGrid } from "@/components/ToolDirectoryGrid";
import { TOOLS } from "@/lib/site";
import { UK_INCOME_PROFILES, US_STATE_TAX_PROFILES } from "@/lib/seo-pages";

const FEATURED_US_SLUGS = [
  "california",
  "texas",
  "new-york",
  "florida",
  "illinois",
  "washington",
  "new-jersey",
  "pennsylvania",
];

const FEATURED_UK_SLUGS = [
  "25000",
  "30000",
  "40000",
  "50000",
  "60000",
  "75000",
  "100000",
  "125000",
];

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
    slug: "uk-making-tax-digital-mtd-guide",
    region: "UK Guide",
    title: "UK Making Tax Digital (MTD) for Income Tax: What Sole Traders Must Prepare",
    excerpt:
      "How the April 2026 (£50k) and April 2027 (£30k) MTD quarterly update rules affect sole traders.",
  },
];

export default function HomePage() {
  const featuredStates = US_STATE_TAX_PROFILES.filter((s) => FEATURED_US_SLUGS.includes(s.slug));
  const featuredUkIncomes = UK_INCOME_PROFILES.filter((p) => FEATURED_UK_SLUGS.includes(p.slug));

  return (
    <div>
      {/* Midnight Navy Fintech Hero with Live Calculator Preview */}
      <section className="border-b border-slate-800 bg-[#0B132B] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                Verified 2025/2026 US IRS &amp; UK HMRC Tax Engine
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
                Know your real rates, taxes, and take-home pay in seconds.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Free, privacy-first financial calculators and plain-English playbooks built
                specifically for US 1099 contractors and UK sole traders.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/tools/freelance-rate-calculator"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-[#0B132B] shadow-sm transition hover:bg-emerald-400"
                >
                  Calculate Your Rate
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/tools/us-1099-tax-calculator"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  US 1099 Tax ($)
                </Link>
                <Link
                  href="/tools/uk-self-assessment-calculator"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  UK Self-Employed (£)
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HomeInteractiveHero />
            </div>
          </div>

          <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            {[
              {
                icon: Calculator,
                title: "100% Free & Instant",
                text: "No sign-up walls or email gates—live results as you type.",
              },
              {
                icon: Globe2,
                title: "US ($) & UK (£) Native",
                text: "All 50 US states + DC, England/Wales/NI, and Scottish Income Tax bands.",
              },
              {
                icon: ShieldCheck,
                title: "Private by Default",
                text: "Calculations run 100% locally in your browser. Zero financial data stored.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-400">
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-white">{item.title}</h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
        <AdSlot slotId="home-top" format="horizontal" />

        {/* Searchable & Filterable Calculator Directory */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B132B]">
              Free Freelancer &amp; Contractor Calculators
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Filter by US, UK, or Global tools—or search for any tax, rate, or billing calculator.
            </p>
          </div>
          <ToolDirectoryGrid tools={TOOLS} />
        </section>

        {/* Dedicated US State & UK Profit Level Directories */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                  US Directory · 51 Jurisdictions
                </span>
              </div>
              <h2 className="mt-2.5 text-lg font-bold text-[#0B132B]">
                US 1099 Tax Calculators by State
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Pre-configured for all 50 US states + Washington DC with 2026 worked examples,
                state income tax rules, and IRS quarterly schedules.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {featuredStates.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/tools/us-1099-tax-calculator/${s.slug}`}
                    className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-800"
                  >
                    {s.name} ({s.hasIncomeTax ? `${s.estStateRate}%` : "0%"})
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/tools/us-1099-tax-calculator#state-directory"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
            >
              Browse all 50 US states + DC directory
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                  UK Directory · 18 Profit Levels
                </span>
              </div>
              <h2 className="mt-2.5 text-lg font-bold text-[#0B132B]">
                UK Sole Trader Tax by Profit Level
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Instant 2026/27 HMRC Income Tax (England/Wales/NI &amp; Scotland), Class 4 NI,
                Payments on Account, and Sole Trader vs. Ltd comparisons.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {featuredUkIncomes.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/tools/uk-self-assessment-calculator/${p.slug}`}
                    className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-800"
                  >
                    {p.label} UK Tax
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/tools/uk-self-assessment-calculator#uk-income-directory"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
            >
              Browse all 18 UK profit levels directory
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <AffiliateCard region="both" />

        {/* Guides Section */}
        <section>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0B132B]">
                Plain-English US &amp; UK Money Guides
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Actionable tax, MTD, and pricing playbooks written without accountant jargon.
              </p>
            </div>
            <Link
              href="/guides"
              className="hidden items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800 sm:inline-flex"
            >
              All 10 guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {FEATURED_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs transition hover:border-emerald-400 hover:shadow-md"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{guide.region}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#0B132B] group-hover:text-emerald-700">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Editorial & Transparency Trust Strip */}
        <section className="rounded-2xl border border-stone-200/90 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#0B132B]">
              Why self-employed professionals trust SoleSum
            </h2>
            <Link
              href="/editorial-policy"
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              Read our Editorial &amp; Accuracy Policy →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              "Transparent formulas verified against IRS Rev. Proc. 2025-32, SSA, GOV.UK, and gov.scot",
              "Separate US IRS and UK HMRC (including Scotland) models so tax rules never mix",
              "100% client-side calculations—your income and invoice details never leave your browser",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-sm text-slate-600">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
