"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/site";

type FilingStatus = "single" | "married";

// 2026 projected federal brackets & standard deductions (illustrative planning model)
const STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 15000,
  married: 30000,
};

const BRACKETS: Record<FilingStatus, Array<{ upTo: number; rate: number }>> = {
  single: [
    { upTo: 11925, rate: 0.1 },
    { upTo: 48475, rate: 0.12 },
    { upTo: 103350, rate: 0.22 },
    { upTo: 197300, rate: 0.24 },
    { upTo: 250525, rate: 0.32 },
    { upTo: 626350, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  married: [
    { upTo: 23850, rate: 0.1 },
    { upTo: 96950, rate: 0.12 },
    { upTo: 206700, rate: 0.22 },
    { upTo: 394600, rate: 0.24 },
    { upTo: 501050, rate: 0.32 },
    { upTo: 751600, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
};

function calcFederalIncomeTax(taxableIncome: number, status: FilingStatus): number {
  let remaining = Math.max(0, taxableIncome);
  let prev = 0;
  let tax = 0;
  for (const bracket of BRACKETS[status]) {
    if (remaining <= 0) break;
    const span = Math.min(remaining, bracket.upTo - prev);
    tax += span * bracket.rate;
    remaining -= span;
    prev = bracket.upTo;
  }
  return tax;
}

interface Us1099TaxCalculatorProps {
  initialGross?: number;
  initialStateTaxRate?: number;
  stateLabel?: string;
}

export function Us1099TaxCalculator({
  initialGross = 95000,
  initialStateTaxRate = 5,
  stateLabel,
}: Us1099TaxCalculatorProps = {}) {
  const [gross1099, setGross1099] = useState(initialGross);
  const [expenses, setExpenses] = useState(12000);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");
  const [stateTaxRate, setStateTaxRate] = useState(initialStateTaxRate);
  const [includeQbi, setIncludeQbi] = useState(true);

  const netProfit = Math.max(0, gross1099 - expenses);

  // IRS Self-Employment Tax: 92.35% of net earnings subject to 15.3% (12.4% SS up to wage base + 2.9% Medicare)
  const seTaxableEarnings = netProfit * 0.9235;
  const ssWageBase = 176100;
  const socialSecurityTax = Math.min(seTaxableEarnings, ssWageBase) * 0.124;
  const medicareTax = seTaxableEarnings * 0.029;
  const selfEmploymentTax = socialSecurityTax + medicareTax;

  // Deductible half of SE tax
  const halfSeDeduction = selfEmploymentTax * 0.5;
  const agi = Math.max(0, netProfit - halfSeDeduction);
  const stdDeduction = STANDARD_DEDUCTION[filingStatus];
  const preQbiTaxable = Math.max(0, agi - stdDeduction);
  const qbiDeduction = includeQbi ? Math.min(netProfit * 0.2, preQbiTaxable * 0.2) : 0;
  const federalTaxableIncome = Math.max(0, preQbiTaxable - qbiDeduction);

  const federalIncomeTax = calcFederalIncomeTax(federalTaxableIncome, filingStatus);
  const stateIncomeTax = Math.max(0, agi * (Math.max(0, stateTaxRate) / 100));

  const totalTax = selfEmploymentTax + federalIncomeTax + stateIncomeTax;
  const quarterlyPayment = totalTax / 4;
  const takeHomePay = Math.max(0, netProfit - totalTax);
  const effectiveRate = netProfit > 0 ? (totalTax / netProfit) * 100 : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
        <h2 className="mb-5 text-lg font-bold text-slate-900">1099 Income &amp; Deductions</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Annual 1099 Gross Income ($)
            </span>
            <input
              type="number"
              min={0}
              step={1000}
              value={gross1099}
              onChange={(e) => setGross1099(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Business Expenses / Schedule C ($)
            </span>
            <input
              type="number"
              min={0}
              step={500}
              value={expenses}
              onChange={(e) => setExpenses(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">Filing Status</span>
            <select
              value={filingStatus}
              onChange={(e) => setFilingStatus(e.target.value as FilingStatus)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            >
              <option value="single">Single</option>
              <option value="married">Married Filing Jointly</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              {stateLabel ? `${stateLabel} State Tax Rate` : "Est. State Income Tax Rate"} (
              {stateTaxRate}%)
            </span>
            <input
              type="range"
              min={0}
              max={13}
              step={0.5}
              value={stateTaxRate}
              onChange={(e) => setStateTaxRate(Number(e.target.value))}
              className="mt-2.5 w-full accent-emerald-600"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Set 0% for TX, FL, WA, NV, TN, WY, SD, AK
            </span>
          </label>
        </div>

        <label className="mt-5 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <input
            type="checkbox"
            checked={includeQbi}
            onChange={(e) => setIncludeQbi(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
          />
          <span className="text-xs text-slate-700">
            <strong>Apply 20% QBI Deduction</strong> (Qualified Business Income deduction for
            eligible sole proprietors &amp; single-member LLCs)
          </span>
        </label>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            IRS Quarterly Estimated Tax Deadlines
          </h3>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            {[
              { q: "Q1", due: "Apr 15" },
              { q: "Q2", due: "Jun 15" },
              { q: "Q3", due: "Sep 15" },
              { q: "Q4", due: "Jan 15" },
            ].map((item) => (
              <div key={item.q} className="rounded-lg bg-white p-2.5 text-center shadow-2xs">
                <div className="font-bold text-slate-900">{item.q}</div>
                <div className="text-slate-500">{item.due}</div>
                <div className="mt-1 font-semibold text-emerald-700">
                  {formatCurrency(quarterlyPayment, "USD")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Estimated Quarterly Tax Payment
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              {formatCurrency(quarterlyPayment, "USD")}
            </span>
            <span className="text-sm font-medium text-slate-400">/ quarter</span>
          </div>
          <p className="mt-2 text-sm text-slate-300">
            Total Annual Tax:{" "}
            <strong className="text-white">{formatCurrency(totalTax, "USD")}</strong> (
            {effectiveRate.toFixed(1)}% effective rate)
          </p>

          <div className="mt-6 space-y-3 border-t border-slate-800 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Net Schedule C Profit</span>
              <span className="font-semibold">{formatCurrency(netProfit, "USD")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Self-Employment Tax (15.3%)</span>
              <span className="font-semibold text-amber-300">
                {formatCurrency(selfEmploymentTax, "USD")}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Federal Income Tax</span>
              <span className="font-semibold">{formatCurrency(federalIncomeTax, "USD")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Estimated State Tax</span>
              <span className="font-semibold">{formatCurrency(stateIncomeTax, "USD")}</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-emerald-400">Estimated Annual Take-Home</span>
              <span className="text-lg font-bold text-emerald-400">
                {formatCurrency(takeHomePay, "USD")}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-6 rounded-xl bg-slate-800/80 p-3 text-xs leading-relaxed text-slate-300">
          Set aside{" "}
          <strong className="text-white">{formatCurrency(totalTax / 12, "USD")}/month</strong>{" "}
          in a separate high-yield tax savings account so IRS quarterly deadlines never catch
          you off guard.
        </p>
      </div>
    </div>
  );
}
