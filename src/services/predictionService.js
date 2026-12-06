/**
 * CreditAI Prediction Service (Frontend Placeholder / Demo Layer)
 * ---------------------------------------------------------------------------
 * IMPORTANT DEVELOPMENT NOTE:
 * This module deliberately decouples eligibility evaluation from React UI
 * components. Currently, it runs a deterministic frontend demonstration
 * heuristic to preview user journeys and dashboard visualizations.
 *
 * Future Integration Target:
 *   Backend: Python + FastAPI
 *   ML Model: Scikit-learn classification pipeline (e.g. Random Forest / XGBoost)
 *   Endpoint: POST /api/v1/predictions/evaluate
 *
 * When the FastAPI backend is ready, replace the internal implementation of
 * `evaluateEligibility` with a `fetch` / `axios` call to `FUTURE_API_CONFIG.evaluateUrl`
 * while preserving the returned response contract.
 */

export const FUTURE_API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
  endpoints: {
    evaluate: '/predictions/evaluate',
    history: '/assessments',
    authLogin: '/auth/login',
    authRegister: '/auth/register',
  },
  isBackendConnected: false,
};

export const DEMO_DISCLAIMER =
  'Frontend Demonstration Estimate Only: This result is generated using sample frontend rules to preview the CreditAI interface. It is not an actual Machine Learning prediction or a real financial credit decision.';

/**
 * Evaluates applicant eligibility using transparent, non-ML frontend demo logic.
 * Simulates network latency so loading states and UX transitions work realistically.
 *
 * @param {Object} applicantData - Validated form fields from the multi-step assessment
 * @returns {Promise<Object>} Structured prediction demo result
 */
