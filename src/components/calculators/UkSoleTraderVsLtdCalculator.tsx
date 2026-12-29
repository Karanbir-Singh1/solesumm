"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/site";

function calcCorpTax(profit: number): number {
  if (profit <= 0) return 0;
  if (profit <= 50000) return profit * 0.19;
  if (profit >= 250000) return profit * 0.25;
  // Marginal relief between £50,000 and £250,000 (effective 26.5% marginal rate)
  return 50000 * 0.19 + (profit - 50000) * 0.265;
}

function calcSoleTraderTaxAndNi(profit: number): { incomeTax: number; class4Ni: number; total: number } {
  const allowanceReduction = profit > 100000 ? Math.min(12570, (profit - 100000) / 2) : 0;
  const pa = Math.max(0, 12570 - allowanceReduction);
  const taxable = Math.max(0, profit - pa);
  const basicLimit = 37700;
  const higherLimit = 125140 - pa;

  const incomeTax =
    Math.min(taxable, basicLimit) * 0.2 +
    Math.max(0, Math.min(taxable, higherLimit) - basicLimit) * 0.4 +
    Math.max(0, taxable - higherLimit) * 0.45;

  const class4Ni =
    Math.max(0, Math.min(profit, 50270) - 12570) * 0.06 +
    Math.max(0, profit - 50270) * 0.02;

  return { incomeTax, class4Ni, total: incomeTax + class4Ni };
}

export function UkSoleTraderVsLtdCalculator() {
  const [annualProfit, setAnnualProfit] = useState(65000);
  const [directorSalary, setDirectorSalary] = useState(12570);
  const [extraLtdAccountancy, setExtraLtdAccountancy] = useState(1200);

  const safeProfit = Math.max(0, annualProfit);

  // Sole Trader
  const st = calcSoleTraderTaxAndNi(safeProfit);
  const stTakeHome = Math.max(0, safeProfit - st.total);

  // Limited Company (salary + all remaining profit paid as dividends)
  const salaryPaid = Math.min(safeProfit, Math.max(0, directorSalary));
  // Employer NI above £5,000 secondary threshold (15% from April 2025)
  const employerNi = Math.max(0, salaryPaid - 5000) * 0.15;
  const companyProfitBeforeTax = Math.max(0, safeProfit - salaryPaid - employerNi - extraLtdAccountancy);
  const corpTax = calcCorpTax(companyProfitBeforeTax);
  const dividendsAvailable = Math.max(0, companyProfitBeforeTax - corpTax);

  // Personal tax on director salary + dividends
  const totalPersonalIncome = salaryPaid + dividendsAvailable;
  const paReduction =
    totalPersonalIncome > 100000 ? Math.min(12570, (totalPersonalIncome - 100000) / 2) : 0;
  const pa = Math.max(0, 12570 - paReduction);

  const taxableSalary = Math.max(0, salaryPaid - pa);
  const salaryIncomeTax = taxableSalary * 0.2;
  const unusedPa = Math.max(0, pa - salaryPaid);
  const taxableDividendsAfterPa = Math.max(0, dividendsAvailable - unusedPa);
  // £500 dividend allowance
  const taxableDividends = Math.max(0, taxableDividendsAfterPa - 500);

  const remainingBasicBand = Math.max(0, 50270 - Math.max(salaryPaid, pa) - 500);
  const basicDividends = Math.min(taxableDividends, remainingBasicBand);
  const higherDividends = Math.max(0, taxableDividends - basicDividends);
  const dividendTax = basicDividends * 0.0875 + higherDividends * 0.3375;

  const ltdTotalTaxAndCosts = employerNi + corpTax + salaryIncomeTax + dividendTax + extraLtdAccountancy;
  const ltdTakeHome = Math.max(0, safeProfit - ltdTotalTaxAndCosts);
  const ltdAdvantage = ltdTakeHome - stTakeHome;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="mb-4 text-lg font-bold text-slate-900">
          Your Annual Profit &amp; Company Assumptions
        </h2>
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
              onChange={(e) => setAnnualProfit(Number(e.target.value) || 0)}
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
              onChange={(e) => setDirectorSalary(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Typical tax-efficient salary: £12,570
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
              onChange={(e) => setExtraLtdAccountancy(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900"
            />
          </label>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            Option A
          </span>
          <h3 className="mt-2 text-lg font-bold text-slate-900">UK Sole Trader</h3>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {formatCurrency(stTakeHome, "GBP")}
            <span className="ml-1 text-sm font-medium text-slate-500">take-home / yr</span>
          </p>
          <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Income Tax</span>
              <span className="font-semibold text-slate-900">{formatCurrency(st.incomeTax, "GBP")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Class 4 National Insurance</span>
              <span className="font-semibold text-slate-900">{formatCurrency(st.class4Ni, "GBP")}</span>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2.5">
              <span className="font-semibold text-slate-700">Total Tax Bill</span>
              <span className="font-bold text-slate-900">{formatCurrency(st.total, "GBP")}</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm">
          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
            Option B
          </span>
          <h3 className="mt-2 text-lg font-bold">UK Limited Company (Ltd)</h3>
          <p className="mt-2 text-3xl font-extrabold text-emerald-400">
            {formatCurrency(ltdTakeHome, "GBP")}
            <span className="ml-1 text-sm font-medium text-slate-400">take-home / yr</span>
          </p>
          <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Corporation Tax (19%–25%)</span>
              <span className="font-semibold">{formatCurrency(corpTax, "GBP")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Employer NI on Salary</span>
              <span className="font-semibold">{formatCurrency(employerNi, "GBP")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Dividend &amp; Salary Tax</span>
              <span className="font-semibold">
                {formatCurrency(dividendTax + salaryIncomeTax, "GBP")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Extra Accountancy Fees</span>
              <span className="font-semibold">{formatCurrency(extraLtdAccountancy, "GBP")}</span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-2.5">
              <span className="font-semibold text-emerald-400">Net Difference</span>
              <span className="font-bold text-emerald-400">
                {ltdAdvantage >= 0
                  ? `Ltd saves ${formatCurrency(ltdAdvantage, "GBP")}/yr`
                  : `Sole Trader saves ${formatCurrency(Math.abs(ltdAdvantage), "GBP")}/yr`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
