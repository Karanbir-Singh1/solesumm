import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Affiliate Disclosure",
  description:
    "Full FTC and UK CMA/ASA disclosure explaining how SoleSum links to third-party accounting, banking, and software tools without affecting calculator math.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Affiliate Disclosure
        </h1>
        <p className="text-xs text-slate-500">Last updated: {SITE_CONFIG.lastReviewed}</p>

        <p className="text-sm leading-relaxed text-slate-600">
          In accordance with US Federal Trade Commission (FTC) guidelines and UK Competition and
          Markets Authority (CMA) / ASA transparency rules, we want to be upfront about how{" "}
          <strong>{SITE_CONFIG.name}</strong> may earn revenue.
        </p>

        <h2 className="text-lg font-bold text-slate-900">How Affiliate Links Work</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Some pages on {SITE_CONFIG.name} feature links to accounting software, invoicing tools,
          or business banking services. Where an active affiliate partnership exists, those links
          are tagged with <code>rel=&quot;sponsored noopener noreferrer&quot;</code> and we may
          earn a referral commission if you sign up through them—at no extra cost to you.
        </p>

        <h2 className="text-lg font-bold text-slate-900">No Impact on Calculator Accuracy</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Our calculators use published government tax rates and open formulas. Potential or active
          affiliate relationships never influence our tax calculations, estimates, or editorial
          explanations.
        </p>
      </article>
    </div>
  );
}
