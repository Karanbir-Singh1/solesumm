import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/ToolLayout";
import { Us1099TaxCalculator } from "@/components/calculators/Us1099TaxCalculator";
import { US_STATE_TAX_PROFILES, getUsStateProfile } from "@/lib/seo-pages";
import type { UsStateCode } from "@/lib/tax-engine";

/** States with a dedicated bracket model in the tax engine; all others use the flat-rate model. */
const MODELED_STATE_CODES: readonly UsStateCode[] = ["CA", "TX", "NY", "FL", "IL", "WA"];

function toEngineStateCode(abbr: string): UsStateCode {
  return (MODELED_STATE_CODES as readonly string[]).includes(abbr) ? (abbr as UsStateCode) : "custom";
}

export function generateStaticParams() {
  return US_STATE_TAX_PROFILES.map((s) => ({ state: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const profile = getUsStateProfile(state);
  if (!profile) return { title: "US 1099 Tax Calculator" };
  return {
    title: `${profile.name} 1099 Tax Calculator (${profile.abbr} Self-Employment & Quarterly Tax)`,
    description: `Estimate your ${profile.name} (${profile.abbr}) 2025 & 2026 1099 self-employment tax, federal income tax, state tax, and IRS quarterly payments.`,
    alternates: { canonical: `/tools/us-1099-tax-calculator/${profile.slug}` },
  };
}

export default async function UsState1099TaxPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const profile = getUsStateProfile(state);
  if (!profile) notFound();

  return (
    <ToolLayout
      title={`${profile.name} 1099 Tax Calculator (${profile.abbr})`}
      subtitle={`Pre-configured for ${profile.name} freelancers and independent contractors. ${profile.headlineNote}.`}
      region="us"
      badge={`${profile.name} (${profile.abbr}) 1099 Tax`}
      adSlotPrefix={`us-1099-${profile.slug}`}
      canonicalPath={`/tools/us-1099-tax-calculator/${profile.slug}`}
      guideContent={
        <>
          <h2 className="text-xl font-bold text-slate-900">
            How 1099 Self-Employment Taxes Work in {profile.name}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{profile.stateRulesSummary}</p>
          <p className="text-sm leading-relaxed text-slate-600">{profile.localNote}</p>

          <h3 className="text-base font-bold text-slate-900">
            Compare Other US States
          </h3>
          <div className="flex flex-wrap gap-2">
            {US_STATE_TAX_PROFILES.map((s) => (
              <Link
                key={s.slug}
                href={`/tools/us-1099-tax-calculator/${s.slug}`}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  s.slug === profile.slug
                    ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300"
                }`}
              >
                {s.name} ({s.estStateRate}%)
              </Link>
            ))}
          </div>
        </>
      }
      faqs={[
        {
          question: `Does ${profile.name} charge state income tax on 1099 income?`,
          answer: profile.hasIncomeTax
            ? `Yes. ${profile.name} taxes 1099 self-employment net profit in addition to federal income tax and the 15.3% federal self-employment tax.`
            : `No. ${profile.name} has 0% state personal income tax, though you still pay federal 15.3% self-employment tax and federal income tax.`,
        },
        {
          question: `When are quarterly estimated taxes due in ${profile.name}?`,
          answer:
            "Federal IRS Form 1040-ES quarterly deadlines are April 15, June 15, September 15, and January 15 (shifted to the next business day on weekends/holidays).",
        },
      ]}
    >
      <Us1099TaxCalculator
        initialStateCode={toEngineStateCode(profile.abbr)}
        initialStateTaxRate={profile.estStateRate}
        stateLabel={profile.name}
      />
    </ToolLayout>
  );
}
