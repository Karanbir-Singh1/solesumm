"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/site";
import { clampNonNegative, clampRange } from "@/lib/tax-engine";

export function FreelanceRateCalculator() {
  const [currency, setCurrency] = useState<"USD" | "GBP">("USD");
  const [targetNetIncome, setTargetNetIncome] = useState(85000);
  const [annualExpenses, setAnnualExpenses] = useState(8000);
  const [taxRate, setTaxRate] = useState(28);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(28);
  const [weeksOffPerYear, setWeeksOffPerYear] = useState(4);
  const [profitBuffer, setProfitBuffer] = useState(10);

  const safeTargetNet = clampNonNegative(targetNetIncome);
  const safeExpenses = clampNonNegative(annualExpenses);
  const safeTaxRate = clampRange(taxRate, 0, 70) / 100;
  const workingWeeks = Math.max(1, 52 - clampRange(weeksOffPerYear, 0, 51));
  const annualBillableHours = Math.max(1, workingWeeks * clampRange(billableHoursPerWeek, 1, 80));

  // Gross revenue required so that (Gross - Expenses) * (1 - TaxRate) = TargetNetIncome
  const preTaxProfitNeeded = safeTargetNet / (1 - safeTaxRate);
  const baseRevenueNeeded = preTaxProfitNeeded + safeExpenses;
  const totalRevenueTarget = baseRevenueNeeded * (1 + clampRange(profitBuffer, 0, 100) / 100);

  const hourlyRate = totalRevenueTarget / annualBillableHours;
  const dayRate = hourlyRate * 8;
  const weeklyRevenue = totalRevenueTarget / workingWeeks;
  const monthlyRevenue = totalRevenueTarget / 12;
  const estimatedTaxSetAside = (totalRevenueTarget - safeExpenses) * safeTaxRate;

  const symbol = currency === "USD" ? "$" : "£";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Your Income &amp; Schedule</h2>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => {
                setCurrency("USD");
                if (targetNetIncome === 55000) setTargetNetIncome(85000);
              }}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                currency === "USD"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              US ($)
            </button>
            <button
              type="button"
              onClick={() => {
                setCurrency("GBP");
                if (targetNetIncome === 85000) setTargetNetIncome(55000);
              }}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                currency === "GBP"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              UK (£)
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Target Annual Take-Home ({symbol})
            </span>
            <input
              type="number"
              min={0}
              step={1000}
              value={targetNetIncome}
              onChange={(e) => setTargetNetIncome(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Annual Business Expenses ({symbol})
            </span>
            <input
              type="number"
              min={0}
              step={500}
              value={annualExpenses}
              onChange={(e) => setAnnualExpenses(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Software, laptop, insurance, coworking, accounting
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Estimated Effective Tax Rate ({taxRate}%)
            </span>
            <input
              type="range"
              min={10}
              max={50}
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="mt-2.5 w-full accent-emerald-600"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Typical US 1099 / UK Sole Trader range: 25%–35%
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Billable Hours per Week ({billableHoursPerWeek} hrs)
            </span>
            <input
              type="range"
              min={10}
              max={45}
              value={billableHoursPerWeek}
              onChange={(e) => setBillableHoursPerWeek(Number(e.target.value))}
              className="mt-2.5 w-full accent-emerald-600"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Remember admin, sales &amp; invoicing are unbilled
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Unpaid Weeks Off / Year ({weeksOffPerYear} wks)
            </span>
            <input
              type="range"
              min={0}
              max={16}
              value={weeksOffPerYear}
              onChange={(e) => setWeeksOffPerYear(Number(e.target.value))}
              className="mt-2.5 w-full accent-emerald-600"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Holidays, sick days &amp; quiet client gaps ({workingWeeks} working weeks)
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Safety / Profit Buffer ({profitBuffer}%)
            </span>
            <input
              type="range"
              min={0}
              max={30}
              value={profitBuffer}
              onChange={(e) => setProfitBuffer(Number(e.target.value))}
              className="mt-2.5 w-full accent-emerald-600"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Covers scope creep, late payers &amp; savings
            </span>
          </label>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Recommended Minimum Rate
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              {formatCurrency(hourlyRate, currency)}
            </span>
            <span className="text-sm font-medium text-slate-400">/ hour</span>
          </div>
          <p className="mt-2 text-sm text-slate-300">
            Day rate (8 hrs):{" "}
            <strong className="text-white">{formatCurrency(dayRate, currency)} / day</strong>
          </p>

          <div className="mt-6 space-y-3 border-t border-slate-800 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Annual Billable Hours</span>
              <span className="font-semibold">{annualBillableHours.toLocaleString()} hrs</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Required Gross Revenue</span>
              <span className="font-semibold">
                {formatCurrency(totalRevenueTarget, currency)} / yr
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Monthly Revenue Goal</span>
              <span className="font-semibold">
                {formatCurrency(monthlyRevenue, currency)} / mo
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Weekly Revenue Goal</span>
              <span className="font-semibold">
                {formatCurrency(weeklyRevenue, currency)} / wk
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-emerald-400">Est. Annual Tax Set-Aside</span>
              <span className="font-semibold text-emerald-400">
                {formatCurrency(estimatedTaxSetAside, currency)}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-6 rounded-xl bg-slate-800/80 p-3 text-xs leading-relaxed text-slate-300">
          Tip: If you quote fixed-price projects, multiply your estimated hours by{" "}
          <strong className="text-white">{formatCurrency(hourlyRate, currency)}</strong> and
          add 15–20% for revisions and communication.
        </p>
      </div>
    </div>
  );
}
