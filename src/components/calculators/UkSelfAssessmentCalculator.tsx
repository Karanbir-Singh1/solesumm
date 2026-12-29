"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/site";

interface UkSelfAssessmentCalculatorProps {
  initialTurnover?: number;
  initialExpenses?: number;
}

export function UkSelfAssessmentCalculator({
  initialTurnover = 65000,
  initialExpenses = 7500,
}: UkSelfAssessmentCalculatorProps = {}) {
  const [grossTurnover, setGrossTurnover] = useState(initialTurnover);
  const [allowableExpenses, setAllowableExpenses] = useState(initialExpenses);
  const [pensionContribution, setPensionContribution] = useState(3000);
  const [studentLoanPlan, setStudentLoanPlan] = useState<"none" | "plan1" | "plan2" | "plan4">(
    "none"
  );

  const netProfit = Math.max(0, grossTurnover - allowableExpenses);
  const adjustedNetIncome = Math.max(0, netProfit - pensionContribution);

  // UK Personal Allowance £12,570 — tapers by £1 for every £2 over £100,000
  const allowanceReduction =
    adjustedNetIncome > 100000 ? Math.min(12570, (adjustedNetIncome - 100000) / 2) : 0;
  const personalAllowance = Math.max(0, 12570 - allowanceReduction);

  // England, Wales & NI Income Tax bands (2025/26 & 2026/27 frozen thresholds)
  const taxableIncome = Math.max(0, adjustedNetIncome - personalAllowance);
  const basicBandLimit = 37700; // up to £50,270 with full PA
  const higherBandLimit = 125140 - personalAllowance;

  const basicRateTax = Math.min(taxableIncome, basicBandLimit) * 0.2;
  const higherRateTax =
    Math.max(0, Math.min(taxableIncome, higherBandLimit) - basicBandLimit) * 0.4;
  const additionalRateTax = Math.max(0, taxableIncome - higherBandLimit) * 0.45;
  const incomeTax = basicRateTax + higherRateTax + additionalRateTax;

  // Class 4 National Insurance: 6% between £12,570 and £50,270, 2% above £50,270
  const class4Main = Math.max(0, Math.min(netProfit, 50270) - 12570) * 0.06;
  const class4Upper = Math.max(0, netProfit - 50270) * 0.02;
  const class4Ni = class4Main + class4Upper;

  // Student Loan thresholds (illustrative 2025/26)
  const slThresholds: Record<typeof studentLoanPlan, number> = {
    none: Infinity,
    plan1: 26065,
    plan2: 28470,
    plan4: 32745,
  };
  const studentLoan =
    studentLoanPlan === "none"
      ? 0
      : Math.max(0, netProfit - slThresholds[studentLoanPlan]) * 0.09;

  const totalBill = incomeTax + class4Ni + studentLoan;
  const paymentOnAccountEach = totalBill > 1000 ? totalBill * 0.5 : 0;
  const takeHomePay = Math.max(0, netProfit - pensionContribution - totalBill);
  const effectiveRate = netProfit > 0 ? (totalBill / netProfit) * 100 : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
        <h2 className="mb-5 text-lg font-bold text-slate-900">
          UK Sole Trader Profit &amp; Reliefs
        </h2>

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
              onChange={(e) => setGrossTurnover(Number(e.target.value) || 0)}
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
              onChange={(e) => setAllowableExpenses(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Annual Pension Contributions (£)
            </span>
            <input
              type="number"
              min={0}
              step={500}
              value={pensionContribution}
              onChange={(e) => setPensionContribution(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">Student Loan Plan</span>
            <select
              value={studentLoanPlan}
              onChange={(e) =>
                setStudentLoanPlan(e.target.value as "none" | "plan1" | "plan2" | "plan4")
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            >
              <option value="none">No Student Loan</option>
              <option value="plan1">Plan 1</option>
              <option value="plan2">Plan 2</option>
              <option value="plan4">Plan 4 (Scotland)</option>
            </select>
          </label>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            HMRC Payment on Account Estimate
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            When your Self-Assessment bill exceeds £1,000, HMRC normally asks for two advance
            Payments on Account toward next year&apos;s bill:
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-white p-3 shadow-2xs">
              <div className="text-slate-500">31 January (50%)</div>
              <div className="mt-0.5 text-base font-bold text-slate-900">
                {formatCurrency(paymentOnAccountEach, "GBP")}
              </div>
            </div>
            <div className="rounded-lg bg-white p-3 shadow-2xs">
              <div className="text-slate-500">31 July (50%)</div>
              <div className="mt-0.5 text-base font-bold text-slate-900">
                {formatCurrency(paymentOnAccountEach, "GBP")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Estimated HMRC Tax &amp; NI Bill
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              {formatCurrency(totalBill, "GBP")}
            </span>
            <span className="text-sm font-medium text-slate-400">/ year</span>
          </div>
          <p className="mt-2 text-sm text-slate-300">
            Effective Rate: <strong className="text-white">{effectiveRate.toFixed(1)}%</strong>{" "}
            of net profit
          </p>

          <div className="mt-6 space-y-3 border-t border-slate-800 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Taxable Net Profit</span>
              <span className="font-semibold">{formatCurrency(netProfit, "GBP")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Personal Allowance</span>
              <span className="font-semibold">{formatCurrency(personalAllowance, "GBP")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">UK Income Tax</span>
              <span className="font-semibold">{formatCurrency(incomeTax, "GBP")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Class 4 National Insurance</span>
              <span className="font-semibold text-amber-300">
                {formatCurrency(class4Ni, "GBP")}
              </span>
            </div>
            {studentLoan > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Student Loan Repayment</span>
                <span className="font-semibold">{formatCurrency(studentLoan, "GBP")}</span>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-emerald-400">Estimated Annual Take-Home</span>
              <span className="text-lg font-bold text-emerald-400">
                {formatCurrency(takeHomePay, "GBP")}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-6 rounded-xl bg-slate-800/80 p-3 text-xs leading-relaxed text-slate-300">
          Set aside{" "}
          <strong className="text-white">{formatCurrency(totalBill / 12, "GBP")}/month</strong>{" "}
          into a dedicated tax pot. Note: Class 2 NI is abolished for most sole traders above
          the small profits threshold.
        </p>
      </div>
    </div>
  );
}
