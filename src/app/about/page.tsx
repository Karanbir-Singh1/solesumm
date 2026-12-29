import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About SoleSum",
  description:
    "Learn about SoleSum's mission to build free, transparent tax, pricing, and invoicing tools for US 1099 freelancers and UK sole traders.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          About SoleSum
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          SoleSum was created to give independent contractors, freelancers, and sole traders in
          the United States and United Kingdom fast, jargon-free financial calculators and guides.
        </p>
        <p className="text-sm leading-relaxed text-slate-600">
          Whether you are setting your first freelance day rate, preparing for IRS 1099 quarterly
          payments, or planning for HMRC Self-Assessment and Payments on Account, our goal is to
          make the math transparent so you can focus on client work.
        </p>
        <h2 className="text-lg font-bold text-slate-900">How We Keep SoleSum Free</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Every calculator and guide on SoleSum is free to use with no account required. We
          support the site through display advertising and clearly disclosed affiliate partnerships
          with accounting and business banking tools we believe genuinely help self-employed
          professionals.
        </p>
      </article>
    </div>
  );
}
