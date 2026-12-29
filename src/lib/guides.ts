import type { Region } from "@/lib/site";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  region: Region;
  badge: string;
  readTime: string;
  relatedToolHref: string;
  relatedToolLabel: string;
  sections: GuideSection[];
}

export const GUIDES: Guide[] = [
  {
    slug: "us-1099-quarterly-taxes",
    title: "US 1099 Quarterly Taxes: Deadlines, Safe Harbor & How Much to Save",
    description:
      "A practical guide for US freelancers and 1099 contractors on IRS quarterly estimated taxes, Form 1040-ES deadlines, and avoiding underpayment penalties.",
    region: "us",
    badge: "US Tax Guide",
    readTime: "6 min read",
    relatedToolHref: "/tools/us-1099-tax-calculator",
    relatedToolLabel: "Open US 1099 Tax Calculator",
    sections: [
      {
        heading: "Who Has to Pay Quarterly Estimated Taxes?",
        paragraphs: [
          "Unlike W-2 employees who have federal and state taxes withheld automatically from every paycheck, 1099 contractors and sole proprietors operate on a pay-as-you-go system. If you expect to owe at least $1,000 in federal tax when you file your annual return, the IRS generally expects quarterly payments.",
        ],
        bullets: [
          "Q1 (Jan–Mar income): Due April 15",
          "Q2 (Apr–May income): Due June 15",
          "Q3 (Jun–Aug income): Due September 15",
          "Q4 (Sep–Dec income): Due January 15 of the following year",
        ],
      },
      {
        heading: "How Much Should You Set Aside From Every Invoice?",
        paragraphs: [
          "A reliable rule of thumb is to transfer 25% to 30% of your net profit into a separate high-yield tax savings account every time a client pays you. If you live in a high-tax state such as California, New York, or New Jersey, bump that reserve to 32%–35%.",
          "Remember that your 15.3% self-employment tax is separate from federal income tax—which is why first-year freelancers are often surprised by their first April tax bill.",
        ],
      },
      {
        heading: "Use the IRS Safe Harbor Rule to Avoid Penalties",
        paragraphs: [
          "Even if your freelance income jumps sharply mid-year, you can usually avoid IRS underpayment penalties by paying at least 100% of your prior year's total tax liability across four equal installments (110% if your prior-year AGI was over $150,000).",
        ],
      },
    ],
  },
  {
    slug: "uk-sole-trader-vs-limited-company",
    title: "UK Sole Trader vs. Limited Company: Which Keeps More Money?",
    description:
      "Compare UK sole trader Income Tax and Class 4 NI against Limited Company Corporation Tax, director salary, dividends, and accountancy fees.",
    region: "uk",
    badge: "UK Tax Guide",
    readTime: "7 min read",
    relatedToolHref: "/tools/uk-self-assessment-calculator",
    relatedToolLabel: "Open UK Self-Assessment Calculator",
    sections: [
      {
        heading: "Why Most UK Freelancers Start as a Sole Trader",
        paragraphs: [
          "Registering as a sole trader with HMRC is free, fast, and requires only one annual Self-Assessment return. You keep all post-tax profits, and your personal and business finances have far less statutory paperwork than a limited company.",
        ],
        bullets: [
          "Simple annual Self-Assessment filing (due 31 January)",
          "No Companies House public accounts or confirmation statements",
          "Lower accountancy fees (often £0–£400/year with software)",
        ],
      },
      {
        heading: "When Does a Limited Company Start Making Sense?",
        paragraphs: [
          "With Corporation Tax ranging from 19% to 25% and higher dividend tax rates, the old rule of incorporating at £30,000 profit no longer holds for everyone. Many UK accountants now point to £50,000–£60,000+ in annual profit as the zone where a limited company becomes worth reviewing—especially if you want to retain profits inside the company or make tax-efficient employer pension contributions.",
          "Limited liability protection and client requirements (some enterprise UK agencies only contract with Ltd companies) can also justify incorporating earlier.",
        ],
      },
    ],
  },
  {
    slug: "freelance-tax-deductions-us-uk",
    title: "Complete List of Freelance Tax Deductions (US Schedule C & UK Allowable Expenses)",
    description:
      "Stop overpaying taxes: a clear checklist of legitimate business deductions for US 1099 contractors and UK sole traders.",
    region: "both",
    badge: "US & UK Checklist",
    readTime: "6 min read",
    relatedToolHref: "/tools/freelance-rate-calculator",
    relatedToolLabel: "Open Freelance Rate Calculator",
    sections: [
      {
        heading: "The Core Rule: Ordinary & Necessary (US) / Wholly & Exclusively (UK)",
        paragraphs: [
          "Both the IRS and HMRC allow you to deduct legitimate business costs before calculating taxable profit. Keeping a dedicated business bank account and snapping digital receipts as you go makes claiming every deduction effortless.",
        ],
      },
      {
        heading: "High-Value Deductions Freelancers Commonly Miss",
        paragraphs: [
          "Review this checklist before closing your books each quarter:",
        ],
        bullets: [
          "Home office space (US simplified $5/sq ft or actual %; UK HMRC flat rate or room-proportion method)",
          "Software & SaaS subscriptions (Figma, Adobe, GitHub, accounting, cloud hosting, AI tools)",
          "Hardware & equipment (laptops, monitors, desks, microphones used for business)",
          "Professional fees (accountants, legal contract reviews, business insurance)",
          "Business portion of broadband/internet and mobile phone bills",
          "Marketing, domain names, website hosting, and portfolio tools",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-freelance-rates",
    title: "How to Calculate Your Freelance Hourly & Day Rate Without Undercharging",
    description:
      "A step-by-step pricing playbook for US and UK freelancers: factor in unbilled admin time, holidays, overhead, and taxes.",
    region: "both",
    badge: "Pricing Playbook",
    readTime: "5 min read",
    relatedToolHref: "/tools/freelance-rate-calculator",
    relatedToolLabel: "Calculate Your Rate Now",
    sections: [
      {
        heading: "The 2,080-Hour Trap",
        paragraphs: [
          "If you earned $80,000 (or £50,000) in a full-time job, dividing by 2,080 hours gives $38/hr (or £24/hr). Charging that as a freelancer will leave you earning far less than an employee once you pay for software, unpaid leave, self-employment taxes, and non-billable sales hours.",
        ],
      },
      {
        heading: "Build Your Floor Rate, Then Price on Value",
        paragraphs: [
          "Start by calculating your true minimum hourly floor using realistic billable hours (typically 25–30 hours/week across 46–48 working weeks). Once you know your floor, treat it as your walk-away minimum—never your ceiling.",
          "Whenever possible, convert your hourly floor into a clear day rate or fixed project quote so clients pay for outcomes rather than watching the clock.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-uk-sole-trader",
    title: "How to Register as a Sole Trader in the UK (Step-by-Step HMRC Guide)",
    description:
      "Everything you need to register as self-employed with HMRC, get your UTR number, track expenses, and avoid late registration penalties.",
    region: "uk",
    badge: "UK Setup Guide",
    readTime: "6 min read",
    relatedToolHref: "/tools/uk-self-assessment-calculator",
    relatedToolLabel: "Estimate Your UK Tax Bill",
    sections: [
      {
        heading: "When Do You Need to Register as a UK Sole Trader?",
        paragraphs: [
          "You must register for Self-Assessment with HMRC if you earned more than £1,000 in gross self-employed trading income during a UK tax year (6 April to 5 April). Below £1,000, the Trading Allowance covers you automatically.",
          "The registration deadline is 5 October following the end of the tax year in which you started trading. Registering early ensures your Unique Taxpayer Reference (UTR) arrives well before the 31 January filing deadline.",
        ],
      },
      {
        heading: "Step-by-Step HMRC Registration Checklist",
        paragraphs: [
          "Registration is completely free through GOV.UK and takes about 15 minutes:",
        ],
        bullets: [
          "Create or sign in to your Government Gateway account on GOV.UK",
          "Register for Self-Assessment as a sole trader (keep your National Insurance number handy)",
          "Wait 10–14 days for your 10-digit Unique Taxpayer Reference (UTR) by post or HMRC app",
          "Open a separate business bank account (even though not legally mandatory for sole traders, it saves hours at tax time)",
          "Set aside 25%–30% of profit monthly for Income Tax, Class 4 NI, and Payments on Account",
        ],
      },
    ],
  },
  {
    slug: "w9-vs-1099-nec-explained",
    title: "W-9 vs. 1099-NEC Explained: What US Freelancers Need to Know",
    description:
      "Understand the difference between Form W-9 and Form 1099-NEC, when clients must send them, and how to report income even without a 1099.",
    region: "us",
    badge: "US Forms Guide",
    readTime: "5 min read",
    relatedToolHref: "/tools/us-1099-tax-calculator",
    relatedToolLabel: "Open US 1099 Tax Calculator",
    sections: [
      {
        heading: "The Simple Difference Between Form W-9 and Form 1099-NEC",
        paragraphs: [
          "Form W-9 goes from YOU to your client before you get paid. It gives your client your legal name (or LLC name), address, and SSN or EIN so they can report what they paid you to the IRS.",
          "Form 1099-NEC goes from your CLIENT to you (and the IRS) by January 31 of the following year if they paid you $600 or more via check, ACH, or bank transfer during the tax year.",
        ],
      },
      {
        heading: "3 Mistakes US Freelancers Make With 1099 Forms",
        paragraphs: [
          "Keep these rules in mind so your Schedule C matches IRS records:",
        ],
        bullets: [
          "You must report ALL freelance income even if a client paid under $600 or forgot to send a 1099-NEC",
          "Payments received via credit card, Stripe, or PayPal Goods & Services are reported on Form 1099-K instead—do not double-count them",
          "Get a free EIN from IRS.gov so you can put your EIN on W-9 forms instead of sharing your personal Social Security Number",
        ],
      },
    ],
  },
  {
    slug: "uk-making-tax-digital-mtd-guide",
    title: "UK Making Tax Digital (MTD) for Income Tax: What Sole Traders Must Prepare",
    description:
      "A plain-English breakdown of HMRC's Making Tax Digital (MTD) for Income Tax rollout, £50k and £30k thresholds, and quarterly digital updates.",
    region: "uk",
    badge: "UK Compliance",
    readTime: "6 min read",
    relatedToolHref: "/tools/uk-self-assessment-calculator",
    relatedToolLabel: "Calculate UK Self-Assessment",
    sections: [
      {
        heading: "What Is Making Tax Digital (MTD) for Income Tax?",
        paragraphs: [
          "Making Tax Digital for Income Tax replaces the single annual paper/portal Self-Assessment submission with digital record-keeping and four quarterly summary updates sent to HMRC via MTD-compatible software, followed by a final year-end declaration.",
        ],
        bullets: [
          "From April 2026: Applies to sole traders & landlords with qualifying gross income over £50,000",
          "From April 2027: Expands to those with qualifying gross income over £30,000",
          "Note: Thresholds are based on GROSS turnover (income before expenses), not net profit",
        ],
      },
      {
        heading: "How to Prepare Without Stress",
        paragraphs: [
          "Start separating business transactions into a dedicated UK business bank account and use MTD-ready accounting software (such as FreeAgent, Xero, or QuickBooks) so quarterly updates take minutes rather than weekends.",
        ],
      },
    ],
  },
  {
    slug: "freelance-invoice-payment-terms",
    title: "Freelance Invoice Payment Terms: Net 14, Net 30 & How to Get Paid Faster (US & UK)",
    description:
      "Learn which payment terms get freelancers paid on time, how to structure deposits, and what late payment rights exist in the US and UK.",
    region: "both",
    badge: "US & UK Billing",
    readTime: "5 min read",
    relatedToolHref: "/tools/invoice-generator",
    relatedToolLabel: "Create a Free Invoice",
    sections: [
      {
        heading: "Net 14 vs. Net 30: Which Should Freelancers Use?",
        paragraphs: [
          "While large corporations often default to Net 30, solo freelancers and consultants get paid significantly faster by setting Net 14 (or Net 7 for small projects) on every proposal and invoice.",
          "Always write an explicit calendar due date (for example, 'Due: 12 January 2027') rather than just 'Net 14'—clear dates reduce accidental delays by accounts payable teams.",
        ],
      },
      {
        heading: "How to Protect Your Cash Flow Before Starting Work",
        paragraphs: [
          "Preventing late invoices starts before you write a single line of code or copy:",
        ],
        bullets: [
          "Take a 30%–50% upfront deposit on fixed-price projects with new clients",
          "In the UK, the Late Payment of Commercial Debts Act gives you a statutory right to claim interest (8% + Bank of England base rate) plus fixed recovery fees on overdue B2B invoices",
          "Accept local bank transfers (US ACH / UK Faster Payments) via Wise Business or your business bank to avoid 3% card fees",
        ],
      },
    ],
  },
  {
    slug: "us-llc-vs-sole-proprietorship",
    title: "US Single-Member LLC vs. Sole Proprietorship: Taxes, Costs & Liability",
    description:
      "Does forming a US LLC actually save taxes? Compare single-member LLC formation costs, liability protection, Schedule C taxes, and S-Corp elections.",
    region: "us",
    badge: "US Business Structure",
    readTime: "6 min read",
    relatedToolHref: "/tools/us-1099-tax-calculator",
    relatedToolLabel: "Estimate Your 1099 Taxes",
    sections: [
      {
        heading: "Does an LLC Lower Your Taxes Automatically?",
        paragraphs: [
          "By default, the IRS treats a Single-Member LLC as a 'disregarded entity'—meaning you file the exact same Schedule C and pay the exact same 15.3% self-employment tax and federal income tax as a Sole Proprietor.",
          "An LLC only changes your federal tax bill if you later elect S-Corporation tax status (typically worthwhile once net profit consistently exceeds $80,000–$100,000/year after accounting for payroll costs).",
        ],
      },
      {
        heading: "Why Freelancers Still Form an LLC",
        paragraphs: [
          "Even without immediate tax savings, forming an LLC provides important legal and commercial benefits:",
        ],
        bullets: [
          "Separates personal assets (home, personal savings) from business liabilities if you keep finances strictly separate",
          "Makes it easier to open business bank accounts, get an EIN, and sign enterprise B2B client contracts",
          "Check your state's annual renewal fee first—some states charge $50–$100/yr while California charges $800/yr",
        ],
      },
    ],
  },
  {
    slug: "uk-vat-registration-threshold-guide",
    title: "UK VAT Registration for Freelancers: The £90,000 Threshold & Flat Rate Scheme",
    description:
      "When UK sole traders must register for VAT, how the rolling 12-month £90,000 test works, and whether voluntary registration makes sense.",
    region: "uk",
    badge: "UK VAT Guide",
    readTime: "5 min read",
    relatedToolHref: "/tools/uk-vat-calculator",
    relatedToolLabel: "Open UK VAT Calculator",
    sections: [
      {
        heading: "How the Rolling £90,000 VAT Threshold Works",
        paragraphs: [
          "A common myth is that the £90,000 UK VAT threshold resets every April. It does not—it is calculated on a rolling 12-month basis at the end of every single month.",
          "If your taxable turnover over the past 12 months exceeds £90,000, you must register within 30 days of the end of that month and start charging 20% VAT on UK taxable invoices.",
        ],
      },
      {
        heading: "B2B vs. B2C Clients: Why It Matters",
        paragraphs: [
          "If you sell to VAT-registered UK businesses, charging 20% VAT does not cost your clients extra because they reclaim it—and you can reclaim VAT on your own business gear and software.",
          "If you sell directly to consumers (B2C) or non-VAT-registered small businesses, crossing £90,000 effectively raises your prices by 20% unless you absorb it out of your margin.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
