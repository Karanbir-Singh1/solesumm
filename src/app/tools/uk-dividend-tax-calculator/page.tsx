import type { Metadata } from "next";
import Link from "next/link";
import { ToolLayout } from "@/components/ToolLayout";
import { UkDividendTaxCalculator } from "@/components/calculators/UkDividendTaxCalculator";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "UK Dividend Tax Calculator (2025/26 & 2026/27)",
  description:
    "Free UK dividend tax calculator for 2025/26 & 2026/27. Model HMRC Basic (10.75%), Higher (35.75%) & Additional (39.35%) rates plus director salary.",
  path: "/tools/uk-dividend-tax-calculator",
});

export default function UkDividendTaxCalculatorPage() {
  return (
    <ToolLayout
      title="UK Dividend Tax & Director Salary Calculator"
      subtitle="Calculate your 2025/26 & 2026/27 UK dividend tax, £500 tax-free Dividend Allowance, Personal Allowance taper, and net take-home pay instantly."
      region="uk"
      badge="United Kingdom (2025/26 & 2026/27)"
      adSlotPrefix="uk-div"
      canonicalPath="/tools/uk-dividend-tax-calculator"
      relatedLinks={[
        {
          href: "/tools/uk-sole-trader-vs-ltd",
          label: "Sole Trader vs. Limited Company",
          description: "See whether a Ltd salary + dividend split beats sole trader tax.",
        },
        {
          href: "/tools/uk-self-assessment-calculator",
          label: "UK Self-Employed Tax Calculator",
          description: "Estimate Income Tax, Class 4 NI & HMRC Payments on Account.",
        },
        {
          href: "/guides/uk-sole-trader-vs-limited-company",
          label: "Sole Trader vs. Ltd Guide",
          description: "Understand Corporation Tax, accountancy fees & profit retention.",
        },
        {
          href: "/tools/uk-vat-calculator",
          label: "UK VAT Calculator",
          description: "Add or reverse-calculate 20% standard or 5% reduced UK VAT.",
        },
      ]}
      sources={[
        {
          label: "GOV.UK Tax on Dividends (Rates & £500 Allowance)",
          url: "https://www.gov.uk/tax-on-dividends",
        },
        {
          label: "GOV.UK Income Tax Rates & Personal Allowances",
          url: "https://www.gov.uk/income-tax-rates",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            UK Dividend Tax Rates for 2025/26 vs. 2026/27
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Dividends are taxed after your salary and other income, meaning they sit in your top tax
            band. You do not pay National Insurance on dividends, and the first{" "}
            <strong>£500</strong> of dividends above your Personal Allowance is tax-free under the
            Dividend Allowance.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 font-semibold text-slate-900">
                <tr>
                  <th className="px-4 py-2.5">Income Tax Band</th>
                  <th className="px-4 py-2.5">2025/26 Rate</th>
                  <th className="px-4 py-2.5">2026/27 Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-2.5 font-medium">Dividend Allowance (first £500)</td>
                  <td className="px-4 py-2.5">0%</td>
                  <td className="px-4 py-2.5">0%</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium">Basic Rate (£12,571–£50,270)</td>
                  <td className="px-4 py-2.5">8.75%</td>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">10.75%</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium">Higher Rate (£50,271–£125,140)</td>
                  <td className="px-4 py-2.5">33.75%</td>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">35.75%</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium">Additional Rate (over £125,140)</td>
                  <td className="px-4 py-2.5">39.35%</td>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">39.35%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-base font-bold text-slate-900">
            Optimal Director Salary &amp; Dividend Split
          </h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Most sole directors of a UK Limited Company pay themselves a salary of{" "}
            <strong>£12,570</strong> (using their full Personal Allowance and qualifying for a State
            Pension year) and draw up to <strong>£37,700</strong> in dividends to stay inside the
            Basic Rate band (£50,270 total income). Want to compare this against staying a Sole
            Trader? Use our{" "}
            <Link
              href="/tools/uk-sole-trader-vs-ltd"
              className="font-semibold text-emerald-700 underline"
            >
              UK Sole Trader vs. Limited Company Calculator
            </Link>
            .
          </p>
        </>
      }
      faqs={[
        {
          question: "How much dividend income is tax-free in 2026/27?",
          answer:
            "You get a £500 tax-free Dividend Allowance in addition to any unused portion of your £12,570 Personal Allowance. Dividends inside a Stocks & Shares ISA are completely tax-free.",
        },
        {
          question: "Do I pay National Insurance on dividends?",
          answer:
            "No—neither Employee nor Employer National Insurance applies to company dividends. However, dividends are paid out of company profits after Corporation Tax (19%–25%).",
        },
        {
          question: "Does the £500 Dividend Allowance reduce my Basic Rate band?",
          answer:
            "Yes. The £500 allowance counts as part of your Basic Rate band (taxed at 0%), so if your salary is £12,570 and you take £37,700 in dividends, £500 is taxed at 0% and £37,200 is taxed at the Basic Rate.",
        },
      ]}
    >
      <UkDividendTaxCalculator />
    </ToolLayout>
  );
}
