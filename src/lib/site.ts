export type Region = "us" | "uk" | "both";

export interface ToolMeta {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  region: Region;
  badge: string;
  category: "Tax" | "Pricing" | "Comparison" | "Billing";
  lastModified: string;
}

export interface AffiliateOffer {
  id: string;
  name: string;
  tagline: string;
  description: string;
  cta: string;
  /** Standard product homepage used when no approved affiliate link is configured. */
  directUrl: string;
  /** Paste your approved PartnerStack / Impact / Direct affiliate tracking URL here once approved. */
  trackingUrl: string;
  network: "partnerstack" | "impact" | "direct";
  region: Region;
  badge: string;
}

export const SITE_CONFIG = {
  name: "SoleSum",
  tagline: "Tax, Rate & Money Calculators for US & UK Freelancers",
  description:
    "Free, privacy-first tax estimators, freelance rate calculators, invoice generator, and verified guides built for US 1099 contractors and UK sole traders.",
  url: "https://www.solesum.com",
  email: "hello@solesum.com",
  editorialTeam: "SoleSum Editorial Team",
  lastReviewed: "2026-12-31",
  // Advertising stays disabled until Google AdSense is formally approved.
  adsEnabled: false,
  adsensePublisherId: "",
};

export const TOOLS: ToolMeta[] = [
  {
    slug: "freelance-rate-calculator",
    title: "Freelance Hourly & Day Rate Calculator",
    shortTitle: "Freelance Rate Calculator",
    description:
      "Estimate your minimum hourly, daily, and project rate in USD ($) or GBP (£) after expenses, unpaid time off, and taxes.",
    region: "both",
    badge: "US & UK",
    category: "Pricing",
    lastModified: "2026-12-31",
  },
  {
    slug: "us-1099-tax-calculator",
    title: "US 1099 Self-Employment & Quarterly Tax Calculator",
    shortTitle: "US 1099 Tax Calculator",
    description:
      "Estimate 2025 & 2026 IRS self-employment tax, federal income tax, QBI deduction, state tax, and Form 1040-ES quarterly payments.",
    region: "us",
    badge: "US Only",
    category: "Tax",
    lastModified: "2026-12-31",
  },
  {
    slug: "uk-self-assessment-calculator",
    title: "UK Self-Assessment & National Insurance Calculator",
    shortTitle: "UK Self-Assessment Calculator",
    description:
      "Estimate 2025/26 & 2026/27 UK Income Tax, Class 4 National Insurance, Personal Allowance taper, Student Loans, and Payments on Account.",
    region: "uk",
    badge: "UK Only",
    category: "Tax",
    lastModified: "2026-12-31",
  },
  {
    slug: "employee-vs-freelancer",
    title: "Employee vs. Freelancer Take-Home Pay Calculator",
    shortTitle: "Employee vs. Freelancer",
    description:
      "Compare a full-time W-2 or PAYE salary (with PTO, pension/401k match & benefits) against a freelance or contract rate.",
    region: "both",
    badge: "US & UK",
    category: "Comparison",
    lastModified: "2026-12-31",
  },
  {
    slug: "invoice-generator",
    title: "Free Freelance Invoice Generator (US & UK)",
    shortTitle: "Invoice Generator",
    description:
      "Create clean, client-ready invoices in USD or GBP with US Sales Tax or UK VAT support and instant browser PDF print.",
    region: "both",
    badge: "US & UK",
    category: "Billing",
    lastModified: "2026-12-31",
  },
  {
    slug: "uk-vat-calculator",
    title: "UK VAT Calculator (Add & Remove 20% VAT)",
    shortTitle: "UK VAT Calculator",
    description:
      "Add 20% standard or 5% reduced UK VAT to quotes, or reverse-calculate net amounts from gross UK client invoices.",
    region: "uk",
    badge: "UK Only",
    category: "Tax",
    lastModified: "2026-12-31",
  },
  {
    slug: "hourly-to-salary-calculator",
    title: "Hourly to Salary & Day Rate Converter",
    shortTitle: "Hourly to Salary",
    description:
      "Convert hourly rates to annual salary or salary to hourly, daily, weekly, and monthly pay in USD ($) or GBP (£).",
    region: "both",
    badge: "US & UK",
    category: "Pricing",
    lastModified: "2026-12-31",
  },
  {
    slug: "uk-sole-trader-vs-ltd",
    title: "UK Sole Trader vs. Limited Company Calculator",
    shortTitle: "UK Sole Trader vs. Ltd",
    description:
      "Compare 2025/26 & 2026/27 UK Sole Trader Income Tax & Class 4 NI against Limited Company Corporation Tax, salary, and dividends.",
    region: "uk",
    badge: "UK Only",
    category: "Comparison",
    lastModified: "2026-12-31",
  },
  {
    slug: "uk-dividend-tax-calculator",
    title: "UK Dividend Tax & Director Salary Calculator",
    shortTitle: "UK Dividend Tax",
    description:
      "Calculate 2025/26 & 2026/27 UK dividend tax across Basic, Higher, and Additional bands alongside director salary and Personal Allowance taper.",
    region: "uk",
    badge: "UK Only",
    category: "Tax",
    lastModified: "2026-12-31",
  },
];

/**
 * Centralized affiliate & recommended tools configuration.
 * Keep trackingUrl empty until formally approved by PartnerStack, Impact, or the vendor.
 */
export const AFFILIATE_OFFERS: AffiliateOffer[] = [
  {
    id: "quickbooks-us",
    name: "QuickBooks Solopreneur",
    tagline: "Bookkeeping & Schedule C expense tracking for US 1099 contractors",
    description:
      "Separate business and personal transactions, log mileage, and organize quarterly IRS tax estimates.",
    cta: "Visit QuickBooks",
    directUrl: "https://quickbooks.intuit.com/",
    trackingUrl: "",
    network: "impact",
    region: "us",
    badge: "US Accounting",
  },
  {
    id: "freeagent-uk",
    name: "FreeAgent",
    tagline: "MTD-compatible accounting designed for UK sole traders",
    description:
      "Track UK invoices, capture expenses, and monitor real-time Self-Assessment and VAT timelines.",
    cta: "Visit FreeAgent",
    directUrl: "https://www.freeagent.com/",
    trackingUrl: "",
    network: "direct",
    region: "uk",
    badge: "UK Accounting",
  },
  {
    id: "wise-business",
    name: "Wise Business",
    tagline: "Multi-currency USD, GBP & EUR receiving accounts for freelancers",
    description:
      "Receive international client payments with local US routing and UK sort code details and transparent FX fees.",
    cta: "Visit Wise Business",
    directUrl: "https://wise.com/business/",
    trackingUrl: "",
    network: "direct",
    region: "both",
    badge: "US & UK Banking",
  },
];

export function formatCurrency(amount: number, currency: "USD" | "GBP"): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatCurrencyExact(amount: number, currency: "USD" | "GBP"): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return SITE_CONFIG.url;
  return `${SITE_CONFIG.url}${path.startsWith("/") ? path : `/${path}`}`;
}
