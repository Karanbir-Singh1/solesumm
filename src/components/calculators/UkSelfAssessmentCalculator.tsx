"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/site";
import {
  calculateUkSelfAssessment,
  type UkStudentLoanPlan,
  type UkTaxYear,
} from "@/lib/tax-engine";

interface UkSelfAssessmentCalculatorProps {
  initialTurnover?: number;
  initialExpenses?: number;
}

export function UkSelfAssessmentCalculator({
  initialTurnover = 65000,
  initialExpenses = 7500,
}: UkSelfAssessmentCalculatorProps = {}) {
  const [taxYear, setTaxYear] = useState<UkTaxYear>("2026/27");
  const [grossTurnover, setGrossTurnover] = useState(initialTurnover);
  const [allowableExpenses, setAllowableExpenses] = useState(initialExpenses);
  const [pensionContribution, setPensionContribution] = useState(3000);
  const [studentLoanPlan, setStudentLoanPlan] = useState<UkStudentLoanPlan>("none");

  const result = calculateUkSelfAssessment({
    grossTurnover,
    allowableExpenses,
    pensionContribution,
    studentLoanPlan,
    taxYear,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">
            UK Sole Trader Profit &amp; Reliefs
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
              Annual Gross Turnover (£)
            </span>
            <input
              type="number"
              min={0}
              step={1000}
              value={grossTurnover}
              onChange={(e) => setGrossTurnover(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Allowable Business Expenses (£)
            </span>
            <input
              type="number"
              min={0}
              step={500}
              value={allowableExpenses}
              onChange={(e) => setAllowableExpenses(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Gross Personal Pension Contributions (£)
            </span>
            <input
              type="number"
              min={0}
              step={500}
              value={pensionContribution}
              onChange={(e) => setPensionContribution(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Extends your Basic Rate band &amp; reduces adjusted net income
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">Student Loan Plan</span>
            <select
              value={studentLoanPlan}
              onChange={(e) => setStudentLoanPlan(e.target.value as UkStudentLoanPlan)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            >
              <option value="none">No Student Loan</option>
              <option value="plan1">Plan 1 (9%)</option>
              <option value="plan2">Plan 2 (9%)</option>
              <option value="plan4">Plan 4 — Scotland (9%)</option>
              <option value="plan5">Plan 5 (9%)</option>
              <option value="postgrad">Postgraduate Loan (6%)</option>
            </select>
          </label>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            HMRC Payment on Account Estimate
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            When your Income Tax + Class 4 NI exceeds £1,000, HMRC collects two advance Payments
            on Account toward the following tax year (Student Loan repayments are excluded from
            POA):
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
            <div className="rounded-lg bg-white p-3 shadow-2xs">
              <div className="text-slate-500">31 Jan POA (50%)</div>
              <div className="mt-0.5 text-base font-bold text-slate-900">
                {formatCurrency(result.paymentOnAccountEach, "GBP")}
              </div>
            </div>
            <div className="rounded-lg bg-white p-3 shadow-2xs">
              <div className="text-slate-500">31 Jul POA (50%)</div>
              <div className="mt-0.5 text-base font-bold text-slate-900">
                {formatCurrency(result.paymentOnAccountEach, "GBP")}
              </div>
            </div>
            <div className="col-span-2 rounded-lg bg-amber-50 p-3 shadow-2xs sm:col-span-1">
              <div className="text-amber-900">1st Year 31 Jan Total</div>
              <div className="mt-0.5 text-base font-bold text-amber-950">
                {formatCurrency(result.firstYearJanTotal, "GBP")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Estimated HMRC Tax &amp; NI ({taxYear})
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              {formatCurrency(result.totalBill, "GBP")}
            </span>
            <span className="text-sm font-medium text-slate-400">/ year</span>
          </div>
          <p className="mt-2 text-sm text-slate-300">
            Effective Rate:{" "}
            <strong className="text-white">{result.effectiveTaxRate.toFixed(1)}%</strong> of net
            profit (England, Wales &amp; NI rates)
          </p>

          <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Taxable Net Profit</span>
              <span className="font-semibold">{formatCurrency(result.netProfit, "GBP")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Personal Allowance</span>
              <span className="font-semibold">
                {formatCurrency(result.personalAllowance, "GBP")}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">UK Income Tax</span>
              <span className="font-semibold">{formatCurrency(result.incomeTax, "GBP")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Class 4 National Insurance</span>
              <span className="font-semibold text-amber-300">
                {formatCurrency(result.class4Ni, "GBP")}
              </span>
            </div>
            {result.studentLoan > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Student Loan Repayment</span>
                <span className="font-semibold">
                  {formatCurrency(result.studentLoan, "GBP")}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-emerald-400">Estimated Annual Take-Home</span>
              <span className="text-lg font-bold text-emerald-400">
                {formatCurrency(result.takeHomePay, "GBP")}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-6 rounded-xl bg-slate-800/80 p-3 text-xs leading-relaxed text-slate-300">
          Monthly tax reserve:{" "}
          <strong className="text-white">
            {formatCurrency(result.monthlySetAside, "GBP")}/month
          </strong>
          . Scottish residents pay separate Scottish Income Tax bands.
        </p>
      </div>
    </div>
  );
}
