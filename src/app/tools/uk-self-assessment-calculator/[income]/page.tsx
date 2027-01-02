import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/ToolLayout";
import { UkSelfAssessmentCalculator } from "@/components/calculators/UkSelfAssessmentCalculator";
import { buildPageMetadata } from "@/lib/metadata";
import { UK_INCOME_PROFILES, getUkIncomeProfile } from "@/lib/seo-pages";
import { formatCurrency } from "@/lib/site";
import { calculateUkSelfAssessment, calculateUkSoleTraderVsLtd } from "@/lib/tax-engine";

function getNearbyIncomeProfiles(currentSlug: string) {
  const idx = UK_INCOME_PROFILES.findIndex((p) => p.slug === currentSlug);
  const start = Math.max(0, Math.min(idx - 3, UK_INCOME_PROFILES.length - 7));
  return UK_INCOME_PROFILES.slice(start, start + 7).filter((p) => p.slug !== currentSlug);
}

export function generateStaticParams() {
  return UK_INCOME_PROFILES.map((p) => ({ income: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ income: string }>;
}): Promise<Metadata> {
  const { income } = await params;
  const profile = getUkIncomeProfile(income);
  if (!profile) {
    return {
      title: "UK Self-Assessment Tax Breakdown",
      robots: { index: false, follow: true },
    };
  }
  return buildPageMetadata({
    title: `Self-Employed Tax on ${profile.label} (UK 2026/27)`,
    description: `Calculate 2026/27 UK self-employed tax on ${profile.label} profit: Income Tax (rUK & Scotland), Class 4 NI, Payments on Account & net take-home pay.`,
    path: `/tools/uk-self-assessment-calculator/${profile.slug}`,
  });
}

export default async function UkIncomeBreakdownPage({
  params,
}: {
  params: Promise<{ income: string }>;
}) {
  const { income } = await params;
  const profile = getUkIncomeProfile(income);
  if (!profile) notFound();

  const rUk = calculateUkSelfAssessment({
    grossTurnover: profile.profit,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "none",
    taxYear: "2026/27",
    taxRegion: "rUK",
  });

  const scotland = calculateUkSelfAssessment({
    grossTurnover: profile.profit,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "none",
    taxYear: "2026/27",
    taxRegion: "scotland",
  });

  const ltdCompare = calculateUkSoleTraderVsLtd({
    annualProfit: profile.profit,
    directorSalary: 12570,
    extraLtdAccountancy: 1200,
    taxYear: "2026/27",
  });

  const nearbyProfiles = getNearbyIncomeProfiles(profile.slug);

  return (
    <ToolLayout
      title={`Self-Employed Tax on ${profile.label} (UK Sole Trader Breakdown)`}
      subtitle={`${profile.bracketNote}. Compare England/Wales/NI vs. Scotland rates and adjust expenses, pension contributions, or student loan plan below.`}
      region="uk"
      badge={`UK ${profile.label} Profit Breakdown`}
      adSlotPrefix={`uk-sa-${profile.slug}`}
      canonicalPath={`/tools/uk-self-assessment-calculator/${profile.slug}`}
      parentBreadcrumb={{
        name: "UK Self-Employed Tax Calculator",
        href: "/tools/uk-self-assessment-calculator",
      }}
      relatedLinks={[
        {
          href: "/tools/uk-sole-trader-vs-ltd",
          label: "Sole Trader vs. Limited Company",
          description: `Compare take-home pay at ${profile.label} profit under both structures.`,
        },
        {
          href: "/tools/uk-dividend-tax-calculator",
          label: "UK Dividend Tax Calculator",
          description: "Model 2026/27 director salary and dividend splits.",
        },
        {
          href: "/guides/uk-making-tax-digital-mtd-guide",
          label: "Making Tax Digital (MTD) Guide",
          description: "Check whether the £50k (2026) or £30k (2027) rule applies to you.",
        },
        {
          href: "/guides/uk-vat-registration-threshold-guide",
          label: "UK VAT Threshold Guide (£90,000)",
          description: "How the rolling 12-month HMRC VAT registration test works.",
        },
      ]}
      sources={[
        {
          label: "GOV.UK Income Tax Rates & Personal Allowances (2025/26 & 2026/27)",
          url: "https://www.gov.uk/income-tax-rates",
        },
        {
          label: "GOV.UK Self-Employed National Insurance (Class 4 Rates)",
          url: "https://www.gov.uk/self-employed-national-insurance-rates",
        },
        {
          label: "GOV.UK Payments on Account Rules & Exceptions",
          url: "https://www.gov.uk/understand-self-assessment-bill/payments-on-account",
        },
        {
          label: "gov.scot Scottish Income Tax Rates & Bands",
          url: "https://www.gov.scot/policies/taxes/income-tax/",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            2026/27 HMRC Tax Breakdown on {profile.label} Net Profit
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{profile.planningTip}</p>

          <div className="overflow-x-auto rounded-xl border border-stone-200">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-stone-50 font-semibold text-slate-900">
                <tr>
                  <th className="px-4 py-2.5">Component (2026/27)</th>
                  <th className="px-4 py-2.5">England, Wales &amp; NI</th>
                  <th className="px-4 py-2.5">Scotland</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                <tr>
                  <td className="px-4 py-2.5 font-medium">Personal Allowance</td>
                  <td className="px-4 py-2.5">{formatCurrency(rUk.personalAllowance, "GBP")}</td>
                  <td className="px-4 py-2.5">
                    {formatCurrency(scotland.personalAllowance, "GBP")}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium">Income Tax</td>
                  <td className="px-4 py-2.5">{formatCurrency(rUk.incomeTax, "GBP")}</td>
                  <td className="px-4 py-2.5">{formatCurrency(scotland.incomeTax, "GBP")}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium">Class 4 National Insurance</td>
                  <td className="px-4 py-2.5">{formatCurrency(rUk.class4Ni, "GBP")}</td>
                  <td className="px-4 py-2.5">{formatCurrency(scotland.class4Ni, "GBP")}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">Total Tax &amp; NI</td>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">
                    {formatCurrency(rUk.totalBill, "GBP")} ({rUk.effectiveTaxRate.toFixed(1)}%)
                  </td>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">
                    {formatCurrency(scotland.totalBill, "GBP")} (
                    {scotland.effectiveTaxRate.toFixed(1)}%)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium">Payments on Account (Jan &amp; Jul)</td>
                  <td className="px-4 py-2.5">
                    {formatCurrency(rUk.paymentOnAccountEach, "GBP")} × 2
                  </td>
                  <td className="px-4 py-2.5">
                    {formatCurrency(scotland.paymentOnAccountEach, "GBP")} × 2
                  </td>
                </tr>
                <tr className="bg-emerald-50/60">
                  <td className="px-4 py-2.5 font-bold text-emerald-900">Annual Take-Home Pay</td>
                  <td className="px-4 py-2.5 font-bold text-emerald-900">
                    {formatCurrency(rUk.takeHomePay, "GBP")} (
                    {formatCurrency(rUk.takeHomePay / 12, "GBP")}/mo)
                  </td>
                  <td className="px-4 py-2.5 font-bold text-emerald-900">
                    {formatCurrency(scotland.takeHomePay, "GBP")} (
                    {formatCurrency(scotland.takeHomePay / 12, "GBP")}/mo)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            <strong>Sole Trader vs. Limited Company at {profile.label}:</strong> In 2026/27,
            extracting all profits through a Limited Company (£12,570 salary + dividends, £1,200
            extra accountancy) leaves an estimated{" "}
            <strong>{formatCurrency(ltdCompare.ltdTakeHome, "GBP")}</strong> take-home versus{" "}
            <strong>{formatCurrency(ltdCompare.soleTraderTakeHome, "GBP")}</strong> as a Sole
            Trader (England/Wales/NI). Run custom assumptions in our{" "}
            <Link
              href="/tools/uk-sole-trader-vs-ltd"
              className="font-semibold text-emerald-700 underline"
            >
              UK Sole Trader vs. Limited Company Calculator
            </Link>
            .
          </p>

          <h3 className="text-base font-bold text-slate-900">
            Compare Nearby UK Sole Trader Profit Levels
          </h3>
          <div className="flex flex-wrap gap-2">
            {nearbyProfiles.map((p) => (
              <Link
                key={p.slug}
                href={`/tools/uk-self-assessment-calculator/${p.slug}`}
                className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-800"
              >
                {p.label} Profit
              </Link>
            ))}
            <Link
              href="/tools/uk-self-assessment-calculator#uk-income-directory"
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              View all 18 UK profit levels →
            </Link>
          </div>
        </>
      }
      faqs={[
        {
          question: `How much tax do I pay on ${profile.label} as a UK sole trader in 2026/27?`,
          answer: `In England, Wales & Northern Ireland, ${profile.label} net profit incurs ${formatCurrency(rUk.incomeTax, "GBP")} Income Tax and ${formatCurrency(rUk.class4Ni, "GBP")} Class 4 NI (${formatCurrency(rUk.totalBill, "GBP")} total, leaving ${formatCurrency(rUk.takeHomePay, "GBP")} take-home). In Scotland, total tax & NI is ${formatCurrency(scotland.totalBill, "GBP")}.`,
        },
        {
          question: `Will I owe HMRC Payments on Account at ${profile.label}?`,
          answer: `Yes—unless more than 80% of your total tax was already collected at source (e.g., via PAYE). Because your Income Tax + Class 4 NI bill (${formatCurrency(rUk.totalBill, "GBP")}) is £1,000 or more, HMRC collects two 50% advance payments of ${formatCurrency(rUk.paymentOnAccountEach, "GBP")} due 31 January and 31 July.`,
        },
        {
          question: `How much should I save each month for tax at ${profile.label}?`,
          answer: `Setting aside ${formatCurrency(rUk.monthlySetAside, "GBP")} per month (${rUk.effectiveTaxRate.toFixed(1)}% of net profit) covers your annual bill in England/Wales/NI—or ${formatCurrency(scotland.monthlySetAside, "GBP")}/month in Scotland. Budget extra in year one for your first 50% Payment on Account.`,
        },
      ]}
    >
      <UkSelfAssessmentCalculator
        initialTurnover={profile.profit}
        initialExpenses={0}
        initialPension={0}
      />
    </ToolLayout>
  );
}
