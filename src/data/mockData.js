import { DEMO_DISCLAIMER } from '../services/predictionService';

export const INITIAL_USER_PROFILE = {
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@creditai.demo',
  phone: '+91 98765 43210',
  city: 'Bengaluru, India',
  occupation: 'Senior Product Analyst',
  role: 'Applicant / Demo User',
  memberSince: '2026',
  bio: 'Exploring credit readiness and optimizing debt-to-income health ahead of travel rewards card application.',
};

export const INITIAL_NOTIFICATION_PREFS = {
  assessmentSummaryEmail: true,
  eligibilityTips: true,
  securityAlerts: true,
  productUpdates: false,
};

export const INITIAL_ASSESSMENTS = [
  {
    id: 'CAI-48219',
    date: '2026-12-04',
    applicantName: 'Aarav Sharma',
    occupation: 'Product Analyst',
    annualIncome: 1150000,
    monthlyObligations: 18500,
    dtiPercent: 19,
    probability: 86,
    status: 'Likely Approved',
    riskTier: 'Low Risk',
    isDemo: true,
    disclaimer: DEMO_DISCLAIMER,
    positiveFactors: [
      {
        title: 'Strong Annual Income',
        detail: 'Reported annual income of ₹11,50,000 provides comfortable repayment capacity.',
      },
      {
        title: 'Healthy Obligation Ratio',
        detail: 'Monthly obligations consume only 19% of estimated monthly income.',
      },
      {
        title: 'Consistent On-Time Payment Record',
        detail: 'Zero recent missed or delayed payments in the past 24 months.',
      },
    ],
    negativeFactors: [
      {
        title: 'No Major Red Flags Detected',
        detail: 'Balanced financial metrics across employment tenure and active credit lines.',
      },
    ],
    suggestions: [
      'Keep credit card utilization below 30% prior to submitting a formal bank application.',
      'Avoid multiple new credit inquiries within a 90-day window.',
    ],
    factorImpacts: [
      { factor: 'Payment Behaviour', impact: 15 },
      { factor: 'Annual Income', impact: 14 },
      { factor: 'Debt-to-Income Ratio', impact: 13 },
      { factor: 'Credit History Length', impact: 8 },
      { factor: 'Employment Stability', impact: 7 },
    ],
    applicantSummary: {
      fullName: 'Aarav Sharma',
      age: 28,
      gender: 'Male',
      educationLevel: 'Postgraduate',
      maritalStatus: 'Single',
      employmentStatus: 'Salaried (Full-Time)',
      occupation: 'Product Analyst',
      annualIncome: 1150000,
      yearsEmployed: 4,
      existingLoans: 'Single Loan (Education/Auto)',
      monthlyObligations: 18500,
      activeCards: 2,
      creditHistoryYears: 5,
      paymentHistory: 'Always On Time',
    },
  },
  {
    id: 'CAI-47904',
    date: '2026-11-26',
    applicantName: 'Priya Nair',
    occupation: 'UI/UX Designer',
    annualIncome: 680000,
    monthlyObligations: 21000,
    dtiPercent: 37,
    probability: 64,
    status: 'Needs Improvement',
    riskTier: 'Moderate Risk',
    isDemo: true,
    disclaimer: DEMO_DISCLAIMER,
    positiveFactors: [
      {
        title: 'Stable Mid-Tier Income',
        detail: 'Annual income of ₹6,80,000 meets standard entry-to-mid card thresholds.',
      },
      {
        title: 'Consistent On-Time Payment Record',
        detail: 'On-time repayments support positive creditworthiness.',
      },
    ],
    negativeFactors: [
      {
        title: 'Moderate Obligation Burden',
        detail: 'Obligations take up 37% of monthly income, slightly above ideal underwriting comfort.',
      },
    ],
    suggestions: [
      'Lower existing monthly EMI obligations before applying for a higher credit limit.',
      'Maintain 6 more months of clean repayment history.',
    ],
    factorImpacts: [
      { factor: 'Payment Behaviour', impact: 15 },
      { factor: 'Annual Income', impact: 8 },
      { factor: 'Debt-to-Income Ratio', impact: 4 },
      { factor: 'Credit History Length', impact: 3 },
      { factor: 'Employment Stability', impact: 5 },
    ],
    applicantSummary: {
      fullName: 'Priya Nair',
      age: 26,
      gender: 'Female',
      educationLevel: 'Graduate',
      maritalStatus: 'Single',
      employmentStatus: 'Salaried (Full-Time)',
      occupation: 'UI/UX Designer',
      annualIncome: 680000,
      yearsEmployed: 3,
      existingLoans: 'Single Loan (Education/Auto)',
      monthlyObligations: 21000,
      activeCards: 1,
      creditHistoryYears: 3,
      paymentHistory: 'Always On Time',
    },
  },
  {
    id: 'CAI-47512',
    date: '2026-11-18',
    applicantName: 'Rohan Deshmukh',
    occupation: 'Retail Store Owner',
    annualIncome: 420000,
    monthlyObligations: 24500,
    dtiPercent: 70,
    probability: 34,
    status: 'Likely Rejected',
    riskTier: 'Elevated Risk',
    isDemo: true,
    disclaimer: DEMO_DISCLAIMER,
    positiveFactors: [
      {
        title: 'Established Credit Track Record',
        detail: '4 years of active credit history provides longitudinal repayment data.',
      },
    ],
    negativeFactors: [
      {
        title: 'High Monthly Financial Obligations',
        detail: 'Obligations represent ~70% of monthly income, signaling elevated repayment strain.',
      },
      {
        title: 'Occasional Delayed Payments',
        detail: 'Minor payment delays reduce automated approval confidence.',
      },
    ],
    suggestions: [
      'Reduce recurring monthly EMIs so total obligations drop below 35% of monthly income.',
      'Enable auto-debit to ensure 6 consecutive months of on-time payments.',
    ],
    factorImpacts: [
      { factor: 'Debt-to-Income Ratio', impact: -16 },
      { factor: 'Payment Behaviour', impact: -6 },
      { factor: 'Existing Loan Load', impact: -8 },
      { factor: 'Credit History Length', impact: 8 },
      { factor: 'Annual Income', impact: 2 },
    ],
    applicantSummary: {
      fullName: 'Rohan Deshmukh',
      age: 34,
      gender: 'Male',
      educationLevel: 'Graduate',
      maritalStatus: 'Married',
      employmentStatus: 'Self-Employed / Business',
      occupation: 'Retail Store Owner',
      annualIncome: 420000,
      yearsEmployed: 5,
      existingLoans: 'Multiple Loans',
      monthlyObligations: 24500,
      activeCards: 3,
      creditHistoryYears: 4,
      paymentHistory: 'Occasional Minor Delay',
    },
  },
  {
    id: 'CAI-46981',
    date: '2026-11-05',
    applicantName: 'Meera Krishnan',
    occupation: 'Software Engineer',
    annualIncome: 1480000,
    monthlyObligations: 14000,
    dtiPercent: 11,
    probability: 91,
    status: 'Likely Approved',
    riskTier: 'Low Risk',
    isDemo: true,
    disclaimer: DEMO_DISCLAIMER,
    positiveFactors: [
      {
        title: 'Strong Annual Income',
        detail: 'Reported annual income of ₹14,80,000 exceeds premium card benchmarks.',
      },
      {
        title: 'Healthy Obligation Ratio',
        detail: 'Only 11% of monthly income goes toward existing obligations.',
      },
      {
        title: 'Consistent On-Time Payment Record',
        detail: 'Unblemished payment record across 6 years.',
      },
    ],
    negativeFactors: [
      {
        title: 'No Major Red Flags Detected',
        detail: 'Strong financial profile across all assessment dimensions.',
      },
    ],
    suggestions: [
      'Profile is well-positioned for cashback or travel reward card tiers.',
    ],
    factorImpacts: [
      { factor: 'Payment Behaviour', impact: 15 },
      { factor: 'Annual Income', impact: 14 },
      { factor: 'Debt-to-Income Ratio', impact: 13 },
      { factor: 'Credit History Length', impact: 8 },
      { factor: 'Employment Stability', impact: 7 },
    ],
    applicantSummary: {
      fullName: 'Meera Krishnan',
      age: 30,
      gender: 'Female',
      educationLevel: 'Postgraduate',
      maritalStatus: 'Married',
      employmentStatus: 'Salaried (Full-Time)',
      occupation: 'Software Engineer',
      annualIncome: 1480000,
      yearsEmployed: 6,
      existingLoans: 'None',
      monthlyObligations: 14000,
      activeCards: 2,
      creditHistoryYears: 6,
      paymentHistory: 'Always On Time',
    },
  },
  {
    id: 'CAI-46310',
    date: '2026-10-22',
    applicantName: 'Kabir Verma',
    occupation: 'Marketing Associate',
    annualIncome: 380000,
    monthlyObligations: 11000,
    dtiPercent: 35,
    probability: 58,
    status: 'Needs Improvement',
    riskTier: 'Moderate Risk',
    isDemo: true,
    disclaimer: DEMO_DISCLAIMER,
    positiveFactors: [
      {
        title: 'No Competing Loan Liabilities',
        detail: 'Zero active personal or auto loans keeps fixed risk lower.',
      },
    ],
    negativeFactors: [
      {
        title: 'Thin or New Credit File',
        detail: 'Less than 1 year of credit history limits predictability.',
      },
    ],
    suggestions: [
      'Consider a starter or secured credit card to establish 12+ months of payment history.',
    ],
    factorImpacts: [
      { factor: 'Existing Loan Load', impact: 5 },
      { factor: 'Credit History Length', impact: -6 },
      { factor: 'Annual Income', impact: 2 },
      { factor: 'Debt-to-Income Ratio', impact: 4 },
    ],
    applicantSummary: {
      fullName: 'Kabir Verma',
      age: 23,
      gender: 'Male',
      educationLevel: 'Graduate',
      maritalStatus: 'Single',
      employmentStatus: 'Salaried (Full-Time)',
      occupation: 'Marketing Associate',
      annualIncome: 380000,
      yearsEmployed: 1,
      existingLoans: 'None',
      monthlyObligations: 11000,
      activeCards: 0,
      creditHistoryYears: 0.5,
      paymentHistory: 'No Prior Credit History',
    },
  },
  {
    id: 'CAI-45890',
    date: '2026-10-08',
    applicantName: 'Ananya Chatterjee',
    occupation: 'Chartered Accountant',
    annualIncome: 1320000,
    monthlyObligations: 22000,
    dtiPercent: 20,
    probability: 88,
    status: 'Likely Approved',
    riskTier: 'Low Risk',
    isDemo: true,
    disclaimer: DEMO_DISCLAIMER,
    positiveFactors: [
      {
        title: 'Strong Annual Income',
        detail: 'Annual income of ₹13,20,000 supports high creditworthiness.',
      },
      {
        title: 'Consistent Employment Tenure',
        detail: '7 years of continuous professional practice.',
      },
    ],
    negativeFactors: [
      {
        title: 'No Major Red Flags Detected',
        detail: 'Well-balanced debt obligations and clean payment record.',
      },
    ],
    suggestions: [
      'Maintain low revolving balances across active cards.',
    ],
    factorImpacts: [
      { factor: 'Payment Behaviour', impact: 15 },
      { factor: 'Annual Income', impact: 14 },
      { factor: 'Debt-to-Income Ratio', impact: 13 },
      { factor: 'Employment Stability', impact: 7 },
    ],
    applicantSummary: {
      fullName: 'Ananya Chatterjee',
      age: 32,
      gender: 'Female',
      educationLevel: 'Postgraduate',
      maritalStatus: 'Married',
      employmentStatus: 'Self-Employed / Business',
      occupation: 'Chartered Accountant',
      annualIncome: 1320000,
      yearsEmployed: 7,
      existingLoans: 'Single Loan (Education/Auto)',
      monthlyObligations: 22000,
      activeCards: 2,
      creditHistoryYears: 7,
      paymentHistory: 'Always On Time',
    },
  },
];

