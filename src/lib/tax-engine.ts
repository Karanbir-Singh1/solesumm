/**
 * SoleSum Verified US & UK Financial Calculation Engine
 * Pure TypeScript functions — runs 100% client-side in the browser and in Node.js unit tests.
 *
 * Official rate references:
 * - IRS Rev. Proc. 2024-40 & Public Law 119-21 (OBBBA) updated 2025 standard deductions; Rev. Proc. 2025-32 (2026) & SSA 2026 Wage Base ($184,500)
 * - California FTB 2025/2026 Personal Income Tax Brackets
 * - New York State Dept. of Taxation and Finance 2025/2026 Brackets
 * - HMRC / GOV.UK 2025/26 & 2026/27 Income Tax, Class 4 NI, Dividend Tax, and Student Loan Thresholds
 */

export type UsTaxYear = "2025" | "2026";
export type UsFilingStatus = "single" | "married" | "hoh";
export type UsStateCode = "custom" | "CA" | "TX" | "NY" | "FL" | "IL" | "WA";

export type UkTaxYear = "2025/26" | "2026/27";
export type UkTaxRegion = "rUK" | "scotland";
export type UkStudentLoanPlan = "none" | "plan1" | "plan2" | "plan4" | "plan5" | "postgrad";

interface TaxBracket {
  upTo: number;
  rate: number;
}

export function clampNonNegative(value: number, max = 100_000_000): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(value, max);
}

export function clampRange(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}

function applyProgressiveBrackets(taxableIncome: number, brackets: TaxBracket[]): number {
  let remaining = clampNonNegative(taxableIncome);
  let prev = 0;
  let tax = 0;
  for (const bracket of brackets) {
    if (remaining <= 0) break;
    const width = bracket.upTo - prev;
    const slice = Math.min(remaining, width);
    tax += slice * bracket.rate;
    remaining -= slice;
    prev = bracket.upTo;
  }
  return tax;
}

// ============================================================================
// 1. US 1099 SELF-EMPLOYMENT & INCOME TAX ENGINE (2025 & 2026)
// ============================================================================

const US_STANDARD_DEDUCTION: Record<UsTaxYear, Record<UsFilingStatus, number>> = {
  "2025": { single: 15750, married: 31500, hoh: 23625 },
  "2026": { single: 16100, married: 32200, hoh: 24150 },
};

const US_SS_WAGE_BASE: Record<UsTaxYear, number> = {
  "2025": 176100,
  "2026": 184500,
};

const US_ADDITIONAL_MEDICARE_THRESHOLD: Record<UsFilingStatus, number> = {
  single: 200000,
  married: 250000,
  hoh: 200000,
};

