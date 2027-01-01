import type { Region } from "@/lib/site";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  metaTitle: string;
  title: string;
  description: string;
  region: Region;
  badge: string;
  datePublished: string;
  lastModified: string;
  readTime: string;
  relatedToolHref: string;
  relatedToolLabel: string;
  relatedGuideSlugs: string[];
  sections: GuideSection[];
}

export const GUIDES: Guide[] = [
  {
    slug: "us-1099-quarterly-taxes",
    metaTitle: "1099 Quarterly Taxes: 2026 Due Dates & Payments",
    title: "US 1099 Quarterly Taxes: Deadlines, Safe Harbor & How Much to Save",
    description:
      "When are 1099 quarterly taxes due in 2026? See all 4 IRS Form 1040-ES due dates (Apr 15, Jun 15, Sep 15, Jan 15), safe harbor rules & how much to set aside.",
    region: "us",
    badge: "US Tax Guide",
    datePublished: "2026-12-20",
    lastModified: "2027-01-01",
    readTime: "6 min read",
    relatedToolHref: "/tools/us-1099-tax-calculator",
    relatedToolLabel: "Open US 1099 Tax Calculator",
    relatedGuideSlugs: [
      "w9-vs-1099-nec-explained",
      "freelance-tax-deductions-us-uk",
      "us-llc-vs-sole-proprietorship",
    ],
    sections: [
      {
        heading: "Who Has to Pay Quarterly Estimated Taxes?",
        paragraphs: [
          "Unlike W-2 employees who have federal and state income taxes plus FICA withheld automatically from every paycheck, US independent contractors (1099-NEC), sole proprietors, and single-member LLCs operate on a pay-as-you-go system. If you expect to owe at least $1,000 in federal tax when you file your annual return—after accounting for any W-2 withholding—the IRS generally requires you to submit quarterly estimated payments using Form 1040-ES.",
          "Notice that the four IRS payment periods are not equal three-month quarters. Period 2 covers only two months (April–May), while Period 4 covers four months (September–December), so setting aside tax as each invoice is paid prevents sudden cash-flow crunches in June or January.",
        ],
        bullets: [
          "Q1 (January 1 – March 31 income): Due April 15",
          "Q2 (April 1 – May 31 income): Due June 15",
          "Q3 (June 1 – August 31 income): Due September 15",
          "Q4 (September 1 – December 31 income): Due January 15 of the following year (shifted to next business day on weekends/holidays)",
        ],
      },
      {
        heading: "How Much Should You Set Aside From Every Invoice?",
        paragraphs: [
          "A reliable rule of thumb for federal plus average state taxes is to transfer 25% to 30% of your net profit (gross revenue minus Schedule C business expenses) into a separate high-yield savings account every time a client pays you. If you live in a no-income-tax state such as Texas, Florida, Nevada, or Washington, 24%–27% often covers federal obligations at moderate income levels. In high-tax states like California, New York (especially NYC), Oregon, or New Jersey, reserve 32%–36%.",
          "Remember that your 15.3% self-employment tax (12.4% Social Security up to the 2026 wage base of $184,500, plus 2.9% Medicare with no cap) applies to 92.35% of net profit separately from federal income tax. First-year freelancers are frequently caught off guard because even after the $16,100 single standard deduction reduces federal income tax, SE tax still applies from $400 of net earnings onward.",
        ],
      },
      {
        heading: "Worked 2026 Example ($100,000 Gross / $10,000 Expenses)",
        paragraphs: [
          "Suppose a single filer in Texas (0% state tax) invoices $100,000 in 2026 and claims $10,000 in legitimate Schedule C deductions, leaving $90,000 in net profit:",
        ],
        bullets: [
          "Self-employment taxable base: $90,000 × 92.35% = $83,115",
          "15.3% Self-Employment Tax: $83,115 × 0.153 = $12,717",
          "Deductible half of SE tax (reduces AGI): $6,358, leaving $83,642 AGI",
          "After the $16,100 standard deduction and eligible 20% Section 199A QBI deduction, federal income tax is roughly $6,599",
          "Estimated total federal tax: ~$19,316 per year (~$4,829 per quarter, or ~$1,610 saved per month)",
        ],
      },
      {
        heading: "Use the IRS Safe Harbor Rule to Avoid Underpayment Penalties",
        paragraphs: [
          "Freelance income rarely arrives in neat, predictable monthly chunks. If your revenue surges mid-year, you can still avoid IRS underpayment penalties by meeting either safe harbor test: pay at least 90% of your current-year total tax liability, OR pay at least 100% of your prior year's total tax liability across four equal timely installments (110% if your prior-year Adjusted Gross Income exceeded $150,000).",
          "Payments can be scheduled securely online for free through IRS Direct Pay or the Electronic Federal Tax Payment System (EFTPS). Do not forget your state revenue agency if your state levies personal income tax—most require separate state estimated installments on roughly the same schedule.",
        ],
      },
    ],
  },
  {
    slug: "uk-sole-trader-vs-limited-company",
    metaTitle: "UK Sole Trader vs. Limited Company Guide (2026/27)",
    title: "UK Sole Trader vs. Limited Company: Which Keeps More Money?",
    description:
      "Compare UK sole trader Income Tax and Class 4 NI against Limited Company Corporation Tax, director salary, 2026/27 dividend rates, and admin fees.",
    region: "uk",
    badge: "UK Tax Guide",
    datePublished: "2026-12-20",
    lastModified: "2026-12-31",
    readTime: "7 min read",
    relatedToolHref: "/tools/uk-sole-trader-vs-ltd",
    relatedToolLabel: "Open Sole Trader vs. Ltd Calculator",
    relatedGuideSlugs: [
      "how-to-register-uk-sole-trader",
      "uk-making-tax-digital-mtd-guide",
      "uk-vat-registration-threshold-guide",
    ],
    sections: [
      {
        heading: "Why Most UK Freelancers Start as a Sole Trader",
        paragraphs: [
          "Registering as a sole trader with HMRC is free, takes under 15 minutes online, and requires only one annual Self-Assessment tax return. All post-tax profits belong directly to you, and there is no Companies House statutory filing burden or payroll administration.",
          "With UK Corporation Tax sitting between 19% (small profits up to £50,000) and 25% (above £250,000, with an effective 26.5% marginal relief rate in between), plus the 2 percentage point dividend tax increase from April 2026 (10.75% basic / 35.75% higher), the old rule of thumb that you should always incorporate at £30,000 no longer holds for most freelancers.",
        ],
        bullets: [
          "Simple annual Self-Assessment filing (online deadline: 31 January)",
          "No Companies House confirmation statements, public accounts, or director payroll runs",
          "Lower accountancy fees—often £0 to £400/year with MTD-ready software versus £1,200–£2,000/year for a Limited Company",
          "No 15% Employer Class 1 NI on a £12,570 director salary (above the £5,000 secondary threshold)",
        ],
      },
      {
        heading: "How Limited Company Extraction Works in 2026/27",
        paragraphs: [
          "Directors of a single-person Limited Company typically combine a modest PAYE salary with dividends paid from post-Corporation-Tax profits. A common structure pays a £12,570 director salary—preserving a qualifying National Insurance year for the State Pension while incurring zero personal Income Tax or Employee NI—and extracts remaining profit as dividends.",
          "In 2026/27, the first £500 of dividends above any unused Personal Allowance is taxed at 0%, followed by 10.75% inside the Basic Rate band (up to £50,270 total income), 35.75% in the Higher Rate band (£50,271–£125,140), and 39.35% above £125,140. Remember that single-director companies with no other employees cannot claim the Employment Allowance, meaning £12,570 salary carries 15% Employer NI on £7,570 (£1,135.50), though both salary and Employer NI are Corporation-Tax-deductible.",
        ],
      },
      {
        heading: "When Incorporating Makes Financial & Commercial Sense",
        paragraphs: [
          "When you withdraw 100% of profits every year, the pure tax saving of a Limited Company versus a Sole Trader has narrowed significantly once extra accountancy costs are included. However, a Limited Company still pulls clearly ahead in four practical situations:",
        ],
        bullets: [
          "Retaining surplus profits inside the company: Leaving cash above £50,270 in the business avoids 35.75% higher-rate dividend tax until you choose to draw it",
          "Direct employer pension contributions: Paying into a director's SIPP straight from company funds saves Corporation Tax, Income Tax, and both sides of National Insurance",
          "Limited liability protection: Separating personal assets (like your home) from commercial contract claims",
          "Enterprise client policies & IR35: Many UK corporate recruiters and agencies require contractors working outside IR35 to operate via a Personal Service Company (Ltd)",
        ],
      },
      {
        heading: "Other Factors to Weigh Before Switching",
        paragraphs: [
          "Before incorporating, compare your exact net profit in our UK Sole Trader vs. Limited Company Calculator and consider non-tax trade-offs: public visibility of your company accounts on Companies House, stricter record-keeping for director's loan accounts, and the rules around dividend vouchers and board minutes. If you plan to split income with a spouse who performs genuine work or holds ordinary shares, speak to a Chartered Accountant to confirm compliance with HMRC settlements rules.",
        ],
      },
    ],
  },
  {
    slug: "freelance-tax-deductions-us-uk",
    metaTitle: "US & UK Freelance Tax Deductions Checklist (2026)",
    title: "Complete List of Freelance Tax Deductions (US Schedule C & UK Allowable Expenses)",
    description:
      "Stop overpaying tax: a clear checklist of IRS Schedule C deductions and HMRC allowable expenses for US 1099 contractors and UK sole traders.",
    region: "both",
    badge: "US & UK Checklist",
    datePublished: "2026-12-20",
    lastModified: "2026-12-31",
    readTime: "6 min read",
    relatedToolHref: "/tools/freelance-rate-calculator",
    relatedToolLabel: "Open Freelance Rate Calculator",
    relatedGuideSlugs: [
      "us-1099-quarterly-taxes",
      "how-to-register-uk-sole-trader",
      "how-to-set-freelance-rates",
    ],
    sections: [
      {
        heading: "The Core Test: Ordinary & Necessary (US) vs. Wholly & Exclusively (UK)",
        paragraphs: [
          "Both the IRS and HMRC tax you on net profit—not gross turnover—so every legitimate business expense you forget to record effectively costs you 25%–45% extra in unnecessary tax. In the United States, expenses on Schedule C must be 'ordinary and necessary' for your trade. In the United Kingdom, allowable expenses must be incurred 'wholly and exclusively' for the purposes of your business.",
          "Where an expense is shared between business and personal life (such as home broadband, a mobile phone contract, or your home office), both tax authorities allow you to claim a fair, documented business-use proportion.",
        ],
      },
      {
        heading: "High-Value Deductions Freelancers Commonly Miss",
        paragraphs: [
          "Review this list at the end of every month while receipts and bank statements are fresh:",
        ],
        bullets: [
          "Home office space: US simplified method ($5/sq ft up to 300 sq ft = $1,500) or actual % of rent/utilities; UK HMRC simplified flat rate (£10–£26/month based on hours worked) or exact room-proportion calculation",
          "Software, SaaS & AI tools: Accounting software, design suites, IDEs, cloud hosting, project trackers, password managers, and paid AI subscriptions used for client work",
          "Hardware & office equipment: Laptops, external monitors, ergonomic chairs, microphones, webcams, desks, and peripherals",
          "Professional fees & insurance: Accountants, bookkeepers, contract reviews, professional indemnity, public liability, and errors & omissions insurance",
          "Telecoms & web presence: Business portion of mobile phone and broadband bills, domain names, SSL/hosting, and portfolio maintenance",
          "Marketing & client acquisition: Paid ads, directories, freelance platform fees (Upwork/Fiverr service fees), and payment processing fees (Stripe/PayPal/Wise)",
          "Business travel & mileage: Documented client travel, hotels, parking, tolls, plus IRS standard mileage rate (US) or HMRC 45p/mile first 10,000 miles (UK)",
        ],
      },
      {
        heading: "Expenses You Usually Cannot Deduct",
        paragraphs: [
          "Claiming disallowed costs triggers penalties and audit risk. Common traps include everyday work clothes (unless it is a branded uniform or protective safety gear), routine commuting between home and a regular office, client entertainment in the UK (not allowable for Income Tax or VAT), personal meals while working locally at home, and parking or speeding fines.",
          "In the US, qualifying business meals with clients or while traveling overnight are generally 50% deductible—not 100%—and must have a clear business purpose, date, attendees, and receipt.",
        ],
      },
      {
        heading: "Record-Keeping Rules That Survive an Audit",
        paragraphs: [
          "Open a separate business bank account (even as a sole proprietor or sole trader) so business transactions never mix with groceries or personal subscriptions. Store digital receipts with notes stating the business purpose—especially for meals, travel, and split-use bills. Keep US records for at least 3 years from the filing date (longer if losses or assets apply) and UK Self-Assessment records for at least 5 years after the 31 January submission deadline.",
        ],
      },
    ],
  },
  {
    slug: "how-to-set-freelance-rates",
    metaTitle: "How to Set Freelance Hourly & Day Rates (US & UK)",
    title: "How to Calculate Your Freelance Hourly & Day Rate Without Undercharging",
    description:
      "Step-by-step pricing playbook for US and UK freelancers: factor in unbilled admin time, unpaid holidays, overhead, taxes, and profit buffer.",
    region: "both",
    badge: "Pricing Playbook",
    datePublished: "2026-12-20",
    lastModified: "2026-12-31",
    readTime: "6 min read",
    relatedToolHref: "/tools/freelance-rate-calculator",
    relatedToolLabel: "Calculate Your Rate Now",
    relatedGuideSlugs: [
      "freelance-invoice-payment-terms",
      "freelance-tax-deductions-us-uk",
      "us-1099-quarterly-taxes",
    ],
    sections: [
      {
        heading: "Why the 2,080-Hour Salary Formula Loses Money",
        paragraphs: [
          "One of the most expensive mistakes new freelancers make is taking their previous full-time salary and dividing by 2,080 hours (40 hours × 52 weeks). If you earned $80,000 in a W-2 role (or £50,000 on PAYE), that naive formula suggests charging $38/hr (or £24/hr).",
          "In reality, salaried employees receive paid vacation, bank holidays, sick pay, employer payroll tax contributions, pension or 401(k) matching, health benefits, laptops, and zero unpaid hours spent pitching clients or chasing invoices. Charging an employee-equivalent hourly rate leaves solo freelancers working longer hours for far less net take-home pay.",
        ],
      },
      {
        heading: "Step-by-Step Floor Rate Formula (With Worked Numbers)",
        paragraphs: [
          "To find your true break-even minimum rate before negotiating any project, work backward from the net income you want to keep in your bank account:",
        ],
        bullets: [
          "Step 1 — Pick your target net take-home pay (for example, $85,000 in the US or £55,000 in the UK)",
          "Step 2 — Gross up for effective taxes: divide by (1 − tax rate). At a 28% effective rate, $85,000 ÷ 0.72 = $118,056 pre-tax profit required",
          "Step 3 — Add annual business overhead (software, laptop replacement, insurance, accounting, coworking): e.g., +$8,000 = $126,056",
          "Step 4 — Add a 10%–15% buffer for quiet months, scope creep, and late payers: ×1.10 = $138,661 annual revenue target",
          "Step 5 — Divide by realistic billable hours: 48 working weeks × 28 billable hrs/week = 1,344 hrs → $103/hr minimum (~$825/day)",
        ],
      },
      {
        heading: "Hourly vs. Day Rate vs. Value-Based Project Pricing",
        paragraphs: [
          "Treat your calculated hourly rate as your internal walk-away floor—never your ceiling. In the UK contracting market, day rates (based on 7.5 to 8 hours) are the standard norm and simplify client budgeting. In the US, fixed project fees and monthly retainers are common across design, engineering, consulting, and copywriting.",
          "Whenever you become faster and more experienced at delivering a result, hourly billing actually penalizes efficiency. Converting your internal hourly estimate into a clear fixed scope (with a 15%–20% cushion for feedback rounds) aligns incentives so both you and your client focus on outcomes rather than tracking minutes.",
        ],
      },
      {
        heading: "When and How to Raise Existing Client Rates",
        paragraphs: [
          "Review your rates every 12 months to keep pace with inflation, rising software/health costs, and your growing track record. Give ongoing clients 30–60 days' written notice before an adjustment, frame it around upcoming value or deliverables, and test higher rates first on every new inbound inquiry before touching legacy retainers.",
        ],
      },
      {
        heading: "Quick UK Day Rate Benchmark Example (£55,000 Net Target)",
        paragraphs: [
          "A UK contractor targeting £55,000 net take-home with £5,000 annual expenses (accountancy, insurance, laptop), a 30% effective tax rate, 46 working weeks (6 weeks off for holidays, illness, and gaps), and 28 billable hours per week needs roughly £92,000 in gross billings—equivalent to about £71/hour or £570/day (before VAT).",
          "Comparing your floor rate against a salaried offer? Run the side-by-side numbers in our Employee vs. Freelancer Calculator to account for 28 days of statutory paid leave and employer pension matching.",
        ],
      },
    ],
  },
  {
    slug: "how-to-register-uk-sole-trader",
    metaTitle: "How to Register as a UK Sole Trader (HMRC Guide)",
    title: "How to Register as a Sole Trader in the UK (Step-by-Step HMRC Guide)",
    description:
      "Step-by-step HMRC guide to registering as a UK sole trader: Trading Allowance, 5 October deadline, UTR number timeline, and first tax return rules.",
    region: "uk",
    badge: "UK Setup Guide",
    datePublished: "2026-12-20",
    lastModified: "2026-12-31",
    readTime: "6 min read",
    relatedToolHref: "/tools/uk-self-assessment-calculator",
    relatedToolLabel: "Estimate Your UK Tax Bill",
    relatedGuideSlugs: [
      "uk-making-tax-digital-mtd-guide",
      "uk-sole-trader-vs-limited-company",
      "uk-vat-registration-threshold-guide",
    ],
    sections: [
      {
        heading: "When Do You Need to Register as a UK Sole Trader?",
        paragraphs: [
          "You must register for Self-Assessment with HMRC if you earned more than £1,000 in gross self-employed trading income during a single UK tax year (which runs from 6 April to 5 April). Below £1,000 gross turnover, HMRC's Trading Allowance covers you automatically with no tax return required—even if you also have a full-time PAYE job.",
          "The official deadline to register is 5 October following the end of the tax year in which you started trading. For example, if you began freelancing in June 2026 (inside the 2026/27 tax year), you must register by 5 October 2027. Registering early ensures your Unique Taxpayer Reference (UTR) arrives well before the 31 January filing rush.",
        ],
      },
      {
        heading: "Step-by-Step HMRC Registration Checklist",
        paragraphs: [
          "Registering directly on GOV.UK is completely free (never pay third-party sites claiming to register you for a fee) and takes around 15 minutes:",
        ],
        bullets: [
          "Create or sign in to your Government Gateway account on GOV.UK",
          "Complete the online Self-Assessment registration (have your National Insurance number, start date, and trading name ready)",
          "Receive your 10-digit Unique Taxpayer Reference (UTR) within roughly 10–14 days by post (or faster in the HMRC app)",
          "Open a separate business bank account—while not strictly mandatory for sole traders, keeping business cash separate saves hours at year-end",
          "Set up a dedicated tax savings pot and transfer 20%–35% of monthly profit depending on your tax band",
        ],
      },
      {
        heading: "Watch Out for the Year-One Payments on Account Shock",
        paragraphs: [
          "Many newly registered sole traders understand their first 31 January tax bill, then get blindsided by HMRC's Payments on Account. Unless your Income Tax plus Class 4 NI bill is under £1,000—or more than 80% of your total tax was already collected at source through PAYE—HMRC requires two advance 50% installments toward the next tax year.",
          "That means your very first 31 January payment covers 100% of year one PLUS an extra 50% advance toward year two (150% total), followed by another 50% payment on 31 July. Use our UK Self-Employed Tax Calculator to preview exact January and July totals ahead of time.",
        ],
      },
      {
        heading: "Ongoing Responsibilities After Registration",
        paragraphs: [
          "Once registered, keep digital records of every invoice issued and every allowable business expense receipt (retained for at least 5 years after the 31 January deadline). Monitor your rolling 12-month taxable turnover against the £90,000 VAT threshold, and check whether your gross income crosses Making Tax Digital (MTD) for Income Tax thresholds (£50,000 from April 2026, £30,000 from April 2027).",
        ],
      },
      {
        heading: "Key UK Sole Trader Deadlines to Calendar",
        paragraphs: [
          "Missing HMRC filing or payment dates triggers automatic £100 late-filing penalties immediately after 31 January, plus daily penalties and late-payment interest:",
        ],
        bullets: [
          "5 April: End of the UK tax year (snapshot your income, expenses, and mileage log)",
          "31 July: Second Payment on Account installment due (if applicable)",
          "5 October: Deadline to register as newly self-employed for the tax year just ended",
          "31 October: Paper Self-Assessment tax return deadline",
          "31 January: Online Self-Assessment filing deadline, balancing payment, and first Payment on Account",
        ],
      },
    ],
  },
  {
    slug: "w9-vs-1099-nec-explained",
    metaTitle: "W-9 vs. 1099-NEC Explained for US Freelancers",
    title: "W-9 vs. 1099-NEC Explained: What US Freelancers Need to Know",
    description:
      "Understand Form W-9 vs. Form 1099-NEC, January 31 delivery rules, 1099-K payment processor overlaps, and why you should use an EIN over your SSN.",
    region: "us",
    badge: "US Forms Guide",
    datePublished: "2026-12-20",
    lastModified: "2026-12-31",
    readTime: "6 min read",
    relatedToolHref: "/tools/us-1099-tax-calculator",
    relatedToolLabel: "Open US 1099 Tax Calculator",
    relatedGuideSlugs: [
      "us-1099-quarterly-taxes",
      "us-llc-vs-sole-proprietorship",
      "freelance-invoice-payment-terms",
    ],
    sections: [
      {
        heading: "The Simple Difference Between Form W-9 and Form 1099-NEC",
        paragraphs: [
          "Think of these two IRS forms as opposite halves of the same reporting loop. Form W-9 travels from YOU to your client before your first invoice is paid. It certifies your legal name (or single-member LLC name), business address, federal tax classification, and Taxpayer Identification Number (SSN or EIN) so the client can maintain compliant accounts payable records.",
          "Form 1099-NEC (Nonemployee Compensation) travels from your CLIENT to both you and the IRS—typically by January 31 following the tax year—summarizing the total they paid you by check, ACH, bank transfer, or cash during the year. For 2025 and prior tax years, clients had to issue a 1099-NEC when payments totaled $600 or more. Under the One Big Beautiful Bill Act (OBBBA), the reporting threshold increased to $2,000 for payments made on or after January 1, 2026 (adjusted annually for inflation starting in 2027). Because the IRS receives a matching copy, your reported Schedule C gross receipts should meet or exceed your combined 1099 totals.",
        ],
      },
      {
        heading: "Why Freelancers Should Use an EIN Instead of an SSN on W-9 Forms",
        paragraphs: [
          "Every new client asks for a signed W-9, which means sending your tax identification number over email dozens of times across your career. Applying for a free Employer Identification Number (EIN) directly on IRS.gov takes under five minutes and works immediately—even if you are a solo freelancer with no employees or LLC.",
          "Putting your EIN on Form W-9 protects your personal Social Security Number from unnecessary exposure if a client's accounting inbox is ever breached. Only send W-9 PDFs through encrypted portals or secure file links rather than unencrypted email attachments where avoidable.",
        ],
      },
      {
        heading: "4 Common 1099 Mistakes to Avoid at Tax Time",
        paragraphs: [
          "Keep these rules clear when reconciling income before filing Schedule C:",
        ],
        bullets: [
          "Report ALL income even without a 1099: Clients who paid below the reporting threshold, overseas clients, or slow payers who forgot to issue a 1099-NEC do not exempt you from reporting those earnings",
          "Do not double-count Form 1099-K payments: Client invoices paid by credit card, Stripe, or PayPal Goods & Services are reported by the payment processor on Form 1099-K—not on the client's 1099-NEC",
          "Check Box 1 accuracy immediately: If a client lists a reimbursed expense or duplicate payment that overstates your earnings, ask them to issue a corrected Form 1099-NEC before April 15",
          "Foreign clients & W-8BEN confusion: US freelancers billing UK/EU clients still submit income on US Schedule C (W-8BEN is only for non-US contractors billing US clients)",
        ],
      },
      {
        heading: "Next Steps Once Your 1099 Forms Arrive",
        paragraphs: [
          "Every January, cross-check each Form 1099-NEC and 1099-K against your business bank deposits and invoice log before preparing Schedule C and Schedule SE. Remember that clients never withhold federal or state taxes from 1099-NEC payments, so run your total net profit through our US 1099 Tax Calculator to confirm your final balance and upcoming quarterly Form 1040-ES targets.",
          "If you also hold a W-2 day job alongside 1099 side income, remember that W-2 wages count toward the Social Security wage base cap ($184,500 in 2026) and can push your freelance profit into a higher federal marginal income tax bracket—adjust your Form W-4 withholding or quarterly payments accordingly.",
        ],
      },
    ],
  },
  {
    slug: "uk-making-tax-digital-mtd-guide",
    metaTitle: "UK Making Tax Digital (MTD) Guide for Sole Traders",
    title: "UK Making Tax Digital (MTD) for Income Tax: What Sole Traders Must Prepare",
    description:
      "Plain-English guide to HMRC Making Tax Digital (MTD) for Income Tax: April 2026 (£50k) and April 2027 (£30k) thresholds, updates & software.",
    region: "uk",
    badge: "UK Compliance",
    datePublished: "2026-12-20",
    lastModified: "2026-12-31",
    readTime: "6 min read",
    relatedToolHref: "/tools/uk-self-assessment-calculator",
    relatedToolLabel: "Calculate UK Self-Assessment",
    relatedGuideSlugs: [
      "how-to-register-uk-sole-trader",
      "uk-vat-registration-threshold-guide",
      "uk-sole-trader-vs-limited-company",
    ],
    sections: [
      {
        heading: "What Is Making Tax Digital (MTD) for Income Tax?",
        paragraphs: [
          "Making Tax Digital (MTD) for Income Tax Self Assessment is HMRC's biggest change to personal tax reporting since online filing launched. Instead of submitting one annual Self-Assessment tax return once a year, qualifying sole traders and landlords must maintain digital records of income and expenses and submit four quarterly summary updates plus a year-end final declaration using HMRC-recognised compatible software.",
          "Importantly, MTD does NOT change how often you actually pay your tax bill—standard 31 January and 31 July payment deadlines (including Payments on Account) remain unchanged. What changes is the frequency and format of your digital reporting.",
        ],
      },
      {
        heading: "Who Must Join MTD — and When?",
        paragraphs: [
          "HMRC phases sole traders and property landlords into MTD based on qualifying gross income (total turnover from self-employment and property BEFORE subtracting business expenses), not net taxable profit:",
        ],
        bullets: [
          "From 6 April 2026: Mandatory for sole traders & landlords with qualifying gross income over £50,000",
          "From 6 April 2027: Expands to sole traders & landlords with qualifying gross income over £30,000",
          "Quarterly update rhythm: Standard quarters run to 5 July, 5 October, 5 January, and 5 April, due one month later (calendar-quarter elections are also available)",
          "Final Declaration: Submitted digitally by 31 January following the tax year to finalise allowances, pension relief, and non-trading income",
        ],
      },
      {
        heading: "Software & Bridging Options for Sole Traders",
        paragraphs: [
          "HMRC does not provide its own free MTD filing portal, so sole traders choose from HMRC-recognised commercial accounting software or bridging tools. Full cloud platforms such as FreeAgent (free for qualifying Mettle, NatWest, RBS, and Ulster Bank business account holders), Xero, and QuickBooks Sole Trader connect directly to UK bank feeds and send quarterly updates in a few clicks.",
          "If you prefer maintaining spreadsheets in Excel or Google Sheets, HMRC-recognised MTD bridging software provides the required digital link without forcing a full switch away from spreadsheets—always confirm Income Tax (not just VAT) compatibility on GOV.UK's official software finder.",
        ],
      },
      {
        heading: "A Simple 4-Step Preparation Checklist",
        paragraphs: [
          "Moving early avoids the panic of retroactive bookkeeping. Separate business cash into a dedicated UK bank account, categorize software/travel receipts weekly, confirm whether your gross turnover exceeded £50k or £30k in the relevant reference tax year, and run your projected tax bill through our UK Self-Employed Tax Calculator so your tax pot stays funded ahead of each deadline.",
        ],
      },
      {
        heading: "Common MTD Myths Worth Clearing Up",
        paragraphs: [
          "Understanding what MTD does and does not require helps you pick the simplest compliant workflow:",
        ],
        bullets: [
          "Myth 1 — 'I have to pay tax four times a year': False. Payment dates remain 31 January and 31 July; only the digital summary updates happen quarterly.",
          "Myth 2 — 'It applies to my net profit': False. HMRC tests qualifying GROSS turnover from sole trading and UK/overseas property combined before expenses.",
          "Myth 3 — 'Limited Company directors are included automatically': False. MTD for Income Tax applies to sole traders and landlords, not Corporation Tax returns for Ltd companies.",
        ],
      },
    ],
  },
  {
    slug: "freelance-invoice-payment-terms",
    metaTitle: "Freelance Invoice Payment Terms: Net 14 vs Net 30",
    title: "Freelance Invoice Payment Terms: Net 14, Net 30 & How to Get Paid Faster (US & UK)",
    description:
      "Learn which invoice payment terms get US and UK freelancers paid faster, how to structure deposits, and your legal late payment interest rights.",
    region: "both",
    badge: "US & UK Billing",
    datePublished: "2026-12-20",
    lastModified: "2026-12-31",
    readTime: "6 min read",
    relatedToolHref: "/tools/invoice-generator",
    relatedToolLabel: "Create a Free Invoice",
    relatedGuideSlugs: [
      "how-to-set-freelance-rates",
      "w9-vs-1099-nec-explained",
      "uk-vat-registration-threshold-guide",
    ],
    sections: [
      {
        heading: "Net 14 vs. Net 30: Which Terms Actually Get Paid Faster?",
        paragraphs: [
          "Many freelancers automatically put 'Net 30' on every invoice because they think corporate clients expect it. Yet payment-term studies consistently show that shorter windows—such as Net 14 or Net 7 for smaller deliverables—get approved faster because invoices land on the finance team's next scheduled payment run instead of sitting in a queue for a month.",
          "Just as important as the window is wording: always display an explicit calendar due date (for example, 'Due: 14 January 2027') alongside your payment terms. Ambiguous phrasing like 'Due on receipt' or 'Net 14' without a date leaves room for misinterpretation and delays.",
        ],
      },
      {
        heading: "How to Prevent Late Invoices Before Work Begins",
        paragraphs: [
          "Getting paid reliably has far more to do with onboarding and contract clarity than chasing overdue emails later:",
        ],
        bullets: [
          "Request an upfront deposit: Collect 30%–50% before kicking off fixed-price projects with new clients, with the balance tied to clear milestone delivery",
          "Confirm billing contacts early: Ask for the accounts payable email, purchase order (PO) number, and payment cycle day during onboarding—before finishing the work",
          "Offer friction-free local transfers: Include US ACH routing details or UK Faster Payments (sort code & account number) to skip 3% card processing fees and speed settlement",
          "Use automated reminders: Send a polite nudge 3 days before the due date, on the due date, and at 7 days overdue—most late payments stem from missed inboxes, not bad intent",
        ],
      },
      {
        heading: "Legal Late Payment Protections in the UK and US",
        paragraphs: [
          "In the United Kingdom, the Late Payment of Commercial Debts (Interest) Act gives freelancers and businesses a statutory right to charge 8% interest plus the Bank of England base rate on overdue B2B invoices, alongside fixed debt recovery compensation (£40 for debts up to £999.99, £70 for £1,000–£9,999.99, and £100 for £10,000+). Simply referencing this statutory right politely on overdue reminders often unlocks immediate payment.",
          "In the United States, there is no single nationwide statutory late fee percentage for freelance B2B invoices—late fees (commonly 1%–1.5% per month where allowed by state law) and kill fees must be clearly written into your signed client contract before work starts.",
        ],
      },
      {
        heading: "Receiving Cross-Border US ↔ UK Client Payments",
        paragraphs: [
          "When a UK freelancer bills a US client (or vice versa), traditional wire transfers often lose 3%–5% to hidden bank exchange-rate markups plus $15–$35 intermediary fees. Multi-currency business receiving accounts give you local US routing and UK sort code details so clients pay you domestically while you convert at transparent mid-market rates.",
          "If you are a UK freelancer invoicing a US company, keep a signed Form W-8BEN on file with your client (it certifies non-US tax status under the US-UK tax treaty so no 30% backup withholding is deducted). You report those GBP-converted earnings normally on your UK Self-Assessment return—and if invoicing a B2B client outside the UK, services are typically outside the scope of UK VAT.",
        ],
      },
    ],
  },
  {
    slug: "us-llc-vs-sole-proprietorship",
    metaTitle: "Single-Member LLC vs. Sole Proprietorship (2026)",
    title: "US Single-Member LLC vs. Sole Proprietorship: Taxes, Costs & Liability",
    description:
      "Does a US single-member LLC save taxes? Compare LLC costs, liability protection, Schedule C taxation, state fees & when S-Corp election pays off.",
    region: "us",
    badge: "US Business Structure",
    datePublished: "2026-12-20",
    lastModified: "2027-01-01",
    readTime: "6 min read",
    relatedToolHref: "/tools/us-1099-tax-calculator",
    relatedToolLabel: "Estimate Your 1099 Taxes",
    relatedGuideSlugs: [
      "us-1099-quarterly-taxes",
      "w9-vs-1099-nec-explained",
      "freelance-tax-deductions-us-uk",
    ],
    sections: [
      {
        heading: "Does Forming a Single-Member LLC Lower Your Taxes?",
        paragraphs: [
          "This is the single biggest misconception in US freelancing: forming a Single-Member LLC does NOT automatically reduce your federal or state taxes. By default, the IRS treats a single-member LLC as a 'disregarded entity'—meaning you file the exact same Schedule C, pay the exact same 15.3% self-employment tax, and qualify for the exact same business deductions and 20% QBI deduction as a Sole Proprietor.",
          "An LLC only changes your federal tax treatment if you actively elect to be taxed as an S-Corporation (Form 2553). An S-Corp election lets you split net profit between a 'reasonable salary' (subject to payroll tax) and owner distributions (exempt from SE tax)—a strategy that generally only becomes worthwhile once net profit consistently exceeds $80,000–$100,000+ after paying payroll software and corporate return preparation fees.",
        ],
      },
      {
        heading: "Real Reasons Freelancers Form an LLC",
        paragraphs: [
          "Even with identical default taxation, an LLC offers practical legal and commercial protection when operated properly:",
        ],
        bullets: [
          "Personal asset separation: Helps shield your personal savings, vehicle, and home from business lawsuits or debts—provided you never commingle personal and business funds",
          "Enterprise client credibility: Some mid-size and Fortune 500 procurement teams prefer contracting with a registered LLC rather than an individual sole proprietor",
          "Clean banking & EIN setup: Pairs smoothly with a business checking account and EIN so you keep your SSN off W-9 forms",
          "Future S-Corp flexibility: Lets you elect S-Corp taxation later without re-incorporating or re-signing client contracts",
        ],
      },
      {
        heading: "State Formation & Annual Franchise Tax Costs Vary Wildly",
        paragraphs: [
          "Before registering an LLC, check your home state's ongoing annual fees—not just the initial filing fee. States like Colorado, Ohio, and New Mexico charge minimal fees ($0–$50/year), whereas California levies an $800 annual minimum LLC franchise tax every single year regardless of profit. New York also has a one-time newspaper publication requirement that can cost hundreds of dollars depending on your county.",
          "Avoid forming an out-of-state LLC in Wyoming or Delaware purely for low fees if you live and work elsewhere—most states require you to register as a 'foreign LLC' where you physically reside, forcing you to pay annual fees in both states.",
        ],
      },
      {
        heading: "Simple Rule of Thumb for New 1099 Contractors",
        paragraphs: [
          "If you are validating a brand-new freelance service in a high-fee state like California, starting as a sole proprietor with a free EIN and strong client contract/liability insurance often makes sense first. Once revenue is steady, client size grows, or your net profit enters S-Corp territory, consult a CPA and form your domestic LLC.",
        ],
      },
      {
        heading: "How Quarterly Taxes Work After You Form an LLC",
        paragraphs: [
          "Nothing changes on your IRS Form 1040-ES quarterly schedule as a disregarded single-member LLC: you still submit estimated payments on April 15, June 15, September 15, and January 15 using your personal tax return. Only after filing Form 2553 (S-Corp election) do you run formal W-2 payroll, quarterly Form 941 payroll filings, and an annual Form 1120-S corporate return.",
        ],
      },
    ],
  },
  {
    slug: "uk-vat-registration-threshold-guide",
    metaTitle: "UK VAT Threshold for Freelancers (£90,000 Rule)",
    title: "UK VAT Registration for Freelancers: The £90,000 Threshold & Flat Rate Scheme",
    description:
      "What is the UK VAT threshold for self-employed freelancers? Learn the £90,000 rolling 12-month rule, voluntary registration, Flat Rate Scheme & B2B VAT.",
    region: "uk",
    badge: "UK VAT Guide",
    datePublished: "2026-12-20",
    lastModified: "2027-01-01",
    readTime: "6 min read",
    relatedToolHref: "/tools/uk-vat-calculator",
    relatedToolLabel: "Open UK VAT Calculator",
    relatedGuideSlugs: [
      "uk-making-tax-digital-mtd-guide",
      "how-to-register-uk-sole-trader",
      "uk-sole-trader-vs-limited-company",
    ],
    sections: [
      {
        heading: "How the Rolling 12-Month £90,000 VAT Threshold Works",
        paragraphs: [
          "A widespread myth among UK freelancers is that the £90,000 VAT registration threshold resets every 6 April along with the tax year. It does not. HMRC requires you to check your VAT-taxable turnover at the end of EVERY calendar month looking back across the previous 12 consecutive months.",
          "If your rolling 12-month taxable turnover crosses £90,000—OR if you sign a contract meaning you expect to exceed £90,000 in the next 30 days alone—you must notify HMRC within 30 days. Missing the deadline triggers backdated VAT liabilities (often paid out of your own pocket) plus late registration penalties.",
        ],
      },
      {
        heading: "B2B vs. B2C Clients: Why Client Type Determines the Real Impact",
        paragraphs: [
          "Crossing the VAT threshold feels completely different depending on who pays your invoices:",
        ],
        bullets: [
          "VAT-registered UK B2B clients: Adding 20% VAT is usually neutral because those businesses reclaim the VAT on their own return—and you can start reclaiming VAT on laptops, software, and equipment",
          "Consumers (B2C) & non-VAT-registered small businesses: Clients cannot reclaim VAT, so charging 20% effectively raises your price by 20% (or squeezes your profit margin if you absorb it)",
          "Overseas / US B2B clients: Most digital and consulting services supplied to B2B customers outside the UK are 'outside the scope' of UK VAT and generally do not count toward the £90,000 UK threshold—confirm place-of-supply rules with an accountant",
        ],
      },
      {
        heading: "Standard VAT vs. the Flat Rate Scheme",
        paragraphs: [
          "Under Standard VAT accounting, you charge 20% on UK taxable invoices, subtract the VAT you paid on business purchases, and remit the difference to HMRC quarterly via Making Tax Digital (MTD) software. HMRC's Flat Rate Scheme simplifies admin for businesses under £150,000 turnover by letting you pay a single fixed percentage of gross VAT-inclusive turnover instead of tracking input VAT on small receipts.",
          "However, most solo freelancers and IT/marketing consultants spend less than 2% of turnover on physical goods, placing them in HMRC's 16.5% 'limited cost trader' category—which often works out very close to (or worse than) Standard VAT once lost input VAT on equipment and software is counted. Always run both numbers before electing the Flat Rate Scheme.",
        ],
      },
      {
        heading: "Voluntary VAT Registration Below £90,000",
        paragraphs: [
          "Even if you earn £45,000–£75,000, voluntary registration can make sense if all your clients are VAT-registered UK companies and you plan major business equipment purchases, since you immediately reclaim 20% VAT on eligible hardware and SaaS bills. Check your quotes quickly using our UK VAT Calculator before issuing invoices.",
          "Once registered, you must keep digital VAT records and submit quarterly returns through Making Tax Digital (MTD) for VAT software—and include your 9-digit VAT number, net subtotal, VAT rate, VAT amount, and gross total on every invoice issued to UK taxable clients.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