export async function evaluateEligibility(applicantData) {
  await new Promise((resolve) => setTimeout(resolve, 900));

  const annualIncome = Number(applicantData.annualIncome) || 0;
  const monthlyIncome = annualIncome / 12;
  const monthlyObligations = Number(applicantData.monthlyObligations) || 0;
  const dtiRatio = monthlyIncome > 0 ? monthlyObligations / monthlyIncome : 1;
  const yearsEmployed = Number(applicantData.yearsEmployed) || 0;
  const creditHistoryYears = Number(applicantData.creditHistoryYears) || 0;
  const activeCards = Number(applicantData.activeCards) || 0;
  const existingLoans = applicantData.existingLoans;
  const paymentHistory = applicantData.paymentHistory;
  const employmentStatus = applicantData.employmentStatus;
  const educationLevel = applicantData.educationLevel;
  const age = Number(applicantData.age) || 25;

  let score = 52;
  const positiveFactors = [];
  const negativeFactors = [];
  const suggestions = [];
  const factorImpacts = [];

  // 1. Income evaluation
  if (annualIncome >= 900000) {
    score += 14;
    factorImpacts.push({ factor: 'Annual Income', impact: 14 });
    positiveFactors.push({
      title: 'Strong Annual Income',
      detail: `Reported annual income of ₹${annualIncome.toLocaleString('en-IN')} provides comfortable repayment capacity.`,
    });
  } else if (annualIncome >= 450000) {
    score += 8;
    factorImpacts.push({ factor: 'Annual Income', impact: 8 });
    positiveFactors.push({
      title: 'Stable Mid-Tier Income',
      detail: `Annual income of ₹${annualIncome.toLocaleString('en-IN')} meets standard entry-to-mid card thresholds.`,
    });
  } else if (annualIncome >= 250000) {
    score += 2;
    factorImpacts.push({ factor: 'Annual Income', impact: 2 });
    suggestions.push(
      'Consider starter or secured credit cards tailored for developing income brackets before applying for premium tiers.'
    );
  } else {
    score -= 10;
    factorImpacts.push({ factor: 'Annual Income', impact: -10 });
    negativeFactors.push({
      title: 'Low Annual Income Threshold',
      detail: 'Reported income is below typical unsecured credit card underwriting benchmarks.',
    });
    suggestions.push(
      'Build supplementary documented income or explore a fixed-deposit-backed credit card to establish eligibility.'
    );
  }

  // 2. Debt-to-Income (Obligations vs Monthly Income)
  if (dtiRatio <= 0.25) {
    score += 13;
    factorImpacts.push({ factor: 'Debt-to-Income Ratio', impact: 13 });
    positiveFactors.push({
      title: 'Healthy Obligation Ratio',
      detail: `Monthly obligations consume only ${Math.round(dtiRatio * 100)}% of estimated monthly income, leaving strong disposable headroom.`,
    });
  } else if (dtiRatio <= 0.45) {
    score += 4;
    factorImpacts.push({ factor: 'Debt-to-Income Ratio', impact: 4 });
  } else {
    score -= 16;
    factorImpacts.push({ factor: 'Debt-to-Income Ratio', impact: -16 });
    negativeFactors.push({
      title: 'High Monthly Financial Obligations',
      detail: `Obligations represent ~${Math.round(dtiRatio * 100)}% of monthly income, signaling elevated repayment strain.`,
    });
    suggestions.push(
      'Reduce recurring monthly EMIs or outstanding balances so obligations stay below 35% of monthly income.'
    );
  }

  // 3. Payment behaviour
  if (paymentHistory === 'Always On Time') {
    score += 15;
    factorImpacts.push({ factor: 'Payment Behaviour', impact: 15 });
    positiveFactors.push({
      title: 'Consistent On-Time Payment Record',
      detail: 'Zero recent missed or delayed payments is one of the strongest positive underwriting signals.',
    });
  } else if (paymentHistory === 'Occasional Minor Delay') {
    score -= 6;
    factorImpacts.push({ factor: 'Payment Behaviour', impact: -6 });
    negativeFactors.push({
      title: 'Occasional Delayed Payments',
      detail: 'Even minor late payments can reduce automated credit scoring confidence.',
    });
    suggestions.push(
      'Enable auto-debit for minimum or full statement dues for 6 consecutive months to strengthen payment reliability.'
    );
  } else if (paymentHistory === 'Frequent Delays / Defaults') {
    score -= 22;
    factorImpacts.push({ factor: 'Payment Behaviour', impact: -22 });
    negativeFactors.push({
      title: 'Repeated Late Payments or Defaults',
      detail: 'History of frequent payment delays significantly elevates credit risk.',
    });
    suggestions.push(
      'Prioritize clearing overdue accounts and maintaining an uninterrupted 6–12 month on-time repayment streak.'
    );
  } else {
    score -= 2;
    factorImpacts.push({ factor: 'Payment Behaviour', impact: -2 });
    suggestions.push(
      'With limited prior payment history, starting with a low-limit card or small credit line helps build verifiable data.'
    );
  }

  // 4. Credit History Duration
  if (creditHistoryYears >= 4) {
    score += 8;
    factorImpacts.push({ factor: 'Credit History Length', impact: 8 });
    positiveFactors.push({
      title: 'Established Credit Track Record',
      detail: `${creditHistoryYears} years of credit history offers reliable longitudinal repayment visibility.`,
    });
  } else if (creditHistoryYears >= 1) {
    score += 3;
    factorImpacts.push({ factor: 'Credit History Length', impact: 3 });
  } else {
    score -= 6;
    factorImpacts.push({ factor: 'Credit History Length', impact: -6 });
    negativeFactors.push({
      title: 'Thin or New Credit File',
      detail: 'Under 1 year of credit history limits historical risk assessment.',
    });
    suggestions.push(
      'Maintain an active credit account in good standing over time; avoid closing your oldest credit line.'
    );
  }

  // 5. Employment Stability
  if (
    (employmentStatus === 'Salaried (Full-Time)' || employmentStatus === 'Self-Employed / Business') &&
    yearsEmployed >= 2
  ) {
    score += 7;
    factorImpacts.push({ factor: 'Employment Stability', impact: 7 });
    positiveFactors.push({
      title: 'Consistent Employment Tenure',
      detail: `${yearsEmployed} years in ${employmentStatus.toLowerCase()} reflects steady income continuity.`,
    });
  } else if (employmentStatus === 'Unemployed' || employmentStatus === 'Student') {
    score -= 10;
    factorImpacts.push({ factor: 'Employment Stability', impact: -10 });
    negativeFactors.push({
      title: 'Non-Salaried / Transitional Income Status',
      detail: `${employmentStatus} status often faces stricter verification for standard unsecured cards.`,
    });
    suggestions.push(
      'If currently studying or transitioning roles, look into student-specific or co-applicant credit products.'
    );
  } else {
    factorImpacts.push({ factor: 'Employment Stability', impact: 1 });
  }

  // 6. Existing loans & active cards
  if (existingLoans === 'None') {
    score += 5;
    factorImpacts.push({ factor: 'Existing Loan Load', impact: 5 });
    positiveFactors.push({
      title: 'No Competing Loan Liabilities',
      detail: 'Absence of active personal or auto loans improves available credit margin.',
    });
  } else if (existingLoans === 'Multiple Loans') {
    score -= 8;
    factorImpacts.push({ factor: 'Existing Loan Load', impact: -8 });
    negativeFactors.push({
      title: 'Multiple Concurrent Loans',
      detail: 'Carrying multiple active loans increases lender exposure risk.',
    });
    suggestions.push(
      'Consolidate or pay down smaller high-interest loans before submitting new credit card applications.'
    );
  }

  if (activeCards > 4) {
    score -= 5;
    factorImpacts.push({ factor: 'Active Credit Cards', impact: -5 });
    negativeFactors.push({
      title: 'High Number of Active Credit Cards',
      detail: `Holding ${activeCards} active cards may indicate excessive revolving credit availability.`,
    });
    suggestions.push(
      'Avoid opening multiple new cards simultaneously; keep utilization below 30% across existing cards.'
    );
  } else if (activeCards >= 1 && activeCards <= 3) {
    score += 3;
    factorImpacts.push({ factor: 'Active Credit Cards', impact: 3 });
  }

  // 7. Age & Education subtle adjustment
  if (age >= 23 && age <= 58) {
    score += 2;
  }
  if (educationLevel === 'Postgraduate' || educationLevel === 'Graduate') {
    score += 2;
  }

  // Clamp score to realistic bounds [12, 96]
  const probability = Math.max(12, Math.min(96, Math.round(score)));

  let status = 'Needs Improvement';
  if (probability >= 72) {
    status = 'Likely Approved';
  } else if (probability < 48) {
    status = 'Likely Rejected';
  }

  if (positiveFactors.length === 0) {
    positiveFactors.push({
      title: 'Baseline Profile Completeness',
      detail: 'All core demographic and financial parameters were provided for structured evaluation.',
    });
  }

  if (negativeFactors.length === 0) {
    negativeFactors.push({
      title: 'No Major Red Flags Detected',
      detail: 'Your submitted demo inputs show balanced risk metrics across income, tenure, and repayment.',
    });
  }

  if (suggestions.length === 0) {
    suggestions.push(
      'Continue keeping credit utilization under 30% and avoid multiple hard inquiries within a 90-day window.',
      'Review card reward tiers aligned with your monthly spend before formal submission.'
    );
  }

  const now = new Date();
  const formattedDate = now.toISOString().split('T')[0];

  return {
    id: `CAI-${Math.floor(10000 + Math.random() * 90000)}`,
    date: formattedDate,
    applicantName: applicantData.fullName,
    occupation: applicantData.occupation,
    annualIncome,
    monthlyObligations,
    dtiPercent: Math.round(dtiRatio * 100),
    probability,
    status,
    riskTier: probability >= 72 ? 'Low Risk' : probability >= 48 ? 'Moderate Risk' : 'Elevated Risk',
    positiveFactors,
    negativeFactors,
    suggestions,
    factorImpacts,
    applicantSummary: { ...applicantData },
    isDemo: true,
    modelMode: 'FRONTEND_DEMO_PLACEHOLDER',
    disclaimer: DEMO_DISCLAIMER,
  };
}
