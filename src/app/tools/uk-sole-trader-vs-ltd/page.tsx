import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { UkSoleTraderVsLtdCalculator } from "@/components/calculators/UkSoleTraderVsLtdCalculator";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Sole Trader vs Ltd Company Calculator (UK 2026/27)",
  description:
    "Free UK sole trader vs limited company (Ltd) calculator for 2026/27. Compare Income Tax & Class 4 NI against Corporation Tax, director salary & dividends.",
  path: "/tools/uk-sole-trader-vs-ltd",
});

export default function UkSoleTraderVsLtdPage() {
  return (
    <ToolLayout
      title="UK Sole Trader vs. Limited Company Calculator"
      subtitle="Compare your net take-home pay as a UK Sole Trader versus operating through a Limited Company (salary + dividends) after accountancy fees."
      region="uk"
      badge="United Kingdom (Sole Trader vs Ltd)"
      adSlotPrefix="uk-st-vs-ltd"
      canonicalPath="/tools/uk-sole-trader-vs-ltd"
      relatedLinks={[
        {
          href: "/tools/uk-dividend-tax-calculator",
          label: "UK Dividend Tax Calculator",
          description: "Break down 2026/27 dividend tax bands and optimal director salary.",
        },
        {
          href: "/tools/uk-self-assessment-calculator",
          label: "UK Self-Employed Tax Calculator",
          description: "Model Scottish bands, pension relief, Student Loans & POA.",
        },
        {
          href: "/guides/uk-sole-trader-vs-limited-company",
          label: "Sole Trader vs. Ltd Guide",
          description: "When incorporating beats staying sole trader after fees & admin.",
        },
        {
          href: "/guides/uk-vat-registration-threshold-guide",
          label: "UK VAT Threshold Guide (£90,000)",
          description: "Plan for mandatory VAT registration and the Flat Rate Scheme.",
        },
      ]}
      sources={[
        {
          label: "GOV.UK Corporation Tax Rates & Marginal Relief",
          url: "https://www.gov.uk/corporation-tax-rates",
        },
        {
          label: "GOV.UK Tax on Dividends (2025/26 & 2026/27)",
          url: "https://www.gov.uk/tax-on-dividends",
        },
        {
          label: "GOV.UK Self-Employed National Insurance (Class 4)",
          url: "https://www.gov.uk/self-employed-national-insurance-rates",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            Sole Trader vs. Limited Company: The Key Differences
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            With UK Corporation Tax ranging from <strong>19% to 25%</strong>, Employer National
            Insurance on director salaries above £5,000, and higher dividend tax rates, the tax
            gap between a Sole Trader and a Limited Company is narrower than it used to be.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
            <li>
              <strong>Below £45,000 profit:</strong> Sole Trader is often simpler and leaves you
              with similar or higher take-home pay once extra Ltd accountancy fees (£1,000–£1,800/yr)
              are included.
            </li>
            <li>
              <strong>Above £50,000–£60,000 profit:</strong> A Limited Company lets you control
              when you draw dividends, leave surplus cash in the company, or make tax-efficient
              employer pension contributions straight from company profits.
            </li>
          </ul>
        </>
      }
      faqs={[
        {
          question: "At what profit should I switch from Sole Trader to Limited Company?",
          answer:
            "Many UK accountants recommend reviewing incorporation once annual profit consistently exceeds £50,000–£60,000, or earlier if you need limited liability protection or enterprise B2B contracts.",
        },
        {
          question: "Is a Limited Company or Sole Trader better in 2026/27?",
          answer:
            "Because UK dividend tax rose by 2 percentage points in 2026/27 (to 10.75% Basic Rate and 35.75% Higher Rate), sole traders often take home roughly the same or more below £50,000 profit once extra Ltd accountancy fees are counted. Above £50,000–£60,000, a Limited Company can still win if you retain profits or make employer pension contributions.",
        },
        {
          question: "Does this calculator assume all profits are withdrawn?",
          answer:
            "Yes—it models extracting 100% of post-tax profits as dividends. If you retain profits in the company or contribute to a SIPP directly from the company, a Limited Company can be even more tax-efficient.",
        },
      ]}
    >
      <UkSoleTraderVsLtdCalculator />
    </ToolLayout>
  );
}
