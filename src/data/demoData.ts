export interface FirmIdentity {
  firmName: string;
  sebiRegNo: string;
  entityType: string;
  complianceFramework: string;
  engineeredBy: string;
  nodalOfficer: {
    name: string;
    designation: string;
    email: string;
    phone: string;
    hours: string;
  };
  statusPills: string[];
}

export interface ComplaintRow {
  source: string;
  received: number;
  resolved: number;
  pendingOver3Months: number;
  avgResolutionDays: string;
  isTotal?: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceLabel: string;
  amountInr: number;
  billingCycle: string;
  badge?: string;
  features: string[];
}

export type CallAction = 'BUY' | 'HOLD' | 'EXIT';
export type CallStatus = 'Active' | 'Closed';

export interface ResearchCall {
  id: string;
  ticker: string;
  companyName: string;
  segment: 'Large Cap' | 'Mid Cap';
  action: CallAction;
  status: CallStatus;
  entryZone: string;
  target: string;
  stopLoss: string;
  horizon: string;
  publishedAtIst: string;
  rationale: {
    thesis: string;
    financialInterest: 'No' | 'Yes';
    conflictNote: string;
    disclaimer: string;
  };
}

export interface ProtectedReport {
  id: string;
  title: string;
  category: string;
  publishedAtIst: string;
  pages: number;
  fileSize: string;
  imageUrl: string;
  summary: string;
  highlights: string[];
  keyMetrics: { label: string; value: string }[];
}

export const FIRM_IDENTITY: FirmIdentity = {
  firmName: 'ArthaPulse Research Desk',
  sebiRegNo: 'INH000099999 (Demo)',
  entityType: 'Individual / Corporate RA',
  complianceFramework: 'SEBI (Research Analysts) Regulations, 2014',
  engineeredBy: 'vintushtech (100% Ownership)',
  nodalOfficer: {
    name: 'Raghavendra Kulkarni',
    designation: 'Principal & Compliance Nodal Officer',
    email: 'compliance@arthapulse-demo.in',
    phone: '+91 22 4000 9900',
    hours: 'Mon - Fri, 09:30 AM - 06:00 PM IST',
  },
  statusPills: [
    'Investor Charter Live',
    'SCORES 2.0 & SMART ODR Linked',
    'WCAG 2.2 AA Ready',
  ],
};

export const COMPLAINT_DATA: Record<'monthly' | 'annual', ComplaintRow[]> = {
  monthly: [
    {
      source: 'Directly from Investors',
      received: 2,
      resolved: 2,
      pendingOver3Months: 0,
      avgResolutionDays: '3.5',
    },
    {
      source: 'SEBI (SCORES 2.0)',
      received: 1,
      resolved: 1,
      pendingOver3Months: 0,
      avgResolutionDays: '5.0',
    },
    {
      source: 'Other Sources (SMART ODR / Exchange)',
      received: 0,
      resolved: 0,
      pendingOver3Months: 0,
      avgResolutionDays: '-',
    },
    {
      source: 'Grand Total (November 2026)',
      received: 3,
      resolved: 3,
      pendingOver3Months: 0,
      avgResolutionDays: '4.0',
      isTotal: true,
    },
  ],
  annual: [
    {
      source: 'Directly from Investors',
      received: 14,
      resolved: 14,
      pendingOver3Months: 0,
      avgResolutionDays: '4.2',
    },
    {
      source: 'SEBI (SCORES 2.0)',
      received: 5,
      resolved: 5,
      pendingOver3Months: 0,
      avgResolutionDays: '6.1',
    },
    {
      source: 'Other Sources (SMART ODR / Exchange)',
      received: 2,
      resolved: 2,
      pendingOver3Months: 0,
      avgResolutionDays: '7.0',
    },
    {
      source: 'Grand Total (FY 2025 - 2026)',
      received: 21,
      resolved: 21,
      pendingOver3Months: 0,
      avgResolutionDays: '4.9',
      isTotal: true,
    },
  ],
};

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'quarterly-research',
    name: 'Quarterly Research',
    priceLabel: 'INR 4,999',
    amountInr: 4999,
    billingCycle: 'Per Quarter (Incl. GST)',
    badge: 'Most Popular',
    features: [
      'Weekly Large & Mid Cap equity research notes',
      'Real-time entry, target & stop-loss alerts',
      'Watermarked PDF/UA reports in Subscriber Vault',
    ],
  },
  {
    id: 'annual-alpha',
    name: 'Annual Alpha Desk',
    priceLabel: 'INR 14,999',
    amountInr: 14999,
    billingCycle: 'Per Year (Save 25%)',
    badge: 'Best Value',
    features: [
      'All Quarterly Research deliverables + Model Portfolio',
      'Quarterly earnings deep-dive & sector playbooks',
      'Priority Nodal Officer & compliance desk support',
    ],
  },
  {
    id: 'hni-desk',
    name: 'HNI Thematic Brief',
    priceLabel: 'INR 24,999',
    amountInr: 24999,
    billingCycle: 'Per Year (Incl. GST)',
    features: [
      'Full institutional-grade thematic & macro coverage',
      'Device-locked DRM vault with audit trail',
      'Direct analyst Q&A webinar access every month',
    ],
  },
];

