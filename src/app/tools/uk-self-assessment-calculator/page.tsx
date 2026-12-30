import type { Metadata } from "next";
import Link from "next/link";
import { ToolLayout } from "@/components/ToolLayout";
import { UkSelfAssessmentCalculator } from "@/components/calculators/UkSelfAssessmentCalculator";
import { UK_INCOME_PROFILES } from "@/lib/seo-pages";

export const metadata: Metadata = {
  title: "UK Self-Employed Tax Calculator (2025/26 & 2026/27) – Sole Trader Income Tax & NI",
  description:
    "Free UK self-employed & sole trader tax calculator for 2025/26 & 2026/27. Calculate HMRC Self-Assessment Income Tax, Class 4 National Insurance, Personal Allowance taper, Student Loans, and Payments on Account.",
  alternates: { canonical: "/tools/uk-self-assessment-calculator" },
};

export default function UkSelfAssessmentCalculatorPage() {
  return (
    <ToolLayout
      title="UK Self-Employed & Sole Trader Tax Calculator"
      subtitle="Estimate your HMRC Income Tax, Class 4 National Insurance, Student Loan repayments, and January/July Payments on Account."
      region="uk"
      badge="United Kingdom (HMRC)"
      adSlotPrefix="uk-sa"
      canonicalPath="/tools/uk-self-assessment-calculator"
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            Understanding UK Sole Trader Tax &amp; National Insurance
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            As a UK sole trader, you pay Income Tax and Class 4 National Insurance on your{" "}
            <strong>taxable profit</strong> (gross turnover minus allowable business expenses), not
            your total revenue.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
            <li>
              <strong>Personal Allowance (£12,570):</strong> Tax-free income threshold. It tapers
              by £1 for every £2 of adjusted net income over £100,000.
            </li>
            <li>
              <strong>Income Tax (England, Wales &amp; NI):</strong> 20% Basic Rate (£12,571–£50,270),
              40% Higher Rate (£50,271–£125,140), and 45% Additional Rate above £125,140.
            </li>
            <li>
              <strong>Class 4 National Insurance:</strong> 6% on profits between £12,570 and
              £50,270, plus 2% on profits above £50,270.
            </li>
          </ul>
          <h3 className="text-base font-bold text-slate-900">
            Watch Out for Payments on Account
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            In your first profitable year where your HMRC bill exceeds £1,000, your January 31
            payment includes 100% of the year just ended <em>plus</em> an extra 50% advance toward
            the following year. Planning for this ahead of time prevents a cash-flow shock.
          </p>
          <h3 className="text-base font-bold text-slate-900">
            Popular UK Sole Trader Profit Breakdowns
          </h3>
          <div className="flex flex-wrap gap-2">
            {UK_INCOME_PROFILES.map((p) => (
              <Link
                key={p.slug}
                href={`/tools/uk-self-assessment-calculator/${p.slug}`}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
              >
                {p.label} Profit Tax
              </Link>
            ))}
          </div>
        </>
      }
      faqs={[
        {
          question: "Do UK sole traders still pay Class 2 National Insurance?",
          answer:
            "Mandatory Class 2 NI has been abolished for sole traders with profits above the small profits threshold, while still preserving State Pension entitlement.",
        },
        {
          question: "When is the UK Self-Assessment deadline?",
          answer:
            "Online Self-Assessment tax returns and payments are due by 31 January following the end of the tax year (which runs 6 April to 5 April).",
        },
        {
          question: "How much tax should I put aside if I'm self-employed in the UK?",
          answer:
            "As a rule of thumb, set aside 20%–25% of net profit if you earn under £50,270, and 30%–35%+ once you cross into the 40% Higher Rate band—plus extra in year one to cover HMRC Payments on Account.",
        },
        {
          question: "Are Scottish Income Tax bands different?",
          answer:
            "Yes—Scotland uses separate Income Tax bands and rates. This calculator models England, Wales, and Northern Ireland rates.",
        },
      ]}
    >
      <UkSelfAssessmentCalculator />
    </ToolLayout>
  );
}
