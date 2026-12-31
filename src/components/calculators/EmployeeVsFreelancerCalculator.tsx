"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/site";
import { clampNonNegative, clampRange } from "@/lib/tax-engine";

export function EmployeeVsFreelancerCalculator() {
  const [currency, setCurrency] = useState<"USD" | "GBP">("USD");
  const [salary, setSalary] = useState(90000);
  const [employerMatchPct, setEmployerMatchPct] = useState(5);
  const [employerHealthBenefit, setEmployerHealthBenefit] = useState(7200);
  const [paidLeaveDays, setPaidLeaveDays] = useState(25);

  const [freelanceHourlyRate, setFreelanceHourlyRate] = useState(75);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(28);
  const [freelanceExpenses, setFreelanceExpenses] = useState(6500);
  const [freelanceExtraTaxPct, setFreelanceExtraTaxPct] = useState(7.5);

  const symbol = currency === "USD" ? "$" : "£";

  const safeSalary = clampNonNegative(salary);
  const safeMatchPct = clampRange(employerMatchPct, 0, 50);
  const safeHealthBenefit = clampNonNegative(employerHealthBenefit);
  const safePaidLeaveDays = clampRange(paidLeaveDays, 0, 200);
  const safeHourlyRate = clampNonNegative(freelanceHourlyRate);
  const safeBillableHours = clampRange(billableHoursPerWeek, 1, 80);
  const safeExpenses = clampNonNegative(freelanceExpenses);
  const safeExtraTaxPct = clampRange(freelanceExtraTaxPct, 0, 50);

  // Employee total compensation value
  const employerRetirement = safeSalary * (safeMatchPct / 100);
  const employeeTotalComp = safeSalary + employerRetirement + safeHealthBenefit;

  // Freelancer equivalent working weeks (accounting for equivalent days off)
  const workingWeeks = Math.max(1, 52 - safePaidLeaveDays / 5);
  const freelanceGross = safeHourlyRate * safeBillableHours * workingWeeks;
  const freelanceNetBeforeExtraTax = Math.max(0, freelanceGross - safeExpenses);
  const extraSelfEmploymentBurden = freelanceNetBeforeExtraTax * (safeExtraTaxPct / 100);
  const freelanceEquivalentComp = Math.max(
    0,
    freelanceNetBeforeExtraTax - extraSelfEmploymentBurden
  );

  const difference = freelanceEquivalentComp - employeeTotalComp;
  const breakEvenHourly =
    (employeeTotalComp / (1 - safeExtraTaxPct / 100) + safeExpenses) /
    Math.max(1, safeBillableHours * workingWeeks);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
        <span className="text-sm font-semibold text-slate-700">
          Select currency &amp; default benefits model:
        </span>
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => {
              setCurrency("USD");
              setSalary(90000);
              setEmployerHealthBenefit(7200);
              setPaidLeaveDays(20);
              setFreelanceHourlyRate(75);
              setFreelanceExtraTaxPct(7.65);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              currency === "USD"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            US ($) — W-2 vs 1099
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrency("GBP");
              setSalary(55000);
              setEmployerHealthBenefit(1200);
              setPaidLeaveDays(28);
              setFreelanceHourlyRate(50);
              setFreelanceExtraTaxPct(2);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              currency === "GBP"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            UK (£) — PAYE vs Sole Trader
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="mb-4 text-base font-bold text-slate-900">
            Full-Time Employee Offer
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Base Annual Salary ({symbol})
              </span>
              <input
                type="number"
                min={0}
                step={1000}
                value={salary}
                onChange={(e) => setSalary(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Employer 401(k) / Pension Match (%)
              </span>
              <input
                type="number"
                min={0}
                max={25}
                step={0.5}
                value={employerMatchPct}
                onChange={(e) => setEmployerMatchPct(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Annual Health / Perks Value ({symbol})
              </span>
              <input
                type="number"
                min={0}
                step={250}
                value={employerHealthBenefit}
                onChange={(e) => setEmployerHealthBenefit(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Paid Days Off (PTO + Holidays)
              </span>
              <input
                type="number"
                min={0}
                max={60}
                value={paidLeaveDays}
                onChange={(e) => setPaidLeaveDays(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="mb-4 text-base font-bold text-slate-900">
            Freelance / Contract Alternative
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Freelance Hourly Rate ({symbol})
              </span>
              <input
                type="number"
                min={0}
                step={5}
                value={freelanceHourlyRate}
                onChange={(e) => setFreelanceHourlyRate(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Billable Hours / Week
              </span>
              <input
                type="number"
                min={1}
                max={60}
                value={billableHoursPerWeek}
                onChange={(e) => setBillableHoursPerWeek(Number(e.target.value) || 1)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Annual Business Overhead ({symbol})
              </span>
              <input
                type="number"
                min={0}
                step={500}
                value={freelanceExpenses}
                onChange={(e) => setFreelanceExpenses(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Extra Self-Employed Tax / Admin (%)
              </span>
              <input
                type="number"
                min={0}
                max={20}
                step={0.25}
                value={freelanceExtraTaxPct}
                onChange={(e) => setFreelanceExtraTaxPct(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Employee Total Package
            </p>
            <p className="mt-1 text-3xl font-extrabold">
              {formatCurrency(employeeTotalComp, currency)}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Salary + {formatCurrency(employerRetirement + employerHealthBenefit, currency)}{" "}
              benefits
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Freelance Adjusted Value
            </p>
            <p className="mt-1 text-3xl font-extrabold text-emerald-400">
              {formatCurrency(freelanceEquivalentComp, currency)}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Gross {formatCurrency(freelanceGross, currency)} minus expenses &amp; extra tax
            </p>
          </div>

          <div className="rounded-xl bg-slate-800/90 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Verdict
            </p>
            <p className="mt-1 text-lg font-bold">
              {difference >= 0
                ? `Freelancing leads by ${formatCurrency(difference, currency)}/yr`
                : `Employment leads by ${formatCurrency(Math.abs(difference), currency)}/yr`}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Break-even freelance rate:{" "}
              <strong className="text-white">
                {formatCurrency(breakEvenHourly, currency)}/hr
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