export const RESEARCH_CALLS: ResearchCall[] = [
  {
    id: 'call-1',
    ticker: 'HDFCBANK',
    companyName: 'HDFC Bank Ltd.',
    segment: 'Large Cap',
    action: 'BUY',
    status: 'Active',
    entryZone: 'INR 1,710 - 1,745',
    target: 'INR 1,980',
    stopLoss: 'INR 1,620',
    horizon: '6 - 9 Months',
    publishedAtIst: '18 Dec 2026, 09:45 AM IST',
    rationale: {
      thesis:
        'Credit-deposit ratio normalization and steady CASA traction support NIM recovery over the next 3 quarters. Asset quality remains benign with stable slippages.',
      financialInterest: 'No',
      conflictNote:
        'ArthaPulse Research Desk and its associates hold no proprietary or personal financial interest in HDFCBANK as of the date of publication.',
      disclaimer:
        'Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.',
    },
  },
  {
    id: 'call-2',
    ticker: 'TCS',
    companyName: 'Tata Consultancy Services Ltd.',
    segment: 'Large Cap',
    action: 'HOLD',
    status: 'Active',
    entryZone: 'INR 4,050 - 4,120',
    target: 'INR 4,480',
    stopLoss: 'INR 3,890',
    horizon: '9 - 12 Months',
    publishedAtIst: '15 Dec 2026, 02:15 PM IST',
    rationale: {
      thesis:
        'BFSI deal pipeline in North America shows gradual recovery while operating margins remain resilient near 25%. Existing subscribers may hold for medium-term target.',
      financialInterest: 'No',
      conflictNote:
        'No material conflict of interest or compensation received from the subject company in the past 12 months.',
      disclaimer:
        'Investment in securities market are subject to market risks. Read all the related documents carefully before investing.',
    },
  },
  {
    id: 'call-3',
    ticker: 'TRENT',
    companyName: 'Trent Ltd.',
    segment: 'Large Cap',
    action: 'EXIT',
    status: 'Closed',
    entryZone: 'INR 5,180 - 5,260',
    target: 'INR 6,150 (Achieved)',
    stopLoss: 'INR 4,880',
    horizon: '4 - 6 Months',
    publishedAtIst: '10 Dec 2026, 11:20 AM IST',
    rationale: {
      thesis:
        'Target price of INR 6,150 achieved (+17.8% from entry zone). Valuation multiples now price in near-term store expansion upside; booking full profits.',
      financialInterest: 'No',
      conflictNote:
        'No proprietary position held by the Research Analyst or immediate relatives.',
      disclaimer:
        'Past performance is not indicative of future returns. Market-risk disclosures apply.',
    },
  },
  {
    id: 'call-4',
    ticker: 'PERSISTENT',
    companyName: 'Persistent Systems Ltd.',
    segment: 'Mid Cap',
    action: 'BUY',
    status: 'Active',
    entryZone: 'INR 5,420 - 5,510',
    target: 'INR 6,290',
    stopLoss: 'INR 5,100',
    horizon: '6 - 12 Months',
    publishedAtIst: '08 Dec 2026, 10:05 AM IST',
    rationale: {
      thesis:
        'Consistent TCV wins in healthcare and hi-tech verticals alongside AI-led platform engineering demand provide strong earnings visibility.',
      financialInterest: 'No',
      conflictNote:
        'No conflict of interest or investment banking relationship with the issuer.',
      disclaimer:
        'Investment in securities market are subject to market risks. Read all the related documents carefully before investing.',
    },
  },
];

