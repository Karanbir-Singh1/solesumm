import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { EmployeeVsFreelancerCalculator } from "@/components/calculators/EmployeeVsFreelancerCalculator";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "1099 vs. W-2 & Employee vs. Freelancer Calculator",
  description:
    "Free 1099 vs. W-2 & PAYE calculator. Compare employee salary (PTO, 401k/pension & health benefits) against a freelance rate to find your true break-even.",
  path: "/tools/employee-vs-freelancer",
});

export default function EmployeeVsFreelancerPage() {
  return (
    <ToolLayout
      title="1099 vs. W-2 & Employee vs. Freelancer Calculator"
      subtitle="See whether a full-time salary with paid leave and benefits beats a freelance or contract rate—and calculate your exact break-even hourly rate."
      region="both"
      badge="US & UK Career Comparison"
      adSlotPrefix="emp-vs-free"
      canonicalPath="/tools/employee-vs-freelancer"
      sources={[
        {
          label: "IRS Self-Employment Tax (Social Security & Medicare Rates)",
          url: "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes",
        },
        {
          label: "GOV.UK Holiday Entitlement & Workplace Pensions",
          url: "https://www.gov.uk/holiday-entitlement-rights",
        },
      ]}
      relatedLinks={[
        {
          href: "/tools/freelance-rate-calculator",
          label: "Freelance Rate Calculator",
          description: "Work backward from target net pay to set your ideal hourly or day rate.",
        },
        {
          href: "/tools/us-1099-tax-calculator",
          label: "US 1099 Tax Calculator",
          description: "Estimate federal, SE (15.3%), and state taxes on your 1099 income.",
        },
        {
          href: "/tools/uk-self-assessment-calculator",
          label: "UK Self-Employed Tax Calculator",
          description: "Model HMRC Income Tax, Class 4 NI, Scotland bands & POA.",
        },
        {
          href: "/guides/uk-sole-trader-vs-limited-company",
          label: "UK Sole Trader vs. Ltd Guide",
          description: "Decide when incorporating beats remaining a sole trader.",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            Why a Higher Freelance Rate Doesn&apos;t Always Mean More Money
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            A $75/hour contract sounds far better than a $90,000 W-2 salary—until you factor in
            unbilled sales and admin time, 20–28 days of unpaid leave, employer 401(k)/pension
            matching, private health insurance, business software, liability insurance, and
            employer-side payroll taxes.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            A reliable rule of thumb in both the US and UK is that your freelance hourly rate
            should be at least <strong>1.5× to 2×</strong> your equivalent employee hourly rate to
            match the same total compensation, risk, and time off.
          </p>

          <h3 className="text-base font-bold text-slate-900">
            Hidden Compensation Costs: US W-2 vs. 1099
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600">
            <li>
              <strong>Employer half of FICA (7.65%):</strong> W-2 employers pay 6.2% Social
              Security + 1.45% Medicare. As a 1099 contractor, you pay both halves (15.3% SE tax on
              92.35% of net profit, with half deductible from AGI).
            </li>
            <li>
              <strong>Health, dental &amp; vision insurance:</strong> Solo ACA or private plans
              commonly cost $6,000–$18,000+/yr depending on state and family coverage (though
              self-employed health insurance premiums may be deductible on Schedule 1).
            </li>
            <li>
              <strong>401(k) match &amp; PTO:</strong> Losing a 4%–6% match plus 15–25 paid days
              off easily adds $10,000–$15,000 in hidden value on a $90,000 salary.
            </li>
          </ul>

          <h3 className="text-base font-bold text-slate-900">
            Hidden Compensation Costs: UK PAYE vs. Sole Trader / Contractor
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600">
            <li>
              <strong>Statutory paid leave (28 days):</strong> Full-time UK employees receive at
              least 28 days paid holiday (including bank holidays) plus Statutory Sick Pay.
            </li>
            <li>
              <strong>Employer pension contributions:</strong> Auto-enrolment requires at least
              3% employer contributions, and many salaried roles match 5%–8%.
            </li>
            <li>
              <strong>Income stability &amp; IR35:</strong> Contractors must budget for bench time
              between contracts, professional indemnity insurance, and accountancy fees.
            </li>
          </ul>
        </>
      }
      faqs={[
        {
          question: "What is the biggest hidden cost of freelancing in the US?",
          answer:
            "Private health insurance and the employer half of FICA (7.65%) typically add $10,000–$18,000+ per year compared to a W-2 role.",
        },
        {
          question: "What is the biggest hidden cost of freelancing in the UK?",
          answer:
            "Losing 28+ days of paid annual leave, statutory sick pay, and employer workplace pension contributions (typically 3%–8% of salary).",
        },
        {
          question: "Does a 1099 contractor qualify for the 20% QBI deduction?",
          answer:
            "Many eligible US sole proprietors and single-member LLCs can deduct up to 20% of qualified business income under Section 199A, subject to income and specified service trade (SSTB) limits. Model QBI accurately in our US 1099 Tax Calculator.",
        },
        {
          question: "How many billable hours per week should I use in this comparison?",
          answer:
            "Full-time freelancers rarely bill 40 hours every week once proposals, invoicing, marketing, and bookkeeping are counted. Using 25–30 billable hours/week gives a more honest break-even rate.",
        },
      ]}
    >
      <EmployeeVsFreelancerCalculator />
    </ToolLayout>
  );
}
