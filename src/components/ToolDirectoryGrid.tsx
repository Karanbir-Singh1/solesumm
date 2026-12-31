"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import type { Region, ToolMeta } from "@/lib/site";

interface ToolDirectoryGridProps {
  tools: ToolMeta[];
}

const REGION_TABS: Array<{ id: "all" | Region; label: string }> = [
  { id: "all", label: "All Regions" },
  { id: "us", label: "US ($)" },
  { id: "uk", label: "UK (£)" },
  { id: "both", label: "US & UK Global" },
];

const CATEGORIES: Array<"All" | ToolMeta["category"]> = [
  "All",
  "Tax",
  "Pricing",
  "Comparison",
  "Billing",
];

export function ToolDirectoryGrid({ tools }: ToolDirectoryGridProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<"all" | Region>("all");
  const [category, setCategory] = useState<"All" | ToolMeta["category"]>("All");

  const normalized = query.trim().toLowerCase();
  const filtered = tools.filter((tool) => {
    if (region !== "all" && tool.region !== region && !(region !== "both" && tool.region === "both")) {
      return false;
    }
    if (category !== "All" && tool.category !== category) return false;
    if (!normalized) return true;
    return (
      tool.title.toLowerCase().includes(normalized) ||
      tool.shortTitle.toLowerCase().includes(normalized) ||
      tool.description.toLowerCase().includes(normalized) ||
      tool.category.toLowerCase().includes(normalized) ||
      tool.badge.toLowerCase().includes(normalized)
    );
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators (e.g., 1099, dividend, VAT, day rate, invoice)..."
            aria-label="Search calculators"
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] py-2 pl-9 pr-3 text-sm text-[#0B132B] placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1">
            {REGION_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRegion(tab.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  region === tab.id
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0B132B]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  category === cat
                    ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                    : "border-stone-200 bg-white text-slate-600 hover:border-stone-300 hover:text-[#0B132B]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs font-medium text-slate-500">
        Showing {filtered.length} of {tools.length} calculators
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-200/80 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-[#0B132B]">
            No calculators match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setRegion("all");
              setCategory("All");
            }}
            className="mt-3 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
            >
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                    {tool.badge}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {tool.category}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0B132B] group-hover:text-emerald-700">
                  {tool.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tool.description}</p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                Open calculator
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