export const PROTECTED_REPORTS: ProtectedReport[] = [
  {
    id: 'rep-1',
    title: 'Q4 FY26 Banking & NBFC Credit Cycle Outlook',
    category: 'Sector Deep-Dive',
    publishedAtIst: '18 Dec 2026, 09:30 AM IST',
    pages: 18,
    fileSize: '1.4 MB',
    imageUrl: '/images/report-banking.webp',
    summary:
      'Comprehensive margin, deposit growth, and unsecured credit normalization analysis across 12 scheduled commercial banks.',
    highlights: [
      'System credit growth projected at 12.8% YoY with improving deposit mobilization.',
      'Large private banks trade at 1.9x - 2.3x 1-year forward P/B, below 5-year mean.',
      'Top coverage pick: HDFCBANK (BUY, Target INR 1,980).',
    ],
    keyMetrics: [
      { label: 'Coverage Universe', value: '12 Banks' },
      { label: 'Avg. ROE Estimate', value: '15.8%' },
      { label: 'Risk Rating', value: 'Moderate' },
    ],
  },
  {
    id: 'rep-2',
    title: 'Indian IT Services: AI Spend & Deal Pipeline Tracker',
    category: 'Quarterly Playbook',
    publishedAtIst: '14 Dec 2026, 04:00 PM IST',
    pages: 22,
    fileSize: '1.8 MB',
    imageUrl: '/images/report-it.webp',
    summary:
      'Evaluation of Tier-1 and Mid-Cap IT deal wins, GenAI pilot-to-production conversion, and FY27 constant-currency guidance.',
    highlights: [
      'Mid-cap engineering R&D firms outpace Tier-1 peers by 420 bps in TCV growth.',
      'US BFSI discretionary spend stabilizing after 5 quarters of caution.',
      'Model stance: HOLD on TCS, BUY on PERSISTENT.',
    ],
    keyMetrics: [
      { label: 'Companies Tracked', value: '9 IT Firms' },
      { label: 'Median EBIT Margin', value: '21.4%' },
      { label: 'Horizon', value: '9 - 12 Months' },
    ],
  },
  {
    id: 'rep-3',
    title: 'Model Portfolio Rebalance Note - December 2026',
    category: 'Model Portfolio',
    publishedAtIst: '10 Dec 2026, 11:30 AM IST',
    pages: 10,
    fileSize: '860 KB',
    imageUrl: '/images/report-portfolio.webp',
    summary:
      'Monthly allocation review detailing profit booking in TRENT and redeployment into quality large-cap financials.',
    highlights: [
      'Booked +17.8% realized gain on TRENT following target achievement.',
      'Increased Large Cap allocation to 68% to manage near-term volatility.',
      'Cash buffer maintained at 8% for tactical Q4 earnings opportunities.',
    ],
    keyMetrics: [
      { label: 'Active Positions', value: '11 Stocks' },
      { label: 'Large Cap Weight', value: '68%' },
      { label: 'Cash Buffer', value: '8%' },
    ],
  },
];

export const DEFAULT_SUBSCRIBER = {
  name: 'Ananya Verma',
  email: 'ananya.investor@example.in',
  planId: 'quarterly-research',
};
