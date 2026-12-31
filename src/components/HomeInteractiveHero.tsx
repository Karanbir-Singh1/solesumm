"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatCurrency } from "@/lib/site";
import { calculateUkSelfAssessment, calculateUs1099Tax } from "@/lib/tax-engine";

export function HomeInteractiveHero() {
  const [mode, setMode] = useState<"us" | "uk">("us");
  const [usProfit, setUsProfit] = useState(95000);
  const [ukProfit, setUkProfit] = useState(55000);

  const usRes = calculateUs1099Tax({
    grossIncome: usProfit,
    expenses: 0,
    filingStatus: "single",
    taxYear: "2026",
    stateCode: "custom",
    customStateRate: 5,
    includeQbi: true,
  });

  const ukRes = calculateUkSelfAssessment({
    grossTurnover: ukProfit,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "none",
    taxYear: "2026/27",
    taxRegion: "rUK",
  });

  const isUs = mode === "us";
  const currency = isUs ? "USD" : "GBP";
  const takeHome = isUs ? usRes.takeHomePay : ukRes.takeHomePay;
  const totalTax = isUs ? usRes.totalTax : ukRes.totalBill;
  const monthlyReserve = isUs ? usRes.monthlySetAside : ukRes.monthlySetAside;
  const effRate = isUs ? usRes.effectiveTaxRate : ukRes.effectiveTaxRate;

  return (
    <div className="rounded-2xl border border-stone-200/90 bg-white p-5 text-[#0B132B] shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
          Live 2026 Tax Preview
        </span>
        <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setMode("us")}
            className={`rounded-md px-3 py-1 font-semibold transition ${
              isUs ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:text-[#0B132B]"
            }`}
          >
            US 1099 ($)
          </button>
          <button
            type="button"
            onClick={() => setMode("uk")}
            className={`rounded-md px-3 py-1 font-semibold transition ${
              !isUs ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:text-[#0B132B]"
            }`}
          >
            UK Sole Trader (£)
          </button>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between text-xs">
          <label htmlFor="hero-profit-slider" className="font-medium text-slate-600">
            {isUs ? "Annual Net 1099 Profit" : "Annual Sole Trader Net Profit"}
          </label>
          <span className="font-mono text-base font-bold text-[#0B132B]">
            {formatCurrency(isUs ? usProfit : ukProfit, currency)}
          </span>
        </div>
        <input
          id="hero-profit-slider"
          type="range"
          min={isUs ? 25000 : 20000}
          max={isUs ? 250000 : 150000}
          step={5000}
          value={isUs ? usProfit : ukProfit}
          onChange={(e) =>
            isUs ? setUsProfit(Number(e.target.value)) : setUkProfit(Number(e.target.value))
          }
          className="mt-2.5 w-full accent-emerald-600"
        />
        <div className="mt-1 flex justify-between text-[10px] text-slate-500">
          <span>{isUs ? "$25k" : "£20k"}</span>
          <span>{isUs ? "$140k" : "£85k"}</span>
          <span>{isUs ? "$250k" : "£150k"}</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-4">
        <div>
          <p className="text-[11px] text-slate-500">Est. Annual Take-Home</p>
          <p className="mt-0.5 text-2xl font-extrabold text-emerald-700">
            {formatCurrency(takeHome, currency)}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">
            {isUs ? "Est. Annual Tax (5% state)" : "Est. HMRC Tax & NI"}
          </p>
          <p className="mt-0.5 text-2xl font-extrabold text-[#0B132B]">
            {formatCurrency(totalTax, currency)}
          </p>
        </div>
        <div className="border-t border-stone-200/80 pt-2.5">
          <p className="text-[11px] text-slate-500">Monthly Tax Reserve</p>
          <p className="mt-0.5 text-sm font-bold text-amber-700">
            {formatCurrency(monthlyReserve, currency)} / mo
          </p>
        </div>
        <div className="border-t border-stone-200/80 pt-2.5">
          <p className="text-[11px] text-slate-500">Effective Tax Rate</p>
          <p className="mt-0.5 text-sm font-bold text-slate-700">{effRate.toFixed(1)}%</p>
        </div>
      </div>

      <Link
        href={isUs ? "/tools/us-1099-tax-calculator" : "/tools/uk-self-assessment-calculator"}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
      >
        {isUs ? "Customize State, Expenses & QBI" : "Customize Scotland, Pension & Student Loan"}
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
