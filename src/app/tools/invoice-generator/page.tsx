import type { Metadata } from "next";
import { ToolLayout } from "@/components/ToolLayout";
import { InvoiceGenerator } from "@/components/calculators/InvoiceGenerator";

export const metadata: Metadata = {
  title: "Free Freelance Invoice Generator (No Sign-Up, US 1099 & UK VAT PDF)",
  description:
    "Free invoice generator with no sign-up and no watermark. Create US 1099 contractor or HMRC-compliant UK VAT invoices in USD ($) or GBP (£) and save as PDF instantly.",
  alternates: { canonical: "/tools/invoice-generator" },
};

export default function InvoiceGeneratorPage() {
  return (
    <ToolLayout
      title="Free Freelance Invoice Generator (No Sign-Up PDF)"
      subtitle="Build a clean, client-ready invoice in USD ($) or GBP (£) with automatic totals, Sales Tax / UK VAT support, and one-click PDF export."
      region="both"
      badge="US & UK Billing Tool"
      adSlotPrefix="invoice-gen"
      canonicalPath="/tools/invoice-generator"
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            What Every US &amp; UK Freelance Invoice Must Include
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
            <li>
              <strong>Unique Invoice Number:</strong> Sequential IDs (like INV-2026-001) make
              bookkeeping and HMRC/IRS audits effortless.
            </li>
            <li>
              <strong>Issue Date &amp; Payment Due Date:</strong> Net 14 or Net 30 terms are
              standard; stating an exact due date gets you paid faster.
            </li>
            <li>
              <strong>Clear Line Items:</strong> List each deliverable, hours/quantity, and rate.
            </li>
            <li>
              <strong>UK VAT Note:</strong> Only charge UK VAT (typically 20%) if you are
              VAT-registered—and include your VAT number in the From details.
            </li>
          </ul>
        </>
      }
      faqs={[
        {
          question: "How do I save the invoice as a PDF?",
          answer:
            "Click 'Print / Save as PDF' at the top of the tool, then choose 'Save as PDF' as your printer destination. Navigation, ads, and editor fields are automatically hidden.",
        },
        {
          question: "Is my client data stored on your servers?",
          answer:
            "No. Everything runs 100% locally in your browser—we never upload or store your invoice details.",
        },
      ]}
    >
      <InvoiceGenerator />
    </ToolLayout>
  );
}
