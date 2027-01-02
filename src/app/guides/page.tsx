import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { GUIDES } from "@/lib/guides";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "US & UK Freelancer Tax & Money Guides",
  description:
    "Plain-English guides covering US 1099 quarterly taxes, UK Self-Assessment, Sole Trader vs Limited Company, deductions, and freelance pricing.",
  path: "/guides",
});

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-8 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          <BookOpen className="h-3.5 w-3.5" />
          US &amp; UK Playbooks
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Freelancer &amp; Contractor Money Guides
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Clear, practical articles on US 1099 taxes, UK Self-Assessment, deductible expenses,
          and setting profitable freelance rates.
        </p>
      </header>

      <AdSlot slotId="guides-index-top" format="horizontal" className="mb-8" />

      <div className="grid gap-6 md:grid-cols-2">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-300 hover:shadow-md"
          >
            <div>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                  {guide.badge}
                </span>
                <span className="text-slate-400">{guide.readTime}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.description}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              Read guide <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
