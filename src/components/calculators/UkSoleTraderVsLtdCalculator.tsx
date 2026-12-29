"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/site";
import { calculateUkSoleTraderVsLtd, type UkTaxYear } from "@/lib/tax-engine";

export function UkSoleTraderVsLtdCalculator() {
  const [taxYear, setTaxYear] = useState<UkTaxYear>("2026/27");
  const [annualProfit, setAnnualProfit] = useState(65000);
  const [directorSalary, setDirectorSalary] = useState(12570);
  const [extraLtdAccountancy, setExtraLtdAccountancy] = useState(1200);

  const result = calculateUkSoleTraderVsLtd({
    annualProfit,
    directorSalary,
    extraLtdAccountancy,
    taxYear,
  });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">
            Your Annual Profit &amp; Company Assumptions
          </h2>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {(["2025/26", "2026/27"] as UkTaxYear[]).map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setTaxYear(yr)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  taxYear === yr
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {yr} Tax Year
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Annual Net Profit Before Tax (£)
            </span>
            <input
              type="number"
              min={0}
              step={2500}
              value={annualProfit}
              onChange={(e) => setAnnualProfit(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Ltd Director Salary (£)
            </span>
            <input
              type="number"
              min={0}
              step={500}
              value={directorSalary}
              onChange={(e) => setDirectorSalary(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Typical sole-director salary: £12,570
            </span>
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Extra Ltd Accountancy Cost (£/yr)
            </span>
            <input
              type="number"
              min={0}
              step={100}
              value={extraLtdAccountancy}
              onChange={(e) => setExtraLtdAccountancy(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900"
            />
          </label>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          {taxYear === "2026/27"
            ? "2026/27 model reflects 10.75% basic / 35.75% higher / 39.35% additional dividend tax rates, 15% Employer NI above £5,000, and 19%–25% Corporation Tax."
            : "2025/26 model reflects 8.75% basic / 33.75% higher / 39.35% additional dividend tax rates, 15% Employer NI above £5,000, and 19%–25% Corporation Tax."}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            Option A ({taxYear})
          </span>
          <h3 className="mt-2 text-lg font-bold text-slate-900">UK Sole Trader</h3>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {formatCurrency(result.soleTraderTakeHome, "GBP")}
            <span className="ml-1 text-sm font-medium text-slate-500">est. take-home / yr</span>
          </p>
          <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Income Tax</span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(result.soleTraderIncomeTax, "GBP")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Class 4 National Insurance</span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(result.soleTraderClass4Ni, "GBP")}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2.5">
              <span className="font-semibold text-slate-700">Estimated Total Tax</span>
              <span className="font-bold text-slate-900">
                {formatCurrency(result.soleTraderTotalTax, "GBP")}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm">
          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
            Option B ({taxYear})
          </span>
          <h3 className="mt-2 text-lg font-bold">UK Limited Company (Ltd)</h3>
          <p className="mt-2 text-3xl font-extrabold text-emerald-400">
            {formatCurrency(result.ltdTakeHome, "GBP")}
            <span className="ml-1 text-sm font-medium text-slate-400">est. take-home / yr</span>
          </p>
          <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Corporation Tax (19%–25%)</span>
              <span className="font-semibold">{formatCurrency(result.ltdCorpTax, "GBP")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Employer NI on Salary (15% &gt; £5k)</span>
              <span className="font-semibold">{formatCurrency(result.ltdEmployerNi, "GBP")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Personal Tax (Dividends + Salary)</span>
              <span className="font-semibold">
                {formatCurrency(result.ltdPersonalTax, "GBP")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Extra Accountancy Fees</span>
              <span className="font-semibold">
                {formatCurrency(result.ltdExtraAccountancy, "GBP")}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-2.5">
              <span className="font-semibold text-emerald-400">Estimated Difference</span>
              <span className="font-bold text-emerald-400">
                {result.ltdAdvantage >= 0
                  ? `Ltd saves ~${formatCurrency(result.ltdAdvantage, "GBP")}/yr`
                  : `Sole Trader saves ~${formatCurrency(Math.abs(result.ltdAdvantage), "GBP")}/yr`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