const US_FEDERAL_BRACKETS: Record<UsTaxYear, Record<UsFilingStatus, TaxBracket[]>> = {
  "2025": {
    single: [
      { upTo: 11925, rate: 0.1 },
      { upTo: 48475, rate: 0.12 },
      { upTo: 103350, rate: 0.22 },
      { upTo: 197300, rate: 0.24 },
      { upTo: 250525, rate: 0.32 },
      { upTo: 626350, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
    married: [
      { upTo: 23850, rate: 0.1 },
      { upTo: 96950, rate: 0.12 },
      { upTo: 206700, rate: 0.22 },
      { upTo: 394600, rate: 0.24 },
      { upTo: 501050, rate: 0.32 },
      { upTo: 751600, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
    hoh: [
      { upTo: 17000, rate: 0.1 },
      { upTo: 64850, rate: 0.12 },
      { upTo: 103350, rate: 0.22 },
      { upTo: 197300, rate: 0.24 },
      { upTo: 250500, rate: 0.32 },
      { upTo: 626350, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
  },
  "2026": {
    single: [
      { upTo: 12400, rate: 0.1 },
      { upTo: 50400, rate: 0.12 },
      { upTo: 105700, rate: 0.22 },
      { upTo: 201775, rate: 0.24 },
      { upTo: 256225, rate: 0.32 },
      { upTo: 640600, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
    married: [
      { upTo: 24800, rate: 0.1 },
      { upTo: 100800, rate: 0.12 },
      { upTo: 211400, rate: 0.22 },
      { upTo: 403550, rate: 0.24 },
      { upTo: 512450, rate: 0.32 },
      { upTo: 768700, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
    hoh: [
      { upTo: 17700, rate: 0.1 },
      { upTo: 67450, rate: 0.12 },
      { upTo: 105700, rate: 0.22 },
      { upTo: 201750, rate: 0.24 },
      { upTo: 256200, rate: 0.32 },
      { upTo: 640600, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
  },
};

const CA_SINGLE_BRACKETS: Record<UsTaxYear, TaxBracket[]> = {
  "2025": [
    { upTo: 11079, rate: 0.01 },
    { upTo: 26264, rate: 0.02 },
    { upTo: 41452, rate: 0.04 },
    { upTo: 57542, rate: 0.06 },
    { upTo: 72724, rate: 0.08 },
    { upTo: 371479, rate: 0.093 },
    { upTo: 445771, rate: 0.103 },
    { upTo: 742953, rate: 0.113 },
    { upTo: 1000000, rate: 0.123 },
    { upTo: Infinity, rate: 0.133 },
  ],
  "2026": [
    { upTo: 11456, rate: 0.01 },
    { upTo: 27157, rate: 0.02 },
    { upTo: 42861, rate: 0.04 },
    { upTo: 59498, rate: 0.06 },
    { upTo: 75197, rate: 0.08 },
    { upTo: 384109, rate: 0.093 },
    { upTo: 460927, rate: 0.103 },
    { upTo: 768213, rate: 0.113 },
    { upTo: 1000000, rate: 0.123 },
    { upTo: Infinity, rate: 0.133 },
  ],
};

const NY_SINGLE_BRACKETS: Record<UsTaxYear, TaxBracket[]> = {
  "2025": [
    { upTo: 8500, rate: 0.04 },
    { upTo: 11700, rate: 0.045 },
    { upTo: 13900, rate: 0.0525 },
    { upTo: 21400, rate: 0.0585 },
    { upTo: 80650, rate: 0.0625 },
    { upTo: 215400, rate: 0.0685 },
    { upTo: 1077550, rate: 0.0965 },
    { upTo: 5000000, rate: 0.103 },
    { upTo: Infinity, rate: 0.109 },
  ],
  "2026": [
    { upTo: 8500, rate: 0.039 },
    { upTo: 11700, rate: 0.044 },
    { upTo: 13900, rate: 0.0515 },
    { upTo: 80650, rate: 0.054 },
    { upTo: 215400, rate: 0.059 },
    { upTo: 1077550, rate: 0.0685 },
    { upTo: 5000000, rate: 0.0965 },
    { upTo: 25000000, rate: 0.103 },
    { upTo: Infinity, rate: 0.109 },
  ],
};

function scaleBrackets(brackets: TaxBracket[], factor: number): TaxBracket[] {
  return brackets.map((b) => ({
    upTo: Number.isFinite(b.upTo) ? Math.round(b.upTo * factor) : Infinity,
    rate: b.rate,
  }));
}

export interface Us1099TaxInput {
  grossIncome: number;
  expenses: number;
  filingStatus: UsFilingStatus;
  taxYear: UsTaxYear;
  stateCode: UsStateCode;
  customStateRate?: number;
  includeQbi: boolean;
  includeNycLocalTax?: boolean;
}

export interface Us1099TaxResult {
  netProfit: number;
  seTaxableEarnings: number;
  socialSecurityTax: number;
  medicareTax: number;
  additionalMedicareTax: number;
  selfEmploymentTax: number;
  halfSeDeduction: number;
  agi: number;
  standardDeduction: number;
  qbiDeduction: number;
  qbiPhaseoutWarning: boolean;
  federalTaxableIncome: number;
  federalIncomeTax: number;
  stateIncomeTax: number;
  stateMethodNote: string;
  totalTax: number;
  quarterlyPayment: number;
  monthlySetAside: number;
  takeHomePay: number;
  effectiveTaxRate: number;
}

export function calculateUs1099Tax(input: Us1099TaxInput): Us1099TaxResult {
  const gross = clampNonNegative(input.grossIncome);
  const expenses = clampNonNegative(input.expenses);
  const netProfit = Math.max(0, gross - expenses);

  // IRS Schedule SE: 92.35% of net earnings (applies when net earnings >= $400)
  const seTaxableEarnings = netProfit >= 400 ? netProfit * 0.9235 : 0;
  const ssWageBase = US_SS_WAGE_BASE[input.taxYear];
  const socialSecurityTax = Math.min(seTaxableEarnings, ssWageBase) * 0.124;
  const medicareTax = seTaxableEarnings * 0.029;
  const addMedThreshold = US_ADDITIONAL_MEDICARE_THRESHOLD[input.filingStatus];
  const additionalMedicareTax = Math.max(0, seTaxableEarnings - addMedThreshold) * 0.009;
  const selfEmploymentTax = socialSecurityTax + medicareTax + additionalMedicareTax;

  // Deductible half of base SE tax (Additional Medicare Tax is not deductible)
  const halfSeDeduction = (socialSecurityTax + medicareTax) * 0.5;
  const agi = Math.max(0, netProfit - halfSeDeduction);
  const standardDeduction = US_STANDARD_DEDUCTION[input.taxYear][input.filingStatus];
  const preQbiTaxable = Math.max(0, agi - standardDeduction);

  // Section 199A QBI deduction: up to 20% of lesser of QBI (netProfit - halfSeDeduction) or taxable income
  const qualifiedBusinessIncome = Math.max(0, netProfit - halfSeDeduction);
  const qbiThreshold =
    input.taxYear === "2026"
      ? input.filingStatus === "married"
        ? 403550
        : 201775
      : input.filingStatus === "married"
        ? 394600
        : 197300;
  const qbiPhaseoutWarning = input.includeQbi && preQbiTaxable > qbiThreshold;
  const qbiDeduction = input.includeQbi
    ? Math.min(qualifiedBusinessIncome * 0.2, preQbiTaxable * 0.2)
    : 0;

  const federalTaxableIncome = Math.max(0, preQbiTaxable - qbiDeduction);
  const federalIncomeTax = applyProgressiveBrackets(
    federalTaxableIncome,
    US_FEDERAL_BRACKETS[input.taxYear][input.filingStatus]
  );

  // State Income Tax calculation
  let stateIncomeTax = 0;
  let stateMethodNote = "";

  if (input.stateCode === "TX" || input.stateCode === "FL" || input.stateCode === "WA") {
    stateIncomeTax = 0;
    stateMethodNote = "0% state personal income tax.";
  } else if (input.stateCode === "IL") {
    const ilExemption = input.filingStatus === "married" ? 5550 : 2775;
    stateIncomeTax = Math.max(0, agi - ilExemption) * 0.0495;
    stateMethodNote = "Illinois flat 4.95% rate after personal exemption.";
  } else if (input.stateCode === "CA") {
    const caStd = input.filingStatus === "single" ? 5540 : 11080;
    const caTaxable = Math.max(0, agi - caStd);
    const brackets =
      input.filingStatus === "married"
        ? scaleBrackets(CA_SINGLE_BRACKETS[input.taxYear], 2)
        : CA_SINGLE_BRACKETS[input.taxYear];
    stateIncomeTax = applyProgressiveBrackets(caTaxable, brackets);
    stateMethodNote = `California FTB ${input.taxYear} progressive brackets (1%–13.3%) after standard deduction (no state QBI conformity).`;
  } else if (input.stateCode === "NY") {
    const nyStd =
      input.filingStatus === "married" ? 16050 : input.filingStatus === "hoh" ? 11200 : 8000;
    const nyTaxable = Math.max(0, agi - nyStd);
    const brackets =
      input.filingStatus === "married"
        ? scaleBrackets(NY_SINGLE_BRACKETS[input.taxYear], 2)
        : NY_SINGLE_BRACKETS[input.taxYear];
    const nyStateOnly = applyProgressiveBrackets(nyTaxable, brackets);
    const nycLocal = input.includeNycLocalTax ? nyTaxable * 0.0365 : 0;
    stateIncomeTax = nyStateOnly + nycLocal;
    stateMethodNote = input.includeNycLocalTax
      ? `NY State ${input.taxYear} progressive brackets plus estimated NYC local resident tax (~3.65%).`
      : `NY State ${input.taxYear} progressive brackets after standard deduction (excludes NYC local tax).`;
  } else {
    const flatRate = clampRange(input.customStateRate ?? 5, 0, 15) / 100;
    stateIncomeTax = Math.max(0, agi - standardDeduction * 0.5) * flatRate;
    stateMethodNote = `Flat ${(flatRate * 100).toFixed(1)}% state estimate applied to estimated state taxable income.`;
  }

  const totalTax = selfEmploymentTax + federalIncomeTax + stateIncomeTax;
  const quarterlyPayment = totalTax / 4;
  const monthlySetAside = totalTax / 12;
  const takeHomePay = Math.max(0, netProfit - totalTax);
  const effectiveTaxRate = netProfit > 0 ? (totalTax / netProfit) * 100 : 0;

  return {
    netProfit,
    seTaxableEarnings,
    socialSecurityTax,
    medicareTax,
    additionalMedicareTax,
    selfEmploymentTax,
    halfSeDeduction,
    agi,
    standardDeduction,
    qbiDeduction,
    qbiPhaseoutWarning,
    federalTaxableIncome,
    federalIncomeTax,
    stateIncomeTax,
    stateMethodNote,
    totalTax,
    quarterlyPayment,
    monthlySetAside,
    takeHomePay,
    effectiveTaxRate,
  };
}

// ============================================================================
// 2. UK SELF-ASSESSMENT & CLASS 4 NI ENGINE (2025/26 & 2026/27)
// ============================================================================

const UK_STUDENT_LOAN_CONFIG: Record<
  UkTaxYear,
  Record<UkStudentLoanPlan, { threshold: number; rate: number }>
> = {
  "2025/26": {
    none: { threshold: Infinity, rate: 0 },
    plan1: { threshold: 26065, rate: 0.09 },
    plan2: { threshold: 28470, rate: 0.09 },
    plan4: { threshold: 32745, rate: 0.09 },
    plan5: { threshold: 25000, rate: 0.09 },
    postgrad: { threshold: 21000, rate: 0.06 },
  },
  "2026/27": {
    none: { threshold: Infinity, rate: 0 },
    plan1: { threshold: 26900, rate: 0.09 },
    plan2: { threshold: 29385, rate: 0.09 },
    plan4: { threshold: 33795, rate: 0.09 },
    plan5: { threshold: 25000, rate: 0.09 },
    postgrad: { threshold: 21000, rate: 0.06 },
  },
};

export interface UkSelfAssessmentInput {
  grossTurnover: number;
  allowableExpenses: number;
  pensionContribution: number;
  studentLoanPlan: UkStudentLoanPlan;
  taxYear: UkTaxYear;
  taxRegion?: UkTaxRegion;
  poaExempt80Percent?: boolean;
}

export interface UkSelfAssessmentResult {
  netProfit: number;
  adjustedNetIncome: number;
  personalAllowance: number;
  taxableIncome: number;
  basicRateTax: number;
  higherRateTax: number;
  additionalRateTax: number;
  incomeTax: number;
  class4Ni: number;
  studentLoan: number;
  totalBill: number;
  paymentOnAccountEach: number;
  firstYearJanTotal: number;
  poaExemptReason: string | null;
  netPensionOutlay: number;
  takeHomePay: number;
  monthlySetAside: number;
  effectiveTaxRate: number;
  taxRegion: UkTaxRegion;
}

export function calculateUkSelfAssessment(
  input: UkSelfAssessmentInput
): UkSelfAssessmentResult {
  const gross = clampNonNegative(input.grossTurnover);
  const expenses = clampNonNegative(input.allowableExpenses);
  const pension = clampNonNegative(input.pensionContribution);
  const taxRegion: UkTaxRegion = input.taxRegion ?? "rUK";

  const netProfit = Math.max(0, gross - expenses);
  const adjustedNetIncome = Math.max(0, netProfit - pension);

  // Personal Allowance £12,570 — tapers by £1 for every £2 over £100,000
  const paReduction =
    adjustedNetIncome > 100000 ? Math.min(12570, (adjustedNetIncome - 100000) / 2) : 0;
  const personalAllowance = Math.max(0, 12570 - paReduction);

  const taxableIncome = Math.max(0, netProfit - personalAllowance);

  let basicRateTax = 0;
  let higherRateTax = 0;
  let additionalRateTax = 0;

  if (taxRegion === "scotland") {
    // Official Scottish Income Tax bands (gov.scot 2025/26 & 2026/27)
    // Band widths above Personal Allowance (£12,570); pension extends lower/higher thresholds
    const starterWidth = input.taxYear === "2026/27" ? 3967 : 2827; // £12,571–£16,537 (26/27) / £15,397 (25/26)
    const scotBasicWidth = input.taxYear === "2026/27" ? 12989 : 12094; // up to £29,526 (26/27) / £27,491 (25/26)
    const intermediateWidth = (input.taxYear === "2026/27" ? 14136 : 16171) + pension; // up to £43,662 + pension
    const lowerTotal = starterWidth + scotBasicWidth + intermediateWidth;
    const higherCeiling = Math.max(lowerTotal, 75000 - personalAllowance + pension);
    const advancedCeiling = Math.max(higherCeiling, 125140 - personalAllowance + pension);

    const starterSlice = Math.min(taxableIncome, starterWidth);
    const basicSlice = Math.min(Math.max(0, taxableIncome - starterWidth), scotBasicWidth);
    const intermediateSlice = Math.min(
      Math.max(0, taxableIncome - starterWidth - scotBasicWidth),
      intermediateWidth
    );
    const higherSlice = Math.min(
      Math.max(0, taxableIncome - lowerTotal),
      higherCeiling - lowerTotal
    );
    const advancedSlice = Math.min(
      Math.max(0, taxableIncome - higherCeiling),
      advancedCeiling - higherCeiling
    );
    const topSlice = Math.max(0, taxableIncome - advancedCeiling);

    basicRateTax = starterSlice * 0.19 + basicSlice * 0.2 + intermediateSlice * 0.21;
    higherRateTax = higherSlice * 0.42;
    additionalRateTax = advancedSlice * 0.45 + topSlice * 0.48;
  } else {
    // England, Wales & Northern Ireland: Basic 20% (£37,700 + pension), Higher 40% (to £125,140), Additional 45%
    const basicBandWidth = 37700 + pension;
    const higherBandCeiling = Math.max(basicBandWidth, 125140 - personalAllowance + pension);

    basicRateTax = Math.min(taxableIncome, basicBandWidth) * 0.2;
    higherRateTax =
      Math.max(0, Math.min(taxableIncome, higherBandCeiling) - basicBandWidth) * 0.4;
    additionalRateTax = Math.max(0, taxableIncome - higherBandCeiling) * 0.45;
  }

  const incomeTax = basicRateTax + higherRateTax + additionalRateTax;

  // Class 4 NI: 6% between £12,570 and £50,270, 2% above £50,270 (UK-wide on trading profit)
  const class4Main = Math.max(0, Math.min(netProfit, 50270) - 12570) * 0.06;
  const class4Upper = Math.max(0, netProfit - 50270) * 0.02;
  const class4Ni = class4Main + class4Upper;

  // Student Loan repayment
  const sl = UK_STUDENT_LOAN_CONFIG[input.taxYear][input.studentLoanPlan];
  const studentLoan =
    sl.rate > 0 ? Math.max(0, netProfit - sl.threshold) * sl.rate : 0;

  const totalBill = incomeTax + class4Ni + studentLoan;

  // HMRC Payments on Account rules: exempt if (1) Income Tax + Class 4 NI < £1,000, OR (2) >80% of tax collected at source (PAYE)
  const poaBase = incomeTax + class4Ni;
  let poaExemptReason: string | null = null;
  if (poaBase < 1000) {
    poaExemptReason = "Your Income Tax + Class 4 NI bill is under £1,000 (HMRC exemption).";
  } else if (input.poaExempt80Percent) {
    poaExemptReason =
      "More than 80% of your total tax is collected at source (e.g., via PAYE) — HMRC exemption applies.";
  }

  const paymentOnAccountEach = poaExemptReason ? 0 : poaBase * 0.5;
  const firstYearJanTotal = totalBill + paymentOnAccountEach;

  // Under UK relief-at-source (SIPP), you pay 80% of gross contribution out of pocket; HMRC tops up 20%
  const netPensionOutlay = pension * 0.8;
  const takeHomePay = Math.max(0, netProfit - netPensionOutlay - totalBill);
  const monthlySetAside = totalBill / 12;
  const effectiveTaxRate = netProfit > 0 ? (totalBill / netProfit) * 100 : 0;

  return {
    netProfit,
    adjustedNetIncome,
    personalAllowance,
    taxableIncome,
    basicRateTax,
    higherRateTax,
    additionalRateTax,
    incomeTax,
    class4Ni,
    studentLoan,
    totalBill,
    paymentOnAccountEach,
    firstYearJanTotal,
    poaExemptReason,
    netPensionOutlay,
    takeHomePay,
    monthlySetAside,
    effectiveTaxRate,
    taxRegion,
  };
}

// ============================================================================
// 3. UK SOLE TRADER VS LIMITED COMPANY ENGINE (2025/26 & 2026/27)
// ============================================================================

const UK_DIVIDEND_RATES: Record<UkTaxYear, { basic: number; higher: number; additional: number }> = {
  "2025/26": { basic: 0.0875, higher: 0.3375, additional: 0.3935 },
  "2026/27": { basic: 0.1075, higher: 0.3575, additional: 0.3935 },
};

export function calculateUkCorporationTax(companyProfit: number): number {
  const profit = clampNonNegative(companyProfit);
  if (profit <= 50000) return profit * 0.19;
  if (profit >= 250000) return profit * 0.25;
  // Marginal relief effective marginal rate 26.5% between £50,000 and £250,000
  return 50000 * 0.19 + (profit - 50000) * 0.265;
}

export interface UkSoleTraderVsLtdInput {
  annualProfit: number;
  directorSalary: number;
  extraLtdAccountancy: number;
  taxYear: UkTaxYear;
}

export interface UkSoleTraderVsLtdResult {
  soleTraderIncomeTax: number;
  soleTraderClass4Ni: number;
  soleTraderTotalTax: number;
  soleTraderTakeHome: number;
  ltdEmployerNi: number;
  ltdCorpTax: number;
  ltdDividendsAvailable: number;
  ltdPersonalTax: number;
  ltdExtraAccountancy: number;
  ltdTotalCost: number;
  ltdTakeHome: number;
  ltdAdvantage: number;
}

export function calculateUkSoleTraderVsLtd(
  input: UkSoleTraderVsLtdInput
): UkSoleTraderVsLtdResult {
  const profit = clampNonNegative(input.annualProfit);
  const accountancy = clampNonNegative(input.extraLtdAccountancy);

  // Sole Trader
  const st = calculateUkSelfAssessment({
    grossTurnover: profit,
    allowableExpenses: 0,
    pensionContribution: 0,
    studentLoanPlan: "none",
    taxYear: input.taxYear,
  });

  // Limited Company
  const salary = Math.min(profit, clampNonNegative(input.directorSalary));
  // Employer Class 1 NI: 15% above £5,000 secondary threshold (single-director company cannot claim Employment Allowance)
  const employerNi = Math.max(0, salary - 5000) * 0.15;
  const employeeNi =
    Math.max(0, Math.min(salary, 50270) - 12570) * 0.08 +
    Math.max(0, salary - 50270) * 0.02;

  const companyProfitBeforeTax = Math.max(0, profit - salary - employerNi - accountancy);
  const corpTax = calculateUkCorporationTax(companyProfitBeforeTax);
  const dividends = Math.max(0, companyProfitBeforeTax - corpTax);

  const totalPersonalIncome = salary + dividends;
  const paReduction =
    totalPersonalIncome > 100000 ? Math.min(12570, (totalPersonalIncome - 100000) / 2) : 0;
  const pa = Math.max(0, 12570 - paReduction);

  // Tax on salary (uses PA first)
  const taxableSalary = Math.max(0, salary - pa);
  const salaryIncomeTax =
    Math.min(taxableSalary, 37700) * 0.2 +
    Math.max(0, Math.min(taxableSalary, 125140 - pa) - 37700) * 0.4 +
    Math.max(0, taxableSalary - (125140 - pa)) * 0.45;

  // Tax on dividends (stacked on top of salary, £500 tax-free dividend allowance)
  const unusedPa = Math.max(0, pa - salary);
  const dividendsAbovePa = Math.max(0, dividends - unusedPa);
  const divAllowanceUsed = Math.min(dividendsAbovePa, 500);
  const taxableDividends = Math.max(0, dividendsAbovePa - divAllowanceUsed);

  const divRates = UK_DIVIDEND_RATES[input.taxYear];
  const incomeUsedBeforeTaxableDivs = Math.max(salary, pa) + divAllowanceUsed;
  const basicCeiling = pa + 37700;
  const basicRoom = Math.max(0, basicCeiling - incomeUsedBeforeTaxableDivs);
  const higherRoom = Math.max(0, 125140 - Math.max(incomeUsedBeforeTaxableDivs, basicCeiling));

  const basicDivs = Math.min(taxableDividends, basicRoom);
  const higherDivs = Math.min(Math.max(0, taxableDividends - basicDivs), higherRoom);
  const additionalDivs = Math.max(0, taxableDividends - basicDivs - higherDivs);

  const dividendTax =
    basicDivs * divRates.basic +
    higherDivs * divRates.higher +
    additionalDivs * divRates.additional;

  const ltdPersonalTax = salaryIncomeTax + employeeNi + dividendTax;
  const ltdTotalCost = employerNi + corpTax + ltdPersonalTax + accountancy;
  const ltdTakeHome = Math.max(0, profit - ltdTotalCost);

  return {
    soleTraderIncomeTax: st.incomeTax,
    soleTraderClass4Ni: st.class4Ni,
    soleTraderTotalTax: st.totalBill,
    soleTraderTakeHome: st.takeHomePay,
    ltdEmployerNi: employerNi,
    ltdCorpTax: corpTax,
    ltdDividendsAvailable: dividends,
    ltdPersonalTax,
    ltdExtraAccountancy: accountancy,
    ltdTotalCost,
    ltdTakeHome,
    ltdAdvantage: ltdTakeHome - st.takeHomePay,
  };
}

// ============================================================================
// 4. UK DIVIDEND TAX & SALARY/DIVIDEND ENGINE (2025/26 & 2026/27)
// ============================================================================

export interface UkDividendTaxInput {
  salary: number;
  dividends: number;
  taxYear: UkTaxYear;
}

export interface UkDividendTaxResult {
  totalIncome: number;
  personalAllowance: number;
  dividendAllowanceUsed: number;
  salaryIncomeTax: number;
  employeeNi: number;
  basicRateDividends: number;
  higherRateDividends: number;
  additionalRateDividends: number;
  basicRateDividendTax: number;
  higherRateDividendTax: number;
  additionalRateDividendTax: number;
  dividendTax: number;
  totalTax: number;
  takeHomePay: number;
  effectiveDividendTaxRate: number;
  effectiveTotalTaxRate: number;
  rates: { basic: number; higher: number; additional: number };
}

export function calculateUkDividendTax(input: UkDividendTaxInput): UkDividendTaxResult {
  const salary = clampNonNegative(input.salary);
  const dividends = clampNonNegative(input.dividends);
  const totalIncome = salary + dividends;

  // Personal Allowance £12,570 — tapers by £1 for every £2 over £100,000
  const paReduction =
    totalIncome > 100000 ? Math.min(12570, (totalIncome - 100000) / 2) : 0;
  const personalAllowance = Math.max(0, 12570 - paReduction);

  // Salary Income Tax (uses Personal Allowance first)
  const taxableSalary = Math.max(0, salary - personalAllowance);
  const higherBandWidth = Math.max(0, 125140 - personalAllowance - 37700);
  const salaryIncomeTax =
    Math.min(taxableSalary, 37700) * 0.2 +
    Math.min(Math.max(0, taxableSalary - 37700), higherBandWidth) * 0.4 +
    Math.max(0, taxableSalary - (37700 + higherBandWidth)) * 0.45;

  // Employee Class 1 NI on salary (8% £12,570–£50,270, 2% over £50,270)
  const employeeNi =
    Math.max(0, Math.min(salary, 50270) - 12570) * 0.08 +
    Math.max(0, salary - 50270) * 0.02;

  // Dividends stacked on top of salary (£500 tax-free Dividend Allowance)
  const unusedPa = Math.max(0, personalAllowance - salary);
  const dividendsAbovePa = Math.max(0, dividends - unusedPa);
  const dividendAllowanceUsed = Math.min(dividendsAbovePa, 500);
  const taxableDividends = Math.max(0, dividendsAbovePa - dividendAllowanceUsed);

  const rates = UK_DIVIDEND_RATES[input.taxYear];
  const incomeBeforeTaxableDivs = Math.max(salary, personalAllowance) + dividendAllowanceUsed;
  const basicCeiling = personalAllowance + 37700;
  const higherCeiling = 125140;

  const basicRoom = Math.max(0, basicCeiling - incomeBeforeTaxableDivs);
  const higherRoom = Math.max(0, higherCeiling - Math.max(incomeBeforeTaxableDivs, basicCeiling));

  const basicRateDividends = Math.min(taxableDividends, basicRoom);
  const higherRateDividends = Math.min(Math.max(0, taxableDividends - basicRateDividends), higherRoom);
  const additionalRateDividends = Math.max(
    0,
    taxableDividends - basicRateDividends - higherRateDividends
  );

  const basicRateDividendTax = basicRateDividends * rates.basic;
  const higherRateDividendTax = higherRateDividends * rates.higher;
  const additionalRateDividendTax = additionalRateDividends * rates.additional;
  const dividendTax = basicRateDividendTax + higherRateDividendTax + additionalRateDividendTax;

  const totalTax = salaryIncomeTax + employeeNi + dividendTax;
  const takeHomePay = Math.max(0, totalIncome - totalTax);
  const effectiveDividendTaxRate = dividends > 0 ? (dividendTax / dividends) * 100 : 0;
  const effectiveTotalTaxRate = totalIncome > 0 ? (totalTax / totalIncome) * 100 : 0;

  return {
    totalIncome,
    personalAllowance,
    dividendAllowanceUsed,
    salaryIncomeTax,
    employeeNi,
    basicRateDividends,
    higherRateDividends,
    additionalRateDividends,
    basicRateDividendTax,
    higherRateDividendTax,
    additionalRateDividendTax,
    dividendTax,
    totalTax,
    takeHomePay,
    effectiveDividendTaxRate,
    effectiveTotalTaxRate,
    rates,
  };
}
