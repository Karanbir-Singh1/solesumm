"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/site";
import { calculateUkDividendTax, type UkTaxYear } from "@/lib/tax-engine";

const PRESETS = [
  { label: "Basic Rate Cap (£50,270)", salary: 12570, dividends: 37700 },
  { label: "£75k Director Package", salary: 12570, dividends: 62430 },
  { label: "£100k Taper Edge", salary: 12570, dividends: 87430 },
  { label: "Dividends Only (£40k)", salary: 0, dividends: 40000 },
];

export function UkDividendTaxCalculator() {
  const [taxYear, setTaxYear] = useState<UkTaxYear>("2026/27");
  const [salary, setSalary] = useState(12570);
  const [dividends, setDividends] = useState(37700);

  const result = calculateUkDividendTax({ salary, dividends, taxYear });
  const prevYearResult = calculateUkDividendTax({
    salary,
    dividends,
    taxYear: taxYear === "2026/27" ? "2025/26" : "2026/27",
  });
  const yearDiff = result.dividendTax - prevYearResult.dividendTax;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">
            Salary &amp; Dividend Income ({taxYear})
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

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Annual Salary / Other Taxable Income (£)
            </span>
            <input
              type="number"
              min={0}
              step={500}
              value={salary}
              onChange={(e) => setSalary(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Standard sole-director salary: £12,570
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Annual Dividend Income (£)
            </span>
            <input
              type="number"
              min={0}
              step={1000}
              value={dividends}
              onChange={(e) => setDividends(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Includes £500 tax-free Dividend Allowance
            </span>
          </label>
        </div>

        <div className="mt-5">
          <span className="block text-xs font-semibold text-slate-700">Quick Director Presets</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setSalary(p.salary);
                  setDividends(p.dividends);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Dividend Tax Band Breakdown ({taxYear})
          </h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Tax-Free Dividend Allowance (0%)</span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(result.dividendAllowanceUsed, "GBP")} → £0
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">
                Basic Rate ({(result.rates.basic * 100).toFixed(2)}%)
              </span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(result.basicRateDividends, "GBP")} →{" "}
                {formatCurrency(result.basicRateDividendTax, "GBP")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">
                Higher Rate ({(result.rates.higher * 100).toFixed(2)}%)
              </span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(result.higherRateDividends, "GBP")} →{" "}
                {formatCurrency(result.higherRateDividendTax, "GBP")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">
                Additional Rate ({(result.rates.additional * 100).toFixed(2)}%)
              </span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(result.additionalRateDividends, "GBP")} →{" "}
                {formatCurrency(result.additionalRateDividendTax, "GBP")}
              </span>
            </div>
          </div>
        </div>

        {result.totalIncome > 100000 && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
            <strong>Personal Allowance Taper Active:</strong> Your total income exceeds £100,000,
            reducing your Personal Allowance to{" "}
            <strong>{formatCurrency(result.personalAllowance, "GBP")}</strong>.
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Estimated Dividend Tax ({taxYear})
        </p>
        <p className="mt-2 text-4xl font-extrabold tracking-tight">
          {formatCurrency(result.dividendTax, "GBP")}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Effective dividend tax rate: {result.effectiveDividendTaxRate.toFixed(1)}%
          {taxYear === "2026/27" && yearDiff > 0
            ? ` (+${formatCurrency(yearDiff, "GBP")} vs 2025/26)`
            : ""}
        </p>

        <div className="mt-6 space-y-3 border-t border-slate-800 pt-5 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-400">Total Gross Income</span>
            <span className="font-semibold">{formatCurrency(result.totalIncome, "GBP")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Personal Allowance</span>
            <span className="font-semibold">
              {formatCurrency(result.personalAllowance, "GBP")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Salary Income Tax</span>
            <span className="font-semibold">{formatCurrency(result.salaryIncomeTax, "GBP")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Employee Class 1 NI</span>
            <span className="font-semibold">{formatCurrency(result.employeeNi, "GBP")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Dividend Tax</span>
            <span className="font-semibold text-amber-300">
              {formatCurrency(result.dividendTax, "GBP")}
            </span>
          </div>
          <div className="flex justify-between border-t border-slate-800 pt-3">
            <span className="text-slate-300 font-semibold">Total Personal Tax</span>
            <span className="font-bold text-white">
              {formatCurrency(result.totalTax, "GBP")} ({result.effectiveTotalTaxRate.toFixed(1)}%)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-400 font-semibold">Net Take-Home Pay</span>
            <span className="text-lg font-extrabold text-emerald-400">
              {formatCurrency(result.takeHomePay, "GBP")}
            </span>
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>Monthly Net Take-Home</span>
            <span>{formatCurrency(result.takeHomePay / 12, "GBP")} / mo</span>
          </div>
        </div>
      </div>
    </div>
  );
}
