import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/ToolLayout";
import { Us1099TaxCalculator } from "@/components/calculators/Us1099TaxCalculator";
import { buildPageMetadata } from "@/lib/metadata";
import { US_STATE_TAX_PROFILES, getUsStateProfile } from "@/lib/seo-pages";
import { formatCurrency } from "@/lib/site";
import { calculateUs1099Tax, type UsStateCode } from "@/lib/tax-engine";

/** States with a dedicated bracket model in the tax engine; all others use the flat-rate model. */
const MODELED_STATE_CODES: readonly UsStateCode[] = ["CA", "TX", "NY", "FL", "IL", "WA"];

function toEngineStateCode(abbr: string): UsStateCode {
  return (MODELED_STATE_CODES as readonly string[]).includes(abbr)
    ? (abbr as UsStateCode)
    : "custom";
}

function getRelatedStates(currentSlug: string) {
  const idx = US_STATE_TAX_PROFILES.findIndex((s) => s.slug === currentSlug);
  const picks = new Set<string>();
  const coreSlugs = ["california", "texas", "new-york", "florida"];
  for (const slug of coreSlugs) {
    if (slug !== currentSlug) picks.add(slug);
  }
  for (let offset = -2; offset <= 2; offset += 1) {
    const neighbor = US_STATE_TAX_PROFILES[(idx + offset + US_STATE_TAX_PROFILES.length) % US_STATE_TAX_PROFILES.length];
    if (neighbor && neighbor.slug !== currentSlug) picks.add(neighbor.slug);
  }
  return US_STATE_TAX_PROFILES.filter((s) => picks.has(s.slug)).slice(0, 8);
}

