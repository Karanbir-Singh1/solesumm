import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { InvoiceGenerator } from "@/components/calculators/InvoiceGenerator";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Free Freelance Invoice Generator (US & UK PDF)",
  description:
    "Create free US 1099 or UK VAT freelance invoices with no sign-up and no watermark. Supports USD ($), GBP (£), tax lines, and instant PDF print.",
  path: "/tools/invoice-generator",
});

export default function InvoiceGeneratorPage() {
  return (
    <ToolLayout
      title="Free Freelance Invoice Generator (No Sign-Up PDF)"
      subtitle="Build a clean, client-ready invoice in USD ($) or GBP (£) with automatic totals, Sales Tax / UK VAT support, and one-click PDF export."
      region="both"
      badge="US & UK Billing Tool"
      adSlotPrefix="invoice-gen"
      canonicalPath="/tools/invoice-generator"
      sources={[
        {
          label: "GOV.UK VAT Invoices — Required Legal Details",
          url: "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include",
        },
        {
          label: "IRS Recordkeeping for Small Business & Self-Employed",
          url: "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping",
        },
      ]}
      relatedLinks={[
        {
          href: "/tools/uk-vat-calculator",
          label: "UK VAT Calculator (20% / 5%)",
          description: "Quickly add or reverse-calculate VAT before adding invoice totals.",
        },
        {
          href: "/guides/freelance-invoice-payment-terms",
          label: "Invoice Payment Terms Guide",
          description: "Net 14 vs. Net 30, upfront deposits & UK late payment interest rights.",
        },
        {
          href: "/guides/w9-vs-1099-nec-explained",
          label: "US W-9 vs. 1099-NEC Guide",
          description: "What tax forms US clients require before paying your invoice.",
        },
        {
          href: "/tools/freelance-rate-calculator",
          label: "Freelance Rate Calculator",
          description: "Verify your hourly or day rate covers taxes, expenses & time off.",
        },
      ]}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            What Every US &amp; UK Freelance Invoice Must Include
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Sending complete, unambiguous invoices speeds up accounts payable approval and keeps
            your bookkeeping clean for IRS Schedule C or HMRC Self-Assessment audits.
          </p>

          <h3 className="text-base font-bold text-slate-900">
            US 1099 Independent Contractor Invoice Checklist
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600">
            <li>
              <strong>Matching Business Name &amp; Contact:</strong> Match the legal or LLC name on
              your signed Form W-9 (avoid putting your SSN on invoices—use an EIN instead).
            </li>
            <li>
              <strong>Unique Sequential Invoice # &amp; Explicit Due Date:</strong> Use IDs like{" "}
              <code>INV-2026-001</code> and write an exact calendar date rather than only
              &ldquo;Net 30&rdquo;.
            </li>
            <li>
              <strong>Itemized Deliverables &amp; Payment Instructions:</strong> List hours or
              project milestones, plus ACH routing/account details, Zelle, or Wise USD details.
            </li>
          </ul>

          <h3 className="text-base font-bold text-slate-900">
            UK Sole Trader &amp; HMRC VAT Invoice Checklist
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600">
            <li>
              <strong>Standard Mandatory Fields:</strong> The word &ldquo;INVOICE&rdquo;, unique
              number, your business name and address, client name and address, supply date, and
              clear descriptions of services.
            </li>
            <li>
              <strong>If VAT-Registered:</strong> Include your 9-digit UK VAT registration number,
              show the net subtotal, exact VAT rate (20%, 5%, or 0%), total VAT charged, and gross
              total in GBP (£).
            </li>
            <li>
              <strong>If Not VAT-Registered:</strong> Set the Tax Rate to <code>0%</code> and do
              not charge VAT or mention a VAT number. Include your UK sort code and account number
              for Faster Payments.
            </li>
          </ul>
        </>
      }
      faqs={[
        {
          question: "How do I save the invoice as a PDF?",
          answer:
            "Click 'Print / Save as PDF' at the top of the tool, then choose 'Save as PDF' as your printer destination. Navigation, editor controls, and background chrome are automatically hidden.",
        },
        {
          question: "Is my client data stored on your servers?",
          answer:
            "No. Everything runs 100% locally in your browser—we never upload, log, or store your invoice details, bank numbers, or client names.",
        },
        {
          question: "Should US 1099 contractors put their SSN on invoices?",
          answer:
            "No. For privacy and identity protection, share your tax ID only on Form W-9 sent securely to your client—and consider getting a free EIN from IRS.gov to use instead of your SSN.",
        },
        {
          question: "What payment terms help freelancers get paid fastest?",
          answer:
            "Net 14 (or Net 7 for smaller deliverables) with an explicit calendar due date typically gets paid faster than Net 30. For new clients, consider requesting a 30%–50% upfront deposit before starting work.",
        },
      ]}
    >
      <InvoiceGenerator />
    </ToolLayout>
  );
}
