import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "SoleSumm Privacy Policy explaining how browser-side calculations, analytics, and advertising cookies work.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>
        <p className="text-sm leading-relaxed text-slate-600">
          At {SITE_CONFIG.name}, we respect your privacy. All financial calculators and our
          invoice generator run locally inside your web browser—we do not collect, transmit, or
          store the income, expense, or client details you enter into our tools.
        </p>
        <h2 className="text-lg font-bold text-slate-900">Advertising &amp; Cookies</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          We may use third-party advertising networks (such as Google AdSense or Mediavine) to
          serve ads when you visit our website. These partners may use cookies or web beacons to
          serve ads based on your prior visits to this or other websites. You can opt out of
          personalized advertising via your browser settings or Google Ads Settings.
        </p>
        <h2 className="text-lg font-bold text-slate-900">Affiliate Links</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Some pages include affiliate links to third-party software or financial services. If you
          click an affiliate link, the destination site may place a referral cookie to track
          commissions.
        </p>
        <h2 className="text-lg font-bold text-slate-900">Contact</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          For privacy questions or data requests under GDPR/UK GDPR or CCPA, contact us at{" "}
          <strong>{SITE_CONFIG.email}</strong>.
        </p>
      </article>
    </div>
  );
}
