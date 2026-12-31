"use client";

import { useState } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { formatCurrencyExact } from "@/lib/site";
import { clampNonNegative, clampRange } from "@/lib/tax-engine";

const MAX_LINE_ITEMS = 50;

interface LineItem {
  id: number;
  description: string;
  quantity: number;
  rate: number;
}

export function InvoiceGenerator() {
  const [currency, setCurrency] = useState<"USD" | "GBP">("USD");
  const [invoiceNumber, setInvoiceNumber] = useState("INV-2026-001");
  const [issueDate, setIssueDate] = useState("2026-12-29");
  const [dueDate, setDueDate] = useState("2027-01-12");
  const [fromName, setFromName] = useState("Alex Morgan Consulting");
  const [fromDetails, setFromDetails] = useState("123 Main Street, Austin, TX 78701\nalex@example.com");
  const [toName, setToName] = useState("Acme Studio Ltd");
  const [toDetails, setToDetails] = useState("45 High Street, London, UK\nbilling@acmestudio.co.uk");
  const [taxLabel, setTaxLabel] = useState("Sales Tax");
  const [taxRate, setTaxRate] = useState(0);
  const [notes, setNotes] = useState(
    "Thank you for your business. Please include the invoice number as your payment reference."
  );
  const [items, setItems] = useState<LineItem[]>([
    { id: 1, description: "Website Strategy & UX Audit", quantity: 10, rate: 95 },
    { id: 2, description: "Frontend Implementation Sprint", quantity: 15, rate: 95 },
  ]);

  const subtotal = items.reduce(
    (sum, item) =>
      sum + clampNonNegative(item.quantity, 100000) * clampNonNegative(item.rate, 10_000_000),
    0
  );
  const safeTaxRate = clampRange(taxRate, 0, 50);
  const taxAmount = subtotal * (safeTaxRate / 100);
  const total = subtotal + taxAmount;

  function addItem() {
    setItems((prev) => {
      if (prev.length >= MAX_LINE_ITEMS) return prev;
      return [
        ...prev,
        { id: Date.now() + prev.length, description: "Consulting Services", quantity: 1, rate: 100 },
      ];
    });
  }

  function updateItem(id: number, field: keyof Omit<LineItem, "id">, value: string | number) {
    const sanitized =
      field === "quantity"
        ? clampNonNegative(Number(value), 100000)
        : field === "rate"
          ? clampNonNegative(Number(value), 10_000_000)
          : String(value).slice(0, 200);
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: sanitized } : item))
    );
  }

  function removeItem(id: number) {
    setItems((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCurrency("USD");
              setTaxLabel("Sales Tax");
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              currency === "USD"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            US ($) Invoice
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrency("GBP");
              setTaxLabel("UK VAT");
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              currency === "GBP"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            UK (£) Invoice
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700"
        >
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Editor panel - hidden when printing */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6 print:hidden">
          <h2 className="text-base font-bold text-slate-900">Invoice Details</h2>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">Invoice #</span>
              <input
                type="text"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">Issue Date</span>
              <input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">Due Date</span>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">From (You)</label>
              <input
                type="text"
                value={fromName}
                onChange={(e) => setFromName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-medium"
              />
              <textarea
                rows={2}
                value={fromDetails}
                onChange={(e) => setFromDetails(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Bill To (Client)</label>
              <input
                type="text"
                value={toName}
                onChange={(e) => setToName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-medium"
              />
              <textarea
                rows={2}
                value={toDetails}
                onChange={(e) => setToDetails(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">Line Items</span>
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200"
              >
                <Plus className="h-3.5 w-3.5" /> Add Row
              </button>
            </div>
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-12 items-center gap-2">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, "description", e.target.value)}
                    placeholder="Description"
                    className="col-span-6 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(item.id, "quantity", Number(e.target.value) || 0)
                    }
                    className="col-span-2 rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={item.rate}
                    onChange={(e) => updateItem(item.id, "rate", Number(e.target.value) || 0)}
                    className="col-span-3 rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                    className="col-span-1 flex justify-center text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">Tax Label</span>
              <input
                type="text"
                value={taxLabel}
                onChange={(e) => setTaxLabel(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">Tax Rate (%)</span>
              <input
                type="number"
                min={0}
                max={50}
                step={0.5}
                value={taxRate}
                onChange={(e) => setTaxRate(clampRange(Number(e.target.value), 0, 50))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold text-slate-700">Payment Notes / Bank Details</span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </label>
        </div>

        {/* Live printable invoice preview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-6 print:col-span-12 print:border-0 print:p-0 print:shadow-none">
          <div className="flex items-start justify-between border-b border-slate-200 pb-6">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">INVOICE</h3>
              <p className="mt-1 text-xs font-medium text-slate-500">#{invoiceNumber}</p>
            </div>
            <div className="text-right text-xs text-slate-600">
              <p>
                <strong>Issued:</strong> {issueDate}
              </p>
              <p className="mt-0.5">
                <strong>Due:</strong> {dueDate}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-6 text-xs">
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">From</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{fromName}</p>
              <p className="mt-1 whitespace-pre-line text-slate-600">{fromDetails}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-400">Bill To</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{toName}</p>
              <p className="mt-1 whitespace-pre-line text-slate-600">{toDetails}</p>
            </div>
          </div>

          <table className="mt-8 w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 font-semibold">Description</th>
                <th className="py-2 text-right font-semibold">Qty</th>
                <th className="py-2 text-right font-semibold">Rate</th>
                <th className="py-2 text-right font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="py-2.5 font-medium text-slate-900">{item.description}</td>
                  <td className="py-2.5 text-right text-slate-600">{item.quantity}</td>
                  <td className="py-2.5 text-right text-slate-600">
                    {formatCurrencyExact(item.rate, currency)}
                  </td>
                  <td className="py-2.5 text-right font-semibold text-slate-900">
                    {formatCurrencyExact(item.quantity * item.rate, currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 flex justify-end">
            <div className="w-56 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>{formatCurrencyExact(subtotal, currency)}</span>
              </div>
              {taxRate > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>
                    {taxLabel} ({taxRate}%)
                  </span>
                  <span>{formatCurrencyExact(taxAmount, currency)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
                <span>Total Due</span>
                <span>{formatCurrencyExact(total, currency)}</span>
              </div>
            </div>
          </div>

          {notes && (
            <div className="mt-8 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <p className="font-semibold text-slate-700">Notes</p>
              <p className="mt-1 whitespace-pre-line">{notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
