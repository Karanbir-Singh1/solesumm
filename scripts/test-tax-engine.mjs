#!/usr/bin/env node

/**
 * Independent verification tests for SoleSum's US & UK tax calculation engine.
 * Run with: node scripts/test-tax-engine.mjs (Node 22+ native TS stripping or tsx).
 */

import assert from "node:assert/strict";
import {
  calculateUs1099Tax,
  calculateUkSelfAssessment,
  calculateUkSoleTraderVsLtd,
  calculateUkCorporationTax,
  calculateUkDividendTax,
} from "../src/lib/tax-engine.ts";

let passed = 0;

function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  PASS: ${name}`);
}

console.log("Running SoleSum Tax Engine Verification Tests...\n");

test("US 2026 Single $100,000 gross / $10,000 expenses in Texas (0% state)", () => {
  const res = calculateUs1099Tax({
    grossIncome: 100000,
    expenses: 10000,
    filingStatus: "single",
    taxYear: "2026",
    stateCode: "TX",
    includeQbi: true,
  });
  assert.equal(res.netProfit, 90000);
  // SE taxable = 90000 * 0.9235 = 83115; SE tax = 83115 * 0.153 = 12716.595
  assert.ok(Math.abs(res.selfEmploymentTax - 12716.595) < 0.01);
  assert.equal(res.stateIncomeTax, 0);
  assert.equal(res.standardDeduction, 16100);
  // Independently verified 2026 Single TX: Fed tax $6,599.34 + SE tax $12,716.60 = $19,315.94 ($4,828.98/qtr)
  assert.ok(Math.abs(res.federalIncomeTax - 6599.34) < 0.05);
  assert.ok(Math.abs(res.quarterlyPayment - 4828.98) < 0.05);
});

test("US 2026 Social Security wage base caps at $184,500 and triggers 0.9% Additional Medicare Tax", () => {
  const res = calculateUs1099Tax({
    grossIncome: 300000,
    expenses: 0,
    filingStatus: "single",
    taxYear: "2026",
    stateCode: "FL",
    includeQbi: false,
  });
  // Social Security capped at 184500 * 0.124 = 22878
  assert.ok(Math.abs(res.socialSecurityTax - 22878) < 0.01);
  // SE taxable = 277050; Additional Medicare = (277050 - 200000) * 0.009 = 693.45
  assert.ok(Math.abs(res.additionalMedicareTax - 693.45) < 0.01);
});

test("US 2026 California progressive brackets beat naive flat rate at moderate income", () => {
  const res = calculateUs1099Tax({
    grossIncome: 80000,
    expenses: 10000,
    filingStatus: "single",
    taxYear: "2026",
    stateCode: "CA",
    includeQbi: true,
  });
  assert.ok(res.stateIncomeTax > 2000 && res.stateIncomeTax < 3500);
});

test("US 1099 handles zero, negative, and expenses > gross safely", () => {
  const zero = calculateUs1099Tax({
    grossIncome: 0,
    expenses: 0,
    filingStatus: "single",
    taxYear: "2026",
    stateCode: "NY",
    includeQbi: true,
  });
  assert.equal(zero.totalTax, 0);
  assert.equal(zero.effectiveTaxRate, 0);

  const negative = calculateUs1099Tax({
    grossIncome: -5000,
    expenses: 2000,
    filingStatus: "married",
    taxYear: "2026",
    stateCode: "CA",
    includeQbi: true,
  });
  assert.equal(negative.netProfit, 0);
  assert.equal(negative.totalTax, 0);
});

test("UK 2026/27 £50,000 sole trader profit (exact Basic Rate + Class 4 NI)", () => {
  const res = calculateUkSelfAssessment({
    grossTurnover: 50000,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "none",
    taxYear: "2026/27",
  });
  // Income Tax: (50000 - 12570) * 0.20 = 7486
  assert.ok(Math.abs(res.incomeTax - 7486) < 0.01);
  // Class 4 NI: (50000 - 12570) * 0.06 = 2245.80
  assert.ok(Math.abs(res.class4Ni - 2245.8) < 0.01);
  assert.ok(Math.abs(res.totalBill - 9731.8) < 0.01);
  assert.ok(Math.abs(res.paymentOnAccountEach - 4865.9) < 0.01);
});

test("UK 2026/27 Personal Allowance tapers to £0 at £125,140", () => {
  const res = calculateUkSelfAssessment({
    grossTurnover: 125140,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "none",
    taxYear: "2026/27",
  });
  assert.equal(res.personalAllowance, 0);
});

test("UK 2026/27 Student Loan Plan 2 uses £29,385 threshold", () => {
  const res = calculateUkSelfAssessment({
    grossTurnover: 39385,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "plan2",
    taxYear: "2026/27",
  });
  // (39385 - 29385) * 0.09 = 900
  assert.ok(Math.abs(res.studentLoan - 900) < 0.01);
});

test("UK Corporation Tax marginal relief between £50k and £250k", () => {
  assert.equal(calculateUkCorporationTax(50000), 9500);
  assert.equal(calculateUkCorporationTax(250000), 62500);
  // At £100,000: 9500 + 50000 * 0.265 = 22750
  assert.equal(calculateUkCorporationTax(100000), 22750);
});

test("UK Sole Trader vs Ltd reflects 2026/27 +2% dividend tax increase vs 2025/26", () => {
  const y25 = calculateUkSoleTraderVsLtd({
    annualProfit: 70000,
    directorSalary: 12570,
    extraLtdAccountancy: 1200,
    taxYear: "2025/26",
  });
  const y26 = calculateUkSoleTraderVsLtd({
    annualProfit: 70000,
    directorSalary: 12570,
    extraLtdAccountancy: 1200,
    taxYear: "2026/27",
  });
  assert.ok(
    y26.ltdPersonalTax > y25.ltdPersonalTax,
    "2026/27 dividend tax must be higher than 2025/26"
  );
});

test("UK 2026/27 Dividend Tax on £12,570 salary + £37,700 dividends (exact Basic Rate)", () => {
  const res = calculateUkDividendTax({
    salary: 12570,
    dividends: 37700,
    taxYear: "2026/27",
  });
  assert.equal(res.salaryIncomeTax, 0);
  assert.equal(res.employeeNi, 0);
  assert.equal(res.dividendAllowanceUsed, 500);
  assert.equal(res.basicRateDividends, 37200);
  assert.equal(res.higherRateDividends, 0);
  // 37200 * 0.1075 = 3999
  assert.ok(Math.abs(res.dividendTax - 3999) < 0.01);
});

test("UK 2026/27 Dividend Tax applies higher rate above £50,270", () => {
  const res = calculateUkDividendTax({
    salary: 12570,
    dividends: 50000,
    taxYear: "2026/27",
  });
  assert.equal(res.basicRateDividends, 37200);
  assert.equal(res.higherRateDividends, 12300);
  // 37200 * 0.1075 (3999) + 12300 * 0.3575 (4397.25) = 8396.25
  assert.ok(Math.abs(res.dividendTax - 8396.25) < 0.01);
});

test("UK 2026/27 Scottish Income Tax bands apply 19%/20%/21%/42% correctly at £50,000", () => {
  const scot = calculateUkSelfAssessment({
    grossTurnover: 50000,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "none",
    taxYear: "2026/27",
    taxRegion: "scotland",
  });
  // Starter: 3967 * 0.19 = 753.73
  // Basic: 12989 * 0.20 = 2597.80
  // Intermediate: 14136 * 0.21 = 2968.56
  // Higher: (37430 - 31092) = 6338 * 0.42 = 2661.96
  // Total Scottish Income Tax = 8982.05
  assert.ok(Math.abs(scot.incomeTax - 8982.05) < 0.05);
  // Class 4 NI is identical UK-wide: 2245.80
  assert.ok(Math.abs(scot.class4Ni - 2245.8) < 0.01);
});

test("UK Payments on Account exceptions (<£1,000 and >80% PAYE) work accurately", () => {
  const lowProfit = calculateUkSelfAssessment({
    grossTurnover: 15000,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "none",
    taxYear: "2026/27",
  });
  assert.equal(lowProfit.paymentOnAccountEach, 0);
  assert.ok(lowProfit.poaExemptReason?.includes("£1,000"));

  const payeExempt = calculateUkSelfAssessment({
    grossTurnover: 50000,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "none",
    taxYear: "2026/27",
    poaExempt80Percent: true,
  });
  assert.equal(payeExempt.paymentOnAccountEach, 0);
  assert.ok(payeExempt.poaExemptReason?.includes("80%"));
});

test("UK Personal Pension relief-at-source deducts 80% net cash outlay from take-home", () => {
  const res = calculateUkSelfAssessment({
    grossTurnover: 50000,
    allowableExpenses: 0,
    pensionContribution: 5000,
    studentLoanPlan: "none",
    taxYear: "2026/27",
  });
  assert.equal(res.netPensionOutlay, 4000);
  assert.ok(Math.abs(res.takeHomePay - (50000 - 4000 - res.totalBill)) < 0.01);
});

test("US 2025 standard deductions reflect P.L. 119-21 (OBBBA)", () => {
  const single = calculateUs1099Tax({
    grossIncome: 80000,
    expenses: 0,
    filingStatus: "single",
    taxYear: "2025",
    stateCode: "TX",
    includeQbi: true,
  });
  const married = calculateUs1099Tax({
    grossIncome: 80000,
    expenses: 0,
    filingStatus: "married",
    taxYear: "2025",
    stateCode: "TX",
    includeQbi: true,
  });
  const hoh = calculateUs1099Tax({
    grossIncome: 80000,
    expenses: 0,
    filingStatus: "hoh",
    taxYear: "2025",
    stateCode: "TX",
    includeQbi: true,
  });
  assert.equal(single.standardDeduction, 15750);
  assert.equal(married.standardDeduction, 31500);
  assert.equal(hoh.standardDeduction, 23625);
});

test("UK Sole Trader vs Ltd personal tax matches Dividend Tax engine above £100k PA taper", () => {
  for (const annualProfit of [150000, 200000]) {
    const ltd = calculateUkSoleTraderVsLtd({
      annualProfit,
      directorSalary: 12570,
      extraLtdAccountancy: 1200,
      taxYear: "2026/27",
    });
    const divCheck = calculateUkDividendTax({
      salary: 12570,
      dividends: ltd.ltdDividendsAvailable,
      taxYear: "2026/27",
    });
    assert.ok(
      Math.abs(ltd.ltdPersonalTax - divCheck.totalTax) < 0.01,
      `Mismatch at £${annualProfit}: ltdPersonalTax=${ltd.ltdPersonalTax} vs divCheck.totalTax=${divCheck.totalTax}`
    );
  }
});

console.log(`\nAll ${passed} verification tests passed.`);