export function generateStaticParams() {
  return US_STATE_TAX_PROFILES.map((s) => ({ state: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const profile = getUsStateProfile(state);
  if (!profile) {
    return {
      title: "US 1099 Tax Calculator",
      robots: { index: false, follow: true },
    };
  }
  return buildPageMetadata({
    title: `${profile.name} 1099 Tax Calculator (${profile.abbr} 2026)`,
    description: `Free ${profile.name} (${profile.abbr}) 2025 & 2026 1099 tax calculator. Estimate 15.3% SE tax, federal tax, ${profile.hasIncomeTax ? `${profile.abbr} state tax` : "0% state tax"}, QBI & quarterly payments.`,
    path: `/tools/us-1099-tax-calculator/${profile.slug}`,
  });
}

export default async function UsState1099TaxPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const profile = getUsStateProfile(state);
  if (!profile) notFound();

  const engineCode = toEngineStateCode(profile.abbr);
  const sampleIncomes = [50000, 100000, 150000];
  const samples = sampleIncomes.map((net) => ({
    net,
    res: calculateUs1099Tax({
      grossIncome: net,
      expenses: 0,
      filingStatus: "single",
      taxYear: "2026",
      stateCode: engineCode,
      customStateRate: profile.estStateRate,
      includeQbi: true,
    }),
  }));

  const relatedStates = getRelatedStates(profile.slug);
  const zeroTaxBaseline100k = calculateUs1099Tax({
    grossIncome: 100000,
    expenses: 0,
    filingStatus: "single",
    taxYear: "2026",
    stateCode: "TX",
    includeQbi: true,
  });
  const state100k = samples[1].res;
  const stateDiff100k = state100k.totalTax - zeroTaxBaseline100k.totalTax;

  return (
    <ToolLayout
      title={`${profile.name} 1099 Tax Calculator (${profile.abbr})`}
      subtitle={`Pre-configured for ${profile.name} freelancers and independent contractors. ${profile.headlineNote}.`}
      region="us"
      badge={`${profile.name} (${profile.abbr}) 1099 Tax`}
      adSlotPrefix={`us-1099-${profile.slug}`}
      canonicalPath={`/tools/us-1099-tax-calculator/${profile.slug}`}
      parentBreadcrumb={{
        name: "US 1099 Tax Calculator",
        href: "/tools/us-1099-tax-calculator",
      }}
      relatedLinks={[
        {
          href: "/guides/us-1099-quarterly-taxes",
          label: "US 1099 Quarterly Taxes Guide",
          description: "Form 1040-ES deadlines, safe harbor rules & monthly savings targets.",
        },
        {
          href: "/guides/w9-vs-1099-nec-explained",
          label: "W-9 vs. 1099-NEC Explained",
          description: "Reporting rules, 1099-K overlaps & getting an EIN for clients.",
        },
        {
          href: "/guides/freelance-tax-deductions-us-uk",
          label: "Schedule C Deductions Checklist",
          description: "Legitimate business write-offs to lower your 1099 taxable profit.",
        },
        {
          href: "/tools/employee-vs-freelancer",
          label: "1099 vs. W-2 Take-Home Calculator",
          description: "Compare a full-time W-2 package against your contract rate.",
        },
      ]}
      sources={[
        {
          label: "IRS Self-Employed Individuals Tax Center (Schedule SE & Form 1040-ES)",
          url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center",
        },
        {
          label: "IRS Rev. Proc. 2025-32 (2026 Federal Tax Brackets & Standard Deduction)",
          url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill",
        },
        {
          label: "Social Security Administration 2026 Contribution & Benefit Base ($184,500)",
          url: "https://www.ssa.gov/oact/cola/cbb.html",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            How 1099 Self-Employment Taxes Work in {profile.name}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{profile.stateRulesSummary}</p>
          <p className="text-sm leading-relaxed text-slate-600">{profile.localNote}</p>

          <div className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-4">
            <h3 className="text-sm font-bold text-[#0B132B]">
              {profile.name} 1099 Tax Snapshot vs. 0%-Income-Tax States (2026)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {profile.hasIncomeTax ? (
                <>
                  <strong>{profile.name} ({profile.abbr})</strong> charges state income tax on
                  self-employment profit ({profile.headlineNote}). On{" "}
                  <strong>$100,000</strong> of 2026 net profit (Single, QBI enabled), you pay an
                  estimated <strong>{formatCurrency(state100k.stateIncomeTax, "USD")}</strong> in{" "}
                  {profile.abbr} state tax—putting your combined bill at{" "}
                  <strong>{formatCurrency(state100k.totalTax, "USD")}</strong> (
                  <strong>+{formatCurrency(stateDiff100k, "USD")}/yr</strong> or{" "}
                  <strong>{formatCurrency(state100k.monthlySetAside, "USD")}/mo</strong> reserved)
                  versus <strong>{formatCurrency(zeroTaxBaseline100k.totalTax, "USD")}</strong> in
                  a 0%-income-tax state like Texas, Florida, or Nevada.
                </>
              ) : (
                <>
                  <strong>{profile.name} ({profile.abbr})</strong> levies{" "}
                  <strong>0% state personal income tax</strong> ({profile.headlineNote}). On{" "}
                  <strong>$100,000</strong> of 2026 net profit (Single, QBI enabled), your
                  estimated federal-only bill is{" "}
                  <strong>{formatCurrency(state100k.totalTax, "USD")}</strong> (
                  <strong>{formatCurrency(state100k.monthlySetAside, "USD")}/mo</strong> reserved),
                  leaving <strong>{formatCurrency(state100k.takeHomePay, "USD")}</strong> in
                  take-home pay before any applicable local or gross-receipts filings.
                </>
              )}
            </p>
          </div>

          <h3 className="text-base font-bold text-slate-900">
            2026 {profile.name} Worked Examples (Single Filer, Net Schedule C Profit)
          </h3>
          <p className="text-xs text-slate-500">
            Assumes 2026 IRS Single standard deduction ($16,100), 15.3% SE tax on 92.35% of net
            profit, 50% SE tax deduction, and 20% Section 199A QBI deduction.
          </p>
          <div className="overflow-x-auto rounded-xl border border-stone-200">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-stone-50 font-semibold text-slate-900">
                <tr>
                  <th className="px-3.5 py-2.5">Net Profit</th>
                  <th className="px-3.5 py-2.5">SE Tax</th>
                  <th className="px-3.5 py-2.5">Federal Tax</th>
                  <th className="px-3.5 py-2.5">{profile.abbr} State Tax</th>
                  <th className="px-3.5 py-2.5">Quarterly</th>
                  <th className="px-3.5 py-2.5">Take-Home</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {samples.map(({ net, res }) => (
                  <tr key={net}>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-900">
                      {formatCurrency(net, "USD")}
                    </td>
                    <td className="px-3.5 py-2.5">{formatCurrency(res.selfEmploymentTax, "USD")}</td>
                    <td className="px-3.5 py-2.5">{formatCurrency(res.federalIncomeTax, "USD")}</td>
                    <td className="px-3.5 py-2.5">{formatCurrency(res.stateIncomeTax, "USD")}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-emerald-700">
                      {formatCurrency(res.quarterlyPayment, "USD")}/qtr
                    </td>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-900">
                      {formatCurrency(res.takeHomePay, "USD")} ({res.effectiveTaxRate.toFixed(1)}%
                      tax)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-base font-bold text-slate-900">
            Compare Nearby &amp; Popular US States
          </h3>
          <div className="flex flex-wrap gap-2">
            {relatedStates.map((s) => (
              <Link
                key={s.slug}
                href={`/tools/us-1099-tax-calculator/${s.slug}`}
                className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-800"
              >
                {s.name} ({s.estStateRate}%)
              </Link>
            ))}
            <Link
              href="/tools/us-1099-tax-calculator#state-directory"
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              Browse all 50 US states + DC →
            </Link>
          </div>
        </>
      }
      faqs={[
        {
          question: `Does ${profile.name} charge state income tax on 1099 income?`,
          answer: profile.hasIncomeTax
            ? `Yes. ${profile.name} taxes 1099 self-employment net profit in addition to federal income tax and the 15.3% federal self-employment tax.`
            : `No. ${profile.name} has 0% state personal income tax, though you still pay federal 15.3% self-employment tax and federal income tax.`,
        },
        {
          question: `How much should a 1099 freelancer set aside for taxes in ${profile.name}?`,
          answer: `At $100,000 net Schedule C profit (Single, 2026), estimated total taxes in ${profile.name} are roughly ${formatCurrency(samples[1].res.totalTax, "USD")} (${samples[1].res.effectiveTaxRate.toFixed(1)}% effective rate), or ${formatCurrency(samples[1].res.monthlySetAside, "USD")} per month.`,
        },
        {
          question: `When are quarterly estimated taxes due in ${profile.name}?`,
          answer: profile.hasIncomeTax
            ? `Federal IRS Form 1040-ES deadlines are April 15, June 15, September 15, and January 15 (shifted to the next business day on weekends/holidays). Because ${profile.name} levies state income tax, plan separate state estimated payments alongside your federal installments.`
            : `In ${profile.name} (0% state personal income tax), individual quarterly estimated payments go solely to the IRS via Form 1040-ES on April 15, June 15, September 15, and January 15 (shifted on weekends/holidays).`,
        },
        {
          question: `How does ${profile.name}'s 1099 tax burden compare to a 0%-income-tax state?`,
          answer: profile.hasIncomeTax
            ? `At $100,000 net profit in 2026 (Single filer), ${profile.name} adds roughly ${formatCurrency(stateDiff100k, "USD")} in estimated state income tax per year compared to a 0%-income-tax state (total ${formatCurrency(state100k.totalTax, "USD")} vs. ${formatCurrency(zeroTaxBaseline100k.totalTax, "USD")}).`
            : `${profile.name} matches the lowest personal income tax baseline in the US at 0%, so 1099 contractors pay the same ${formatCurrency(state100k.totalTax, "USD")} federal bill at $100,000 net profit (Single, 2026) as freelancers in other no-income-tax states.`,
        },
      ]}
    >
      <Us1099TaxCalculator
        initialStateCode={engineCode}
        initialStateTaxRate={profile.estStateRate}
        stateLabel={profile.name}
      />
    </ToolLayout>
  );
}
