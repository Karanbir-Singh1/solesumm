"use client";

import { useState } from "react";
import { formatCurrency, formatCurrencyExact } from "@/lib/site";
import { clampNonNegative, clampRange } from "@/lib/tax-engine";

type InputMode = "hourly" | "annual";

export function HourlyToSalaryCalculator() {
  const [currency, setCurrency] = useState<"USD" | "GBP">("USD");
  const [mode, setMode] = useState<InputMode>("hourly");
  const [hourlyInput, setHourlyInput] = useState(50);
  const [annualInput, setAnnualInput] = useState(104000);
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [weeksPerYear, setWeeksPerYear] = useState(52);

  const safeHours = clampRange(hoursPerWeek, 1, 120);
  const safeWeeks = clampRange(weeksPerYear, 1, 52);
  const totalAnnualHours = safeHours * safeWeeks;

  const hourly =
    mode === "hourly"
      ? clampNonNegative(hourlyInput)
      : clampNonNegative(annualInput) / totalAnnualHours;
  const annual =
    mode === "annual" ? clampNonNegative(annualInput) : hourly * totalAnnualHours;
  const daily = hourly * (safeHours / 5);
  const weekly = hourly * safeHours;
  const biweekly = weekly * 2;
  const monthly = annual / 12;

  const symbol = currency === "USD" ? "$" : "£";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setMode("hourly")}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                mode === "hourly"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Hourly → Salary
            </button>
            <button
              type="button"
              onClick={() => setMode("annual")}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                mode === "annual"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Salary → Hourly
            </button>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setCurrency("USD")}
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
              onClick={() => setCurrency("GBP")}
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
          {mode === "hourly" ? (
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-slate-700">
                Hourly Rate ({symbol})
              </span>
              <input
                type="number"
                min={0}
                step={1}
                value={hourlyInput}
                onChange={(e) => setHourlyInput(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              />
            </label>
          ) : (
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-slate-700">
                Annual Salary / Gross Pay ({symbol})
              </span>
              <input
                type="number"
                min={0}
                step={1000}
                value={annualInput}
                onChange={(e) => setAnnualInput(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              />
            </label>
          )}

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Hours per Week ({hoursPerWeek} hrs)
            </span>
            <input
              type="number"
              min={1}
              max={80}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value) || 1)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              US standard: 40 hrs | UK standard: 37.5 hrs
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              Paid Weeks per Year ({weeksPerYear} wks)
            </span>
            <input
              type="number"
              min={1}
              max={52}
              value={weeksPerYear}
              onChange={(e) => setWeeksPerYear(Number(e.target.value) || 1)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
            />
            <span className="mt-1 block text-[11px] text-slate-500">
              Use 46–48 weeks for unpaid freelance time off
            </span>
          </label>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            {mode === "hourly" ? "Equivalent Annual Pay" : "Equivalent Hourly Rate"}
          </p>
          <div className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {mode === "hourly"
              ? formatCurrency(annual, currency)
              : formatCurrencyExact(hourly, currency)}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Based on {totalAnnualHours.toLocaleString()} hours/year ({safeHours} hrs × {safeWeeks}{" "}
            wks)
          </p>

          <div className="mt-6 space-y-3 border-t border-slate-800 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Hourly Rate</span>
              <span className="font-semibold">{formatCurrencyExact(hourly, currency)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Daily Rate (5-day wk)</span>
              <span className="font-semibold">{formatCurrency(daily, currency)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Weekly Pay</span>
              <span className="font-semibold">{formatCurrency(weekly, currency)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Bi-Weekly Pay</span>
              <span className="font-semibold">{formatCurrency(biweekly, currency)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Monthly Pay</span>
              <span className="font-semibold text-emerald-400">
                {formatCurrency(monthly, currency)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
