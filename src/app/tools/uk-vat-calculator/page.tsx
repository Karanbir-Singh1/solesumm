import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { UkVatCalculator } from "@/components/calculators/UkVatCalculator";

export const metadata: Metadata = {
  title: "UK VAT Calculator (Add or Remove 20% VAT Instantly)",
  description:
    "Free UK VAT calculator for freelancers and sole traders. Add or reverse-calculate 20% standard, 5% reduced, or custom VAT on UK invoices.",
  alternates: { canonical: "/tools/uk-vat-calculator" },
};

export default function UkVatCalculatorPage() {
  return (
    <ToolLayout
      title="UK VAT Calculator (Add & Remove 20% VAT)"
      subtitle="Instantly add 20% UK VAT to a net quote or reverse-calculate VAT from a gross client invoice."
      region="uk"
      badge="United Kingdom (HMRC VAT)"
      adSlotPrefix="uk-vat"
      canonicalPath="/tools/uk-vat-calculator"
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            How to Add or Remove 20% UK VAT Manually
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            The standard UK VAT rate is <strong>20%</strong>. Adding VAT is straightforward
            (multiply by <code>1.20</code>), but removing VAT from a VAT-inclusive price trips
            many people up—you must <strong>divide by 1.20</strong> (or multiply by{" "}
            <code>5/6</code>), not subtract 20%.
          </p>
          <div className="rounded-xl bg-slate-50 p-4 font-mono text-xs text-slate-800">
            Add 20% VAT: Gross = Net × 1.20
            <br />
            Remove 20% VAT: Net = Gross ÷ 1.20 (VAT = Gross − Net)
          </div>
          <h3 className="text-base font-bold text-slate-900">
            When Must a UK Freelancer Register for VAT?
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            You must register for UK VAT if your VAT-taxable turnover exceeds{" "}
            <strong>£90,000</strong> in any rolling 12-month period (not just the April–April tax
            year), or if you expect it to exceed £90,000 in the next 30 days alone.
          </p>
        </>
      }
      faqs={[
        {
          question: "Why isn't removing 20% VAT the same as subtracting 20%?",
          answer:
            "Because VAT is 20% of the net price, not the gross price. On a £120 gross invoice, the net is £100 and the VAT is £20 (which is 16.67% of £120).",
        },
        {
          question: "Should I register for VAT voluntarily below £90,000?",
          answer:
            "If most of your clients are VAT-registered UK businesses, voluntary registration lets you reclaim VAT on laptops, software, and equipment without raising your effective price to B2B clients.",
        },
      ]}
    >
      <UkVatCalculator />
    </ToolLayout>
  );
}
