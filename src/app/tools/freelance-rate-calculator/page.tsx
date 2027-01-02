import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { FreelanceRateCalculator } from "@/components/calculators/FreelanceRateCalculator";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Freelance Rate Calculator (US Hourly & UK Day)",
  description:
    "Free US & UK freelance rate calculator. Work backward from target take-home pay to set your hourly or UK day rate after taxes, overhead & unpaid time off.",
  path: "/tools/freelance-rate-calculator",
});

export default function FreelanceRateCalculatorPage() {
  return (
    <ToolLayout
      title="Freelance Hourly & Day Rate Calculator"
      subtitle="Work backward from your desired annual take-home pay to find the exact hourly and day rate you need to charge in USD ($) or GBP (£)."
      region="both"
      badge="US & UK Pricing Tool"
      adSlotPrefix="rate-calc"
      canonicalPath="/tools/freelance-rate-calculator"
      relatedLinks={[
        {
          href: "/guides/how-to-set-freelance-rates",
          label: "How to Set Freelance Rates Guide",
          description: "Turn your minimum hourly floor into profitable project quotes.",
        },
        {
          href: "/tools/employee-vs-freelancer",
          label: "1099 vs. W-2 / PAYE Comparison",
          description: "Compare a full-time job offer with PTO & benefits vs. freelancing.",
        },
        {
          href: "/tools/hourly-to-salary-calculator",
          label: "Hourly to Salary Converter",
          description: "Quickly translate between hourly, daily, monthly & annual gross pay.",
        },
        {
          href: "/tools/invoice-generator",
          label: "Free Invoice Generator (PDF)",
          description: "Bill clients cleanly in USD ($) or GBP (£) with zero watermarks.",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            How the Freelance Rate Formula Works
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            The biggest pricing mistake new freelancers make is taking their target salary and
            dividing by 2,080 hours (40 hours × 52 weeks). That assumes you bill every single hour
            of the year, never take a holiday, have zero software or insurance costs, and pay the
            same taxes as an employee.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Instead, SoleSum uses a realistic utilization formula:
          </p>
          <div className="rounded-xl bg-slate-50 p-4 font-mono text-xs text-slate-800">
            Required Revenue = (Target Take-Home ÷ (1 - Effective Tax Rate) + Annual Expenses) ×
            (1 + Safety Buffer)
            <br />
            Hourly Rate = Required Revenue ÷ (Working Weeks × Billable Hours per Week)
          </div>
          <h3 className="text-base font-bold text-slate-900">Worked Example</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Suppose you want to take home <strong>$85,000</strong> in the US (or{" "}
            <strong>£55,000</strong> in the UK), spend $8,000 on overhead, take 4 weeks off, and
            bill 28 hours per week (leaving 12 hours/week for sales, admin, and learning). Your
            annual billable capacity is 1,344 hours—meaning you need to charge roughly{" "}
            <strong>$103/hour</strong> (or <strong>$824/day</strong>) rather than $41/hour.
          </p>
        </>
      }
      faqs={[
        {
          question: "How many billable hours per week is realistic?",
          answer:
            "Most full-time solo freelancers average 25 to 30 billable hours per week. The rest goes to client proposals, invoicing, bookkeeping, and marketing.",
        },
        {
          question: "Should I charge hourly or by the day?",
          answer:
            "In the UK, day rates (based on 7.5–8 hours) are standard for contractors. In the US, both hourly and fixed project pricing are common—use your calculated hourly rate as your internal floor.",
        },
        {
          question: "What tax percentage should I enter?",
          answer:
            "A safe planning estimate is 28%–32% for US 1099 contractors (covering federal + 15.3% self-employment tax + state) and 25%–35% for UK sole traders depending on whether you cross the £50,270 higher-rate band.",
        },
      ]}
    >
      <FreelanceRateCalculator />
    </ToolLayout>
  );
}
