import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { HourlyToSalaryCalculator } from "@/components/calculators/HourlyToSalaryCalculator";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Hourly to Salary Calculator & Converter (US & UK)",
  description:
    "Free online hourly-to-salary calculator & converter in USD ($) or GBP (£). Turn hourly wages (e.g., 40 hrs/week) into daily, monthly & annual pay instantly.",
  path: "/tools/hourly-to-salary-calculator",
});

const WORKED_ROWS = [
  { rate: "$20/hr", fullYear: "$41,600", freelance: "$38,400", monthly: "$3,467" },
  { rate: "$25/hr", fullYear: "$52,000", freelance: "$48,000", monthly: "$4,333" },
  { rate: "$35/hr", fullYear: "$72,800", freelance: "$67,200", monthly: "$6,067" },
  { rate: "$50/hr", fullYear: "$104,000", freelance: "$96,000", monthly: "$8,667" },
  { rate: "$75/hr", fullYear: "$156,000", freelance: "$144,000", monthly: "$13,000" },
  { rate: "$100/hr", fullYear: "$208,000", freelance: "$192,000", monthly: "$17,333" },
];

const UK_WORKED_ROWS = [
  { rate: "£15/hr", fullYear: "£29,250", contractor: "£25,875", monthly: "£2,438" },
  { rate: "£17/hr", fullYear: "£33,150", contractor: "£29,325", monthly: "£2,763" },
  { rate: "£20/hr", fullYear: "£39,000", contractor: "£34,500", monthly: "£3,250" },
  { rate: "£30/hr", fullYear: "£58,500", contractor: "£51,750", monthly: "£4,875" },
  { rate: "£45/hr", fullYear: "£87,750", contractor: "£77,625", monthly: "£7,313" },
  { rate: "£60/hr", fullYear: "£117,000", contractor: "£103,500", monthly: "£9,750" },
  { rate: "£80/hr", fullYear: "£156,000", contractor: "£138,000", monthly: "£13,000" },
];

export default function HourlyToSalaryPage() {
  return (
    <ToolLayout
      title="Hourly to Salary & Day Rate Converter"
      subtitle="Convert any hourly wage or annual salary into daily, weekly, bi-weekly, monthly, and yearly figures in USD ($) or GBP (£)."
      region="both"
      badge="US & UK Pay Converter"
      adSlotPrefix="hourly-salary"
      canonicalPath="/tools/hourly-to-salary-calculator"
      relatedLinks={[
        {
          href: "/tools/freelance-rate-calculator",
          label: "Freelance Rate Calculator",
          description: "Factor in taxes, overhead, profit buffer & unbilled admin hours.",
        },
        {
          href: "/tools/employee-vs-freelancer",
          label: "1099 vs. W-2 / PAYE Comparison",
          description: "Compare a full-time benefits package against a contract rate.",
        },
        {
          href: "/guides/how-to-set-freelance-rates",
          label: "How to Set Freelance Rates Guide",
          description: "Avoid the 2,080-hour pricing trap and build a profitable floor rate.",
        },
        {
          href: "/tools/us-1099-tax-calculator",
          label: "US 1099 Tax Calculator",
          description: "Estimate take-home pay after 15.3% SE tax & quarterly IRS payments.",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            How Hourly-to-Salary Conversion Works
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            For a standard full-time US role (40 hours/week × 52 weeks ={" "}
            <strong>2,080 hours/year</strong>), multiplying an hourly rate by 2,080 gives your
            gross annual salary before taxes. In the UK, many salaried roles use a{" "}
            <strong>37.5-hour week</strong> (1,950 hours/year).
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            If you work as a 1099 contractor or UK freelancer without paid annual leave, reduce
            &ldquo;Paid Weeks per Year&rdquo; to <strong>46–48 weeks</strong> and account for
            non-billable sales and admin time so your annual projection stays realistic.
          </p>

          <h3 className="text-base font-bold text-slate-900">
            US Hourly-to-Salary Reference Table (40 hrs/week)
          </h3>
          <div className="overflow-x-auto rounded-xl border border-stone-200">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-stone-50 font-semibold text-slate-900">
                <tr>
                  <th className="px-4 py-2.5">Hourly Rate</th>
                  <th className="px-4 py-2.5">52 Weeks (W-2)</th>
                  <th className="px-4 py-2.5">48 Weeks (No PTO)</th>
                  <th className="px-4 py-2.5">Monthly Gross (52w)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {WORKED_ROWS.map((r) => (
                  <tr key={r.rate}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{r.rate}</td>
                    <td className="px-4 py-2.5">{r.fullYear}</td>
                    <td className="px-4 py-2.5 text-emerald-800 font-medium">{r.freelance}</td>
                    <td className="px-4 py-2.5">{r.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-base font-bold text-slate-900">
            UK Hourly-to-Salary Reference Table (37.5 hrs/week)
          </h3>
          <div className="overflow-x-auto rounded-xl border border-stone-200">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-stone-50 font-semibold text-slate-900">
                <tr>
                  <th className="px-4 py-2.5">Hourly Rate</th>
                  <th className="px-4 py-2.5">52 Weeks (PAYE)</th>
                  <th className="px-4 py-2.5">46 Weeks (Contractor)</th>
                  <th className="px-4 py-2.5">Monthly Gross (52w)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {UK_WORKED_ROWS.map((r) => (
                  <tr key={r.rate}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{r.rate}</td>
                    <td className="px-4 py-2.5">{r.fullYear}</td>
                    <td className="px-4 py-2.5 text-emerald-800 font-medium">{r.contractor}</td>
                    <td className="px-4 py-2.5">{r.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">
            Note: All figures above are <strong>gross pre-tax earnings</strong>. Freelancers must
            subtract business expenses, self-employment taxes, and unpaid holidays to compare
            against an employee salary.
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
          question: "How much is £17 an hour for 40 hours a week?",
          answer:
            "At 40 hours per week for 52 weeks, £17/hour equals £35,360 per year gross (£680/week or £2,947/month before tax). On a standard UK 37.5-hour week, £17/hour equals £33,150 per year gross.",
        },
        {
          question: "How much is £40 an hour annually in the UK?",
          answer:
            "At 37.5 hours per week for 52 weeks, £40/hour is £78,000 per year before tax. At 46 working weeks as a contractor, it is £69,000 per year.",
        },
        {
          question: "How do I convert a UK contractor day rate to an annual gross figure?",
          answer:
            "Multiply your day rate by your expected billable days—typically 220 to 235 days per year after bank holidays, annual leave, sick days, and gaps between contracts. A £500/day rate × 225 days equals £112,500 gross.",
        },
        {
          question: "Does this converter include US or UK taxes?",
          answer:
            "No—this tool converts gross pre-tax pay across hourly, daily, weekly, bi-weekly, monthly, and annual schedules. Run your converted figure through our US 1099 or UK Self-Employed tax calculators to estimate net take-home pay.",
        },
      ]}
    >
      <HourlyToSalaryCalculator />
    </ToolLayout>
  );
}
