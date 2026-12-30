"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/site";
import {
  calculateUs1099Tax,
  type UsFilingStatus,
  type UsStateCode,
  type UsTaxYear,
} from "@/lib/tax-engine";

interface Us1099TaxCalculatorProps {
  initialGross?: number;
  initialStateTaxRate?: number;
  initialStateCode?: UsStateCode;
  stateLabel?: string;
}

export function Us1099TaxCalculator({
  initialGross = 95000,
  initialStateTaxRate = 5,
  initialStateCode = "custom",
  stateLabel,
}: Us1099TaxCalculatorProps = {}) {
  const [taxYear, setTaxYear] = useState<UsTaxYear>("2026");
  const [gross1099, setGross1099] = useState(initialGross);
  const [expenses, setExpenses] = useState(12000);
  const [filingStatus, setFilingStatus] = useState<UsFilingStatus>("single");
  const [stateCode, setStateCode] = useState<UsStateCode>(initialStateCode);
  const [customStateRate, setCustomStateRate] = useState(initialStateTaxRate);
  const [includeQbi, setIncludeQbi] = useState(true);
  const [includeNycLocalTax, setIncludeNycLocalTax] = useState(false);

  const result = calculateUs1099Tax({
    grossIncome: gross1099,
    expenses,
    filingStatus,
    taxYear,
    stateCode,
    customStateRate,
    includeQbi,
    includeNycLocalTax,
  });

  const expensesExceedGross = expenses > gross1099;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">
            {stateLabel ? `${stateLabel} 1099 Income & Deductions` : "1099 Income & Deductions"}
          </h2>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {(["2025", "2026"] as UsTaxYear[]).map((yr) => (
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
              Annual 1099 Gross Income ($)
            </span>
            <input
              type="number"
              min={0}
              step={1000}
              value={gross1099}
              onChange={(e) => setGross1099(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Schedule C Business Expenses ($)
            </span>
            <input
              type="number"
              min={0}
              step={500}
              value={expenses}
              onChange={(e) => setExpenses(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
            {expensesExceedGross && (
              <span className="mt-1 block text-[11px] font-medium text-amber-700">
                Expenses exceed gross income — net taxable profit is floored at $0.
              </span>
            )}
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">Filing Status</span>
            <select
              value={filingStatus}
              onChange={(e) => setFilingStatus(e.target.value as UsFilingStatus)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            >
              <option value="single">Single</option>
              <option value="married">Married Filing Jointly</option>
              <option value="hoh">Head of Household</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">State Tax Model</span>
            <select
              value={stateCode}
              onChange={(e) => setStateCode(e.target.value as UsStateCode)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            >
              <option value="CA">California (Progressive FTB Brackets)</option>
              <option value="NY">New York (Progressive State Brackets)</option>
              <option value="TX">Texas (0% State Income Tax)</option>
              <option value="FL">Florida (0% State Income Tax)</option>
              <option value="WA">Washington (0% State Income Tax)</option>
              <option value="IL">Illinois (4.95% Flat Rate)</option>
              <option value="custom">
                {stateLabel && initialStateCode === "custom"
                  ? `${stateLabel} (Estimated Flat Rate)`
                  : "Other State (Custom Flat Rate)"}
              </option>
            </select>
          </label>
        </div>

        {stateCode === "custom" && (
          <label className="mt-4 block">
            <span className="text-xs font-semibold text-slate-700">
              Custom Effective State Tax Rate ({customStateRate}%)
            </span>
            <input
              type="range"
              min={0}
              max={13}
              step={0.05}
              value={customStateRate}
              onChange={(e) => setCustomStateRate(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-600"
            />
          </label>
        )}

        {stateCode === "NY" && (
          <label className="mt-4 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <input
              type="checkbox"
              checked={includeNycLocalTax}
              onChange={(e) => setIncludeNycLocalTax(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
            />
            <span className="text-xs text-slate-700">
              <strong>Include NYC Local Resident Income Tax</strong> (~3.65% estimate for New
              York City residents)
            </span>
          </label>
        )}

        <label className="mt-4 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <input
            type="checkbox"
            checked={includeQbi}
            onChange={(e) => setIncludeQbi(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
          />
          <span className="text-xs text-slate-700">
            <strong>Apply 20% Section 199A QBI Deduction</strong> (subject to IRS income &amp;
            specified service trade phase-outs)
          </span>
        </label>

        {result.qbiPhaseoutWarning && (
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
            <strong>QBI Phase-Out Notice:</strong> Your taxable income exceeds the {taxYear} IRS
            Section 199A threshold. Specified service businesses (SSTBs like consulting, law,
            health, or financial services) may see a reduced or $0 QBI deduction—consult a CPA.
          </p>
        )}

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Estimated IRS Quarterly Payments (Form 1040-ES)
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
                  {formatCurrency(result.quarterlyPayment, "USD")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Estimated Quarterly Tax ({taxYear})
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              {formatCurrency(result.quarterlyPayment, "USD")}
            </span>
            <span className="text-sm font-medium text-slate-400">/ quarter</span>
          </div>
          <p className="mt-2 text-sm text-slate-300">
            Est. Annual Total Tax:{" "}
            <strong className="text-white">{formatCurrency(result.totalTax, "USD")}</strong> (
            {result.effectiveTaxRate.toFixed(1)}% effective rate)
          </p>

          <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Net Schedule C Profit</span>
              <span className="font-semibold">{formatCurrency(result.netProfit, "USD")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Self-Employment Tax (15.3%)</span>
              <span className="font-semibold text-amber-300">
                {formatCurrency(result.selfEmploymentTax, "USD")}
              </span>
            </div>
            {result.additionalMedicareTax > 0 && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">↳ Includes 0.9% Addl. Medicare Tax</span>
                <span className="text-amber-200">
                  {formatCurrency(result.additionalMedicareTax, "USD")}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Federal Income Tax</span>
              <span className="font-semibold">
                {formatCurrency(result.federalIncomeTax, "USD")}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Estimated State Tax</span>
              <span className="font-semibold">
                {formatCurrency(result.stateIncomeTax, "USD")}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-emerald-400">Estimated Annual Take-Home</span>
              <span className="text-lg font-bold text-emerald-400">
                {formatCurrency(result.takeHomePay, "USD")}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2 rounded-xl bg-slate-800/80 p-3 text-xs leading-relaxed text-slate-300">
          <p>
            Monthly tax reserve:{" "}
            <strong className="text-white">
              {formatCurrency(result.monthlySetAside, "USD")}/month
            </strong>
            . Standard deduction applied:{" "}
            <strong className="text-white">
              {formatCurrency(result.standardDeduction, "USD")}
            </strong>
            .
          </p>
          <p className="text-[11px] text-slate-400">{result.stateMethodNote}</p>
        </div>
      </div>
    </div>
  );
}