export const MONTHLY_ACTIVITY_DATA = [
  { month: 'Jul', approved: 8, review: 4, rejected: 2 },
  { month: 'Aug', approved: 11, review: 5, rejected: 3 },
  { month: 'Sep', approved: 14, review: 4, rejected: 2 },
  { month: 'Oct', approved: 13, review: 6, rejected: 3 },
  { month: 'Nov', approved: 17, review: 5, rejected: 2 },
  { month: 'Dec', approved: 19, review: 4, rejected: 1 },
];

export const LANDING_STEPS = [
  {
    step: '01',
    title: 'Enter Personal & Career Details',
    description: 'Share basic demographic, education, and employment tenure details in a guided 4-step flow.',
  },
  {
    step: '02',
    title: 'Add Financial Snapshot',
    description: 'Provide annual income, monthly obligations, active cards, and repayment behaviour—no sensitive bank logins required.',
  },
  {
    step: '03',
    title: 'AI Eligibility Evaluation',
    description: 'Currently demonstrated with transparent frontend rules; designed to connect to a FastAPI + Scikit-learn ML pipeline.',
  },
  {
    step: '04',
    title: 'Review Factors & Roadmap',
    description: 'Inspect approval likelihood, positive drivers, risk areas, and actionable suggestions before submitting a bank application.',
  },
];

