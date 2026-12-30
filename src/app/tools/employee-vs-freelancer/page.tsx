import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { EmployeeVsFreelancerCalculator } from "@/components/calculators/EmployeeVsFreelancerCalculator";

export const metadata: Metadata = {
  title: "1099 vs. W-2 & Employee vs. Freelancer Calculator (US $ & UK PAYE vs. Contractor)",
  description:
    "Compare a full-time W-2 or UK PAYE salary (with PTO, 401k/pension & benefits) against a 1099 freelance or contractor rate to find your true break-even rate.",
  alternates: { canonical: "/tools/employee-vs-freelancer" },
};

export default function EmployeeVsFreelancerPage() {
  return (
    <ToolLayout
      title="1099 vs. W-2 & Employee vs. Freelancer Calculator"
      subtitle="See whether a full-time salary with paid leave and benefits beats a freelance or contract rate—and calculate your exact break-even hourly rate."
      region="both"
      badge="US & UK Career Comparison"
      adSlotPrefix="emp-vs-free"
      canonicalPath="/tools/employee-vs-freelancer"
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            Why a Higher Freelance Rate Doesn&apos;t Always Mean More Money
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            A $75/hour contract sounds far better than a $90,000 salary—until you factor in
            unbilled admin time, 20–28 days of unpaid holiday, employer 401(k)/pension matching,
            health insurance, business overhead, and employer-side payroll taxes.
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            A good rule of thumb in both the US and UK is that your freelance hourly rate should be
            at least <strong>1.5x to 2x</strong> your equivalent employee hourly rate just to match
            the same total compensation and risk profile.
          </p>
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
      ]}
    >
      <EmployeeVsFreelancerCalculator />
    </ToolLayout>
  );
}
