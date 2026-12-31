import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/ToolLayout";
import { Us1099TaxCalculator } from "@/components/calculators/Us1099TaxCalculator";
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
  if (!profile) return { title: "US 1099 Tax Calculator" };
  return {
    title: `${profile.name} 1099 Tax Calculator (${profile.abbr} 2026)`,
    description: `Free ${profile.name} (${profile.abbr}) 2025 & 2026 1099 tax calculator. Estimate 15.3% SE tax, federal tax, ${profile.hasIncomeTax ? `${profile.abbr} state tax` : "0% state tax"}, QBI & quarterly payments.`,
    alternates: { canonical: `/tools/us-1099-tax-calculator/${profile.slug}` },
  };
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
          url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026",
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
          answer:
            "Federal IRS Form 1040-ES quarterly deadlines are April 15, June 15, September 15, and January 15 (shifted to the next business day on weekends/holidays). States with income tax generally follow the same quarterly schedule.",
        },
        {
          question: "How does the IRS quarterly safe harbor rule prevent penalties?",
          answer:
            "You generally avoid federal underpayment penalties if you pay at least 90% of your current-year tax liability or 100% of your prior-year tax (110% if your prior-year AGI exceeded $150,000) through quarterly installments.",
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
