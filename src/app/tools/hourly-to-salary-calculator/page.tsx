import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { HourlyToSalaryCalculator } from "@/components/calculators/HourlyToSalaryCalculator";

export const metadata: Metadata = {
  title: "Hourly to Salary & Day Rate Converter (US $ & UK £)",
  description:
    "Convert an hourly rate to annual salary or salary to hourly, daily, weekly, and monthly pay in USD ($) or GBP (£).",
  alternates: { canonical: "/tools/hourly-to-salary-calculator" },
};

export default function HourlyToSalaryPage() {
  return (
    <ToolLayout
      title="Hourly to Salary & Day Rate Converter"
      subtitle="Convert any hourly wage or annual salary into daily, weekly, bi-weekly, monthly, and yearly figures in USD ($) or GBP (£)."
      region="both"
      badge="US & UK Pay Converter"
      adSlotPrefix="hourly-salary"
      canonicalPath="/tools/hourly-to-salary-calculator"
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            How Hourly-to-Salary Conversion Works
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            For a standard full-time US role (40 hours/week × 52 weeks = 2,080 hours/year),
            multiplying an hourly rate by 2,080 gives your gross annual salary. For example,{" "}
            <strong>$50/hour equals $104,000/year</strong>.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            In the UK, many salaried roles use a <strong>37.5-hour week</strong> (1,950
            hours/year). If you are freelancing or contracting without paid holiday, reduce
            &ldquo;Paid Weeks per Year&rdquo; to <strong>46–48 weeks</strong> to see your realistic
            annual gross earnings.
          </p>
        </>
      }
      faqs={[
        {
          question: "How much is $50 an hour annually?",
          answer:
            "At 40 hours per week for 52 weeks, $50/hour is $104,000 per year before taxes. At 48 working weeks (unpaid time off), it is $96,000 per year.",
        },
        {
          question: "How much is £40 an hour annually in the UK?",
          answer:
            "At 37.5 hours per week for 52 weeks, £40/hour is £78,000 per year before tax. At 46 working weeks as a contractor, it is £69,000 per year.",
        },
      ]}
    >
      <HourlyToSalaryCalculator />
    </ToolLayout>
  );
}
