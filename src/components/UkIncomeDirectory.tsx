"use client";

import Link from "next/link";
import { useState } from "react";
import type { UkIncomeProfile } from "@/lib/seo-pages";

interface UkIncomeDirectoryProps {
  profiles: UkIncomeProfile[];
}

export function UkIncomeDirectory({ profiles }: UkIncomeDirectoryProps) {
  const [band, setBand] = useState<"all" | "basic" | "higher" | "taper">("all");

  const filtered = profiles.filter((p) => {
    if (band === "basic") return p.profit <= 50000;
    if (band === "higher") return p.profit > 50000 && p.profit < 100000;
    if (band === "taper") return p.profit >= 100000;
    return true;
  });

  return (
    <div id="uk-income-directory" className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: "all", label: `All (${profiles.length})` },
            { id: "basic", label: "Basic Rate (£20k–£50k)" },
            { id: "higher", label: "Higher Rate (£55k–£90k)" },
            { id: "taper", label: "£100k+ Taper & 45%" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setBand(t.id)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
              band === t.id
                ? "border-[#0B132B] bg-[#0B132B] text-white"
                : "border-stone-200 bg-[#FAF9F6] text-slate-700 hover:border-emerald-400"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {filtered.map((p) => (
          <Link
            key={p.slug}
            href={`/tools/uk-self-assessment-calculator/${p.slug}`}
            prefetch={false}
            className="flex items-center justify-between rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50/60 hover:text-emerald-900"
          >
            <span>{p.label} Profit</span>
            <span className="rounded bg-stone-200/70 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
              {p.profit <= 50000 ? "20%" : p.profit < 100000 ? "40%" : "60%/45%"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
