import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { UkVatCalculator } from "@/components/calculators/UkVatCalculator";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "UK VAT Calculator — Add or Remove 20% VAT",
  description:
    "Free UK VAT calculator for freelancers and sole traders. Instantly add or reverse-calculate 20% standard, 5% reduced, or custom VAT on UK quotes.",
  path: "/tools/uk-vat-calculator",
});

const VAT_EXAMPLES = [
  { net: "£500.00", vat: "£100.00", gross: "£600.00" },
  { net: "£1,000.00", vat: "£200.00", gross: "£1,200.00" },
  { net: "£2,500.00", vat: "£500.00", gross: "£3,000.00" },
  { net: "£5,000.00", vat: "£1,000.00", gross: "£6,000.00" },
];

export default function UkVatCalculatorPage() {
  return (
    <ToolLayout
      title="UK VAT Calculator (Add & Remove 20% VAT)"
      subtitle="Instantly add 20% UK VAT to a net quote or reverse-calculate VAT from a gross client invoice."
      region="uk"
      badge="United Kingdom (HMRC VAT)"
      adSlotPrefix="uk-vat"
      canonicalPath="/tools/uk-vat-calculator"
      sources={[
        {
          label: "GOV.UK VAT Rates (Standard 20%, Reduced 5%, Zero 0%)",
          url: "https://www.gov.uk/vat-rates",
        },
        {
          label: "GOV.UK VAT Registration Threshold (£90,000)",
          url: "https://www.gov.uk/register-for-vat",
        },
        {
          label: "GOV.UK VAT Flat Rate Scheme",
          url: "https://www.gov.uk/vat-flat-rate-scheme",
        },
      ]}
      relatedLinks={[
        {
          href: "/guides/uk-vat-registration-threshold-guide",
          label: "UK VAT Registration Threshold Guide",
          description: "How the rolling 12-month £90,000 test and B2B vs. B2C pricing work.",
        },
        {
          href: "/tools/invoice-generator",
          label: "Free UK VAT Invoice Generator",
          description: "Generate HMRC-compliant PDF invoices with 20% or 5% VAT lines.",
        },
        {
          href: "/tools/uk-self-assessment-calculator",
          label: "UK Self-Employed Tax Calculator",
          description: "Estimate Income Tax, Class 4 NI & Payments on Account.",
        },
        {
          href: "/tools/uk-sole-trader-vs-ltd",
          label: "UK Sole Trader vs. Ltd Calculator",
          description: "Compare net take-home pay around the £90,000 VAT zone.",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            How to Add or Remove 20% UK VAT Manually
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            The standard UK VAT rate is <strong>20%</strong>. Adding VAT is straightforward
            (multiply by <code>1.20</code>), but removing VAT from a VAT-inclusive price trips
            many people up—you must <strong>divide by 1.20</strong> (or multiply by{" "}
            <code>5/6</code>), never subtract 20%.
          </p>
          <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-4 font-mono text-xs text-slate-800">
            Add 20% VAT: Gross = Net × 1.20
            <br />
            Remove 20% VAT: Net = Gross ÷ 1.20 &nbsp;|&nbsp; VAT = Gross − Net (≈ 16.67% of Gross)
          </div>

          <h3 className="text-base font-bold text-slate-900">
            Common 20% UK VAT Worked Examples
          </h3>
          <div className="overflow-x-auto rounded-xl border border-stone-200">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-stone-50 font-semibold text-slate-900">
                <tr>
                  <th className="px-4 py-2.5">Net (Excl. VAT)</th>
                  <th className="px-4 py-2.5">20% VAT Amount</th>
                  <th className="px-4 py-2.5">Gross (Inc. VAT)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {VAT_EXAMPLES.map((row) => (
                  <tr key={row.net}>
                    <td className="px-4 py-2.5 font-medium text-slate-900">{row.net}</td>
                    <td className="px-4 py-2.5 text-amber-800 font-medium">{row.vat}</td>
                    <td className="px-4 py-2.5 font-semibold text-emerald-800">{row.gross}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-base font-bold text-slate-900">
            UK VAT Threshold (£90,000) &amp; Flat Rate Scheme
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            You must register for UK VAT if your VAT-taxable turnover exceeds{" "}
            <strong>£90,000</strong> in any rolling 12-month period (not just the April–April tax
            year), or if you expect it to exceed £90,000 in the next 30 days alone. Small
            freelancers with turnover up to £150,000 can apply for HMRC&apos;s{" "}
            <strong>Flat Rate Scheme</strong>, though service-based consultants with low goods
            costs often fall under the <strong>16.5% limited cost trader rate</strong>.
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
        {
          question: "Do UK freelancers charge VAT to US or overseas clients?",
          answer:
            "For most B2B digital and consulting services supplied to clients outside the UK, the place of supply is typically where the customer belongs—meaning the service is usually 'outside the scope' of UK VAT (no UK VAT charged), though you should verify specific rules with an accountant.",
        },
        {
          question: "What is the VAT rate for reduced-rated items in the UK?",
          answer:
            "The UK reduced VAT rate is 5% (applying to certain goods such as domestic fuel and energy-saving installations). Standard goods and most freelance services use 20%.",
        },
      ]}
    >
      <UkVatCalculator />
    </ToolLayout>
  );
}
