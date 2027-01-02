import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateCard } from "@/components/AffiliateCard";
import { HomeInteractiveHero } from "@/components/HomeInteractiveHero";
import { ToolDirectoryGrid } from "@/components/ToolDirectoryGrid";
import { TOOLS } from "@/lib/site";
import { UK_INCOME_PROFILES, US_STATE_TAX_PROFILES } from "@/lib/seo-pages";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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
      {/* Light, Airy Hero with Quick Start Shortcuts & Live Calculator Preview */}
      <section className="border-b border-stone-200/80 bg-gradient-to-b from-white via-[#FAF9F6] to-[#FAF9F6] text-[#0B132B]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                Verified 2025/2026 US IRS &amp; UK HMRC Tax Engine
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B132B] sm:text-4xl lg:text-[2.75rem] sm:leading-[1.12]">
                Know your real rates, taxes, and take-home pay in seconds.
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                Free online financial calculators and plain-English playbooks built
                specifically for US 1099 contractors and UK sole traders.
              </p>

              {/* Quick Start Shortcuts for First-Time Visitors */}
              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Quick Start — Popular Calculators
                </p>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {[
                    {
                      href: "/tools/us-1099-tax-calculator",
                      title: "US 1099 Tax ($)",
                      desc: "SE tax, state tax & quarterly",
                    },
                    {
                      href: "/tools/uk-self-assessment-calculator",
                      title: "UK Self-Assessment (£)",
                      desc: "Income Tax, Class 4 NI & POA",
                    },
                    {
                      href: "/tools/freelance-rate-calculator",
                      title: "Freelance Rate Calculator",
                      desc: "Hourly & day rate in USD/GBP",
                    },
                    {
                      href: "/tools/invoice-generator",
                      title: "Free Invoice Generator",
                      desc: "Client-ready PDF invoices",
                    },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-stone-200/90 bg-white px-3.5 py-2.5 shadow-xs transition hover:border-emerald-400 hover:bg-emerald-50/40"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0B132B] group-hover:text-emerald-700">
                          {item.title}
                        </p>
                        <p className="truncate text-xs text-slate-500">{item.desc}</p>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-600"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="#calculators"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
                >
                  Browse all 9 calculators
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/guides"
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
                >
                  Explore US &amp; UK Guides
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HomeInteractiveHero />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-stone-200/80 pt-5 text-xs text-slate-600">
            {[
              {
                icon: Calculator,
                title: "100% Free & Instant",
                text: "No sign-up walls or email gates.",
              },
              {
                icon: Globe2,
                title: "US ($) & UK (£) Native",
                text: "All 50 US states + DC & Scotland bands.",
              },
              {
                icon: ShieldCheck,
                title: "Private by Default",
                text: "Runs locally in your browser.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <item.icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>
                  <strong className="font-semibold text-[#0B132B]">{item.title}</strong>{" "}
                  <span className="text-slate-500">— {item.text}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6">
        <AdSlot slotId="home-top" format="horizontal" />

        {/* Searchable & Filterable Calculator Directory */}
        <section id="calculators" className="scroll-mt-20">
          <div className="mb-5">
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
