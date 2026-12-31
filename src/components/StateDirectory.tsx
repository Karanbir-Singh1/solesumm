"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import type { UsStateTaxProfile } from "@/lib/seo-pages";

interface StateDirectoryProps {
  states: UsStateTaxProfile[];
}

export function StateDirectory({ states }: StateDirectoryProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "no-tax" | "income-tax">("all");

  const q = query.trim().toLowerCase();
  const filtered = states.filter((s) => {
    if (filter === "no-tax" && s.hasIncomeTax) return false;
    if (filter === "income-tax" && !s.hasIncomeTax) return false;
    if (!q) return true;
    return s.name.toLowerCase().includes(q) || s.abbr.toLowerCase().includes(q);
  });

  return (
    <div id="state-directory" className="scroll-mt-24 space-y-4">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter states (e.g., California, TX, Florida)..."
            aria-label="Filter US states"
            className="w-full rounded-lg border border-stone-200 bg-[#FAF9F6] py-1.5 pl-8 pr-3 text-xs text-[#0B132B] focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="inline-flex rounded-lg border border-stone-200 bg-[#FAF9F6] p-0.5 text-xs">
          {(
            [
              { id: "all", label: `All (${states.length})` },
              { id: "no-tax", label: "0% Income Tax (9)" },
              { id: "income-tax", label: "State Tax (42)" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`rounded-md px-2.5 py-1 font-semibold transition ${
                filter === t.id ? "bg-[#0B132B] text-white" : "text-slate-600 hover:text-[#0B132B]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {filtered.map((s) => (
          <Link
            key={s.slug}
            href={`/tools/us-1099-tax-calculator/${s.slug}`}
            prefetch={false}
            className="flex items-center justify-between rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50/60 hover:text-emerald-900"
          >
            <span className="truncate">{s.name}</span>
            <span
              className={`ml-2 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                s.hasIncomeTax
                  ? "bg-stone-200/80 text-slate-700"
                  : "bg-emerald-100 text-emerald-800"
              }`}
            >
              {s.hasIncomeTax ? `${s.estStateRate}%` : "0%"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