export const LANDING_FAQS = [
  {
    question: 'Does checking eligibility on CreditAI affect my real credit score?',
    answer:
      'No. CreditAI performs a self-reported eligibility pre-check and does not trigger a hard credit bureau inquiry. Moreover, the current release operates strictly as a frontend demonstration.',
  },
  {
    question: 'Are the eligibility percentages generated by a live Machine Learning model right now?',
    answer:
      'Not yet. In the current project phase, the complete React + Material UI frontend uses a clearly separated placeholder service (`predictionService.js`) with sample heuristic logic. Integration with a Python FastAPI backend and trained Scikit-learn model is scheduled for the next phase.',
  },
  {
    question: 'What factors influence credit card approval likelihood most?',
    answer:
      'Key drivers include annual income relative to monthly obligations (debt-to-income ratio), previous payment consistency, credit history length, existing loan load, and employment stability.',
  },
  {
    question: 'Can I save or compare multiple assessments?',
    answer:
      'Yes. Every assessment you submit in the application is added to your local Assessment History table, where you can filter by status, search applicants, and reopen detailed reports.',
  },
  {
    question: 'Is my personal financial data stored on an external server?',
    answer:
      'At this frontend stage, all data remains locally in your browser session state. When backend integration is added, data persistence will use encrypted REST APIs and MongoDB storage.',
  },
];
