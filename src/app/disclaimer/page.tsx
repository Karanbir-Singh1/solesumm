import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial & Tax Disclaimer",
  description:
    "Important disclaimer regarding tax estimates, calculators, and educational content on SoleSum.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Financial &amp; Tax Disclaimer
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          All calculators, articles, and examples on SoleSum are provided strictly for general
          informational and educational planning purposes. They do not constitute professional tax,
          accounting, financial, or legal advice.
        </p>
        <p className="text-sm leading-relaxed text-slate-600">
          Tax rates, allowances, and thresholds in the United States (IRS and state agencies) and
          the United Kingdom (HMRC, including separate Scottish and Welsh provisions) change
          frequently and depend on your individual circumstances. Always consult a qualified CPA,
          Enrolled Agent, or UK Chartered Accountant before making tax filing or business structure
          decisions.
        </p>
        <h2 className="text-lg font-bold text-slate-900">Affiliate Disclosure</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          SoleSum participates in affiliate marketing programs. We may earn a commission when you
          sign up for a product through partner links on our site, at no additional cost to you.
        </p>
      </article>
    </div>
  );
}
