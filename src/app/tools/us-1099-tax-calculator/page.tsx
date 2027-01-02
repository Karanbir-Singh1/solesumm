import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { StateDirectory } from "@/components/StateDirectory";
import { Us1099TaxCalculator } from "@/components/calculators/Us1099TaxCalculator";
import { buildPageMetadata } from "@/lib/metadata";
import { US_STATE_TAX_PROFILES } from "@/lib/seo-pages";

export const metadata: Metadata = buildPageMetadata({
  title: "1099 Tax Calculator (2026) — Federal, State & SE",
  description:
    "Free 2026 IRS 1099 tax & withholding calculator with deductions. Estimate 15.3% SE tax, federal & state income tax, QBI, and quarterly taxes owed instantly.",
  path: "/tools/us-1099-tax-calculator",
});

export default function Us1099TaxCalculatorPage() {
  return (
    <ToolLayout
      title="US 1099 & Self-Employed Quarterly Tax Calculator"
      subtitle="Estimate your IRS self-employment tax, federal income tax, state tax, and quarterly Form 1040-ES payments in seconds."
      region="us"
      badge="United States (IRS 1099)"
      adSlotPrefix="us-1099"
      canonicalPath="/tools/us-1099-tax-calculator"
      relatedLinks={[
        {
          href: "/guides/us-1099-quarterly-taxes",
          label: "US 1099 Quarterly Taxes Guide",
          description: "Deadlines, safe harbor rules & how much to transfer per invoice.",
        },
        {
          href: "/guides/us-llc-vs-sole-proprietorship",
          label: "LLC vs. Sole Proprietorship Guide",
          description: "Understand Schedule C taxes, liability & when S-Corp makes sense.",
        },
        {
          href: "/guides/w9-vs-1099-nec-explained",
          label: "W-9 vs. 1099-NEC Explained",
          description: "Avoid double-counting 1099-K income and protect your SSN.",
        },
        {
          href: "/tools/employee-vs-freelancer",
          label: "1099 vs. W-2 Take-Home Calculator",
          description: "Compare a W-2 salary and benefits against a 1099 contract rate.",
        },
      ]}
      sources={[
        {
          label: "IRS Self-Employed Individuals Tax Center (Schedule SE & Form 1040-ES)",
          url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center",
        },
        {
          label: "IRS Rev. Proc. 2025-32 (2026 Tax Brackets & Standard Deduction)",
          url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill",
        },
        {
          label: "SSA 2026 Social Security Wage Base ($184,500)",
          url: "https://www.ssa.gov/oact/cola/cbb.html",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            How US 1099 Self-Employment Taxes Are Calculated
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            When you work as an independent contractor (1099-NEC), sole proprietor, or
            single-member LLC, no employer withholds taxes from your paychecks. Instead, you pay
            both <strong>Self-Employment (SE) tax</strong> and regular{" "}
            <strong>Federal &amp; State Income Tax</strong>.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
            <li>
              <strong>15.3% Self-Employment Tax:</strong> Applies to 92.35% of your net Schedule C
              profit (12.4% Social Security up to the annual wage base + 2.9% Medicare).
            </li>
            <li>
              <strong>Half of SE Tax Deduction:</strong> You deduct 50% of your SE tax when
              calculating Adjusted Gross Income (AGI).
            </li>
            <li>
              <strong>20% QBI Deduction:</strong> Many sole proprietors qualify to deduct up to 20%
              of qualified business income from federal taxable income.
            </li>
          </ul>
          <h3 className="text-base font-bold text-slate-900">
            1099 Tax Withholding &amp; Deductions
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            To calculate your own 1099 tax withholding and total taxes owed, start with gross
            1099-NEC income and subtract eligible Schedule C business deductions (software, home
            office, mileage, and equipment) to find net profit. Next, apply the 15.3% SE tax to
            92.35% of net profit, deduct half of that SE tax from AGI, and calculate federal and
            state income tax—our calculator supports both 2025 and 2026 IRS tax years.
          </p>
          <h3 className="text-base font-bold text-slate-900">
            When Do You Need to Pay Quarterly Taxes?
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            The IRS generally requires quarterly estimated payments if you expect to owe{" "}
            <strong>$1,000 or more</strong> in federal tax when you file your return. Paying at
            least 100% of your prior year&apos;s tax liability (110% if AGI exceeded $150,000)
            usually satisfies the IRS safe harbor rule and avoids underpayment penalties.
          </p>
          <h3 className="text-base font-bold text-slate-900">
            US 1099 Tax Calculators by State (All 50 States + DC)
          </h3>
          <StateDirectory states={US_STATE_TAX_PROFILES} />
        </>
      }
      faqs={[
        {
          question: "Why is self-employment tax calculated on 92.35% of net profit?",
          answer:
            "The IRS multiplies net profit by 92.35% (100% minus 7.65%) so self-employed workers don't pay SE tax on the employer-equivalent half of FICA.",
        },
        {
          question: "How much should a 1099 freelancer save for taxes?",
          answer:
            "Most US freelancers set aside 25% to 30% of every invoice into a dedicated high-yield savings account, or up to 35% in high-tax states like California or New York.",
        },
        {
          question: "How do I calculate 1099 tax withholding and deductions?",
          answer:
            "Subtract allowable Schedule C business expenses from gross 1099 income to get net profit. You owe 15.3% SE tax on 92.35% of net profit plus federal and state income tax after deducting half of SE tax, the standard deduction, and any eligible 20% QBI deduction. Enter your gross income and expenses above to estimate both 2025 and 2026 taxes owed.",
        },
        {
          question: "When are 2026 IRS 1099 quarterly taxes due?",
          answer:
            "For tax year 2026, IRS Form 1040-ES estimated payments are due on April 15, 2026 (Q1), June 15, 2026 (Q2), September 15, 2026 (Q3), and January 15, 2027 (Q4).",
        },
        {
          question: "Does this calculator include S-Corp savings?",
          answer:
            "This tool models a Sole Proprietorship / Single-Member LLC filing Schedule C. If your net profit consistently exceeds $80,000–$100,000, consult a CPA about an S-Corp election.",
        },
      ]}
    >
      <Us1099TaxCalculator />
    </ToolLayout>
  );
}
