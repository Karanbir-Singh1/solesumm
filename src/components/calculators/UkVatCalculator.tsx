"use client";

import { useState } from "react";
import { formatCurrencyExact } from "@/lib/site";
import { clampNonNegative, clampRange } from "@/lib/tax-engine";

export function UkVatCalculator() {
  const [amount, setAmount] = useState(1000);
  const [vatRate, setVatRate] = useState(20);
  const [mode, setMode] = useState<"add" | "remove">("add");

  const safeAmount = clampNonNegative(amount);
  const safeRate = clampRange(vatRate, 0, 50) / 100;

  const netAmount = mode === "add" ? safeAmount : safeAmount / (1 + safeRate);
  const vatAmount = mode === "add" ? safeAmount * safeRate : safeAmount - netAmount;
  const grossAmount = mode === "add" ? safeAmount + vatAmount : safeAmount;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">UK VAT Calculation</h2>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setMode("add")}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                mode === "add"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Add VAT (+{vatRate}%)
            </button>
            <button
              type="button"
              onClick={() => setMode("remove")}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                mode === "remove"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Remove VAT (Reverse)
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-xs font-semibold text-slate-700">
              {mode === "add" ? "Net Amount Excluding VAT (£)" : "Gross Amount Including VAT (£)"}
            </span>
            <input
              type="number"
              min={0}
              step={50}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </label>

          <div>
            <span className="text-xs font-semibold text-slate-700">UK VAT Rate</span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {[
                { label: "Standard (20%)", rate: 20 },
                { label: "Reduced (5%)", rate: 5 },
                { label: "Zero (0%)", rate: 0 },
              ].map((preset) => (
                <button
                  key={preset.rate}
                  type="button"
                  onClick={() => setVatRate(preset.rate)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    vatRate === preset.rate
                      ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
              <input
                type="number"
                min={0}
                max={50}
                step={0.5}
                value={vatRate}
                onChange={(e) => setVatRate(Number(e.target.value) || 0)}
                aria-label="Custom VAT rate percentage"
                className="w-24 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-900"
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-900">UK VAT Registration Threshold: £90,000</strong>
            <p className="mt-1">
              You must register for UK VAT if your rolling 12-month taxable turnover exceeds
              £90,000. Below £90,000, registration is optional (though voluntary registration can
              help if most of your clients are VAT-registered B2B companies).
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white shadow-sm lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            {mode === "add" ? "Gross Invoice Total (Inc. VAT)" : "Net Amount (Excl. VAT)"}
          </p>
          <div className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {formatCurrencyExact(mode === "add" ? grossAmount : netAmount, "GBP")}
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-800 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Net Amount (Excl. VAT)</span>
              <span className="font-semibold">{formatCurrencyExact(netAmount, "GBP")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">VAT Amount ({vatRate}%)</span>
              <span className="font-semibold text-amber-300">
                {formatCurrencyExact(vatAmount, "GBP")}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-emerald-400">Gross Total (Inc. VAT)</span>
              <span className="text-lg font-bold text-emerald-400">
                {formatCurrencyExact(grossAmount, "GBP")}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-6 rounded-xl bg-slate-800/80 p-3 text-xs leading-relaxed text-slate-300">
          Reverse VAT formula: divide the gross total by{" "}
          <strong className="text-white">{(1 + safeRate).toFixed(2)}</strong> to extract the
          pre-VAT net price accurately.
        </p>
      </div>
    </div>
  );
}
