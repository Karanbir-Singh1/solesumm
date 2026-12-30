import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/ToolLayout";
import { UkSelfAssessmentCalculator } from "@/components/calculators/UkSelfAssessmentCalculator";
import { UK_INCOME_PROFILES, getUkIncomeProfile } from "@/lib/seo-pages";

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
  if (!profile) return { title: "UK Self-Assessment Tax Breakdown" };
  return {
    title: `Self-Employed Tax on ${profile.label} (UK 2026/27 Sole Trader Take-Home Pay)`,
    description: `How much tax do you pay on ${profile.label} self-employed profit in the UK? Calculate 2025/26 & 2026/27 Income Tax, Class 4 National Insurance, Payments on Account, and net take-home pay.`,
    alternates: { canonical: `/tools/uk-self-assessment-calculator/${profile.slug}` },
  };
}

export default async function UkIncomeBreakdownPage({
  params,
}: {
  params: Promise<{ income: string }>;
}) {
  const { income } = await params;
  const profile = getUkIncomeProfile(income);
  if (!profile) notFound();

  return (
    <ToolLayout
      title={`Self-Employed Tax on ${profile.label} (UK Sole Trader Breakdown)`}
      subtitle={`${profile.bracketNote}. Adjust expenses, pension contributions, or student loan plan below to customize your HMRC estimate.`}
      region="uk"
      badge={`UK ${profile.label} Profit Breakdown`}
      adSlotPrefix={`uk-sa-${profile.slug}`}
      canonicalPath={`/tools/uk-self-assessment-calculator/${profile.slug}`}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            Tax Planning at {profile.label} Sole Trader Profit
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{profile.planningTip}</p>
          <p className="text-sm leading-relaxed text-slate-600">
            Want to see if incorporating saves you money at {profile.label}? Run your profit
            through our{" "}
            <Link
              href="/tools/uk-sole-trader-vs-ltd"
              className="font-semibold text-emerald-700 underline"
            >
              UK Sole Trader vs. Limited Company Calculator
            </Link>
            .
          </p>

          <h3 className="text-base font-bold text-slate-900">
            Other UK Sole Trader Profit Levels
          </h3>
          <div className="flex flex-wrap gap-2">
            {UK_INCOME_PROFILES.map((p) => (
              <Link
                key={p.slug}
                href={`/tools/uk-self-assessment-calculator/${p.slug}`}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  p.slug === profile.slug
                    ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300"
                }`}
              >
                {p.label} Profit
              </Link>
            ))}
          </div>
        </>
      }
      faqs={[
        {
          question: `How much tax do I pay on ${profile.label} as a UK sole trader?`,
          answer:
            "The calculator above shows your exact Income Tax and Class 4 National Insurance (set Allowable Expenses to £0 if your figure is already net profit).",
        },
        {
          question: `Will I owe HMRC Payments on Account at ${profile.label}?`,
          answer:
            "Yes—because your Self-Assessment bill exceeds £1,000, HMRC normally collects two 50% advance Payments on Account (due 31 January and 31 July).",
        },
      ]}
    >
      <UkSelfAssessmentCalculator initialTurnover={profile.profit} initialExpenses={0} />
    </ToolLayout>
  );
}
