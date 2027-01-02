import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "SoleSum Privacy Policy explaining browser-side calculator privacy, server logs, future advertising consent, and user rights.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Privacy Policy</h1>
        <p className="text-xs text-slate-500">Last updated: {SITE_CONFIG.lastReviewed}</p>

        <p className="text-sm leading-relaxed text-slate-600">
          At <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url}), we are committed to
          protecting your privacy. All financial calculators and our freelance invoice generator
          run locally inside your web browser—we do not collect, transmit, or store the income,
          expense, tax, or client invoice details you type into our tools.
        </p>

        <h2 className="text-lg font-bold text-slate-900">1. Information We Do Not Collect</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          We do not require user accounts, logins, or payment details to use {SITE_CONFIG.name}.
          Your calculator inputs and generated invoices never leave your device and are never
          shared with advertisers or analytics providers.
        </p>

        <h2 className="text-lg font-bold text-slate-900">2. Hosting &amp; Basic Technical Logs</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Our website is hosted on Vercel. Standard web server logs (such as IP address, browser
          user-agent, and requested URL) may be processed temporarily by our hosting provider for
          security, abuse prevention, and site reliability.
        </p>

        <h2 className="text-lg font-bold text-slate-900">3. Future Advertising &amp; Cookies</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          We plan to support this free platform through Google AdSense and relevant affiliate
          partnerships. Once advertising is enabled, third-party vendors (including Google) may use
          cookies to serve ads. Visitors in the UK and European Economic Area (EEA) will be
          presented with a Google-certified Consent Management Platform (CMP) before non-essential
          advertising cookies are placed. See our{" "}
          <Link href="/cookie-policy" className="font-semibold text-emerald-700 hover:underline">
            Cookie Policy
          </Link>{" "}
          for details.
        </p>

        <h2 className="text-lg font-bold text-slate-900">4. Contact &amp; Privacy Requests</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          If you contact us by email, we use your email address solely to reply to your inquiry. To
          submit a privacy question or data request, email{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-semibold text-emerald-700 hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </article>
    </div>
  );
}
