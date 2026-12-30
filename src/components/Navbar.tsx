"use client";

import Link from "next/link";
import { useState } from "react";
import { Calculator, ChevronDown, Menu, X } from "lucide-react";

const US_LINKS = [
  { href: "/tools/us-1099-tax-calculator", label: "US 1099 & Quarterly Tax" },
  { href: "/tools/us-1099-tax-calculator#state-directory", label: "All 50 US State Calculators" },
  { href: "/tools/employee-vs-freelancer", label: "1099 vs. W-2 Take-Home" },
];

const UK_LINKS = [
  { href: "/tools/uk-self-assessment-calculator", label: "UK Self-Employed Tax" },
  {
    href: "/tools/uk-self-assessment-calculator#uk-income-directory",
    label: "UK Profit Level Directory",
  },
  { href: "/tools/uk-sole-trader-vs-ltd", label: "Sole Trader vs. Limited Co." },
  { href: "/tools/uk-dividend-tax-calculator", label: "UK Dividend Tax (2026/27)" },
  { href: "/tools/uk-vat-calculator", label: "UK VAT Calculator (20%)" },
];

const GLOBAL_LINKS = [
  { href: "/tools/freelance-rate-calculator", label: "Freelance Rate Calculator" },
  { href: "/tools/employee-vs-freelancer", label: "Employee vs. Freelancer" },
  { href: "/tools/hourly-to-salary-calculator", label: "Hourly to Salary Converter" },
  { href: "/tools/invoice-generator", label: "Free Invoice Generator (PDF)" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF9F6]/95 backdrop-blur print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-bold tracking-tight text-[#0B132B]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B132B] text-emerald-400 shadow-xs">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg">
            Sole<span className="text-emerald-600">Sum</span>
          </span>
          <span className="hidden rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 sm:inline-block">
            US &amp; UK
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {/* US Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-stone-200/60 hover:text-[#0B132B]"
            >
              US ($)
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 w-60 pt-1.5 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg">
                {US_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* UK Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-stone-200/60 hover:text-[#0B132B]"
            >
              UK (£)
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 w-64 pt-1.5 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg">
                {UK_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Global Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-stone-200/60 hover:text-[#0B132B]"
            >
              Global Tools
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 w-60 pt-1.5 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg">
                {GLOBAL_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/guides"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-stone-200/60 hover:text-[#0B132B]"
          >
            Guides
          </Link>
          <Link
            href="/about"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-stone-200/60 hover:text-[#0B132B]"
          >
            About
          </Link>
          <Link
            href="/tools/freelance-rate-calculator"
            className="ml-2 rounded-xl bg-[#0B132B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            Rate Calculator
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-stone-200/60 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 shadow-md lg:hidden">
          <nav aria-label="Mobile navigation" className="space-y-4">
            <div>
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                United States ($)
              </p>
              <div className="mt-1 flex flex-col gap-0.5">
                {US_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-stone-100"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                United Kingdom (£)
              </p>
              <div className="mt-1 flex flex-col gap-0.5">
                {UK_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-stone-100"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Global &amp; Resources
              </p>
              <div className="mt-1 flex flex-col gap-0.5">
                {GLOBAL_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-stone-100"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/guides"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-stone-100"
                >
                  All Guides
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
