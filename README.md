# CreditAI — AI-Powered Credit Card Approval Prediction System

CreditAI is a modern fintech web application interface designed to help applicants understand their credit card approval likelihood and key financial drivers **before** submitting a formal bank application.

> **Current Development Stage (Frontend Milestone):**  
> This repository contains the complete, responsive **React.js + Material UI** frontend application along with sample datasets, interactive visualizations, and a clearly separated **frontend demonstration prediction service** (`src/services/predictionService.js`).  
> Backend APIs (**Python + FastAPI**), trained Machine Learning models (**Scikit-learn**), database persistence (**MongoDB**), and production JWT authentication are planned for **Phase 2** and are **not** connected yet.

---

## Key Frontend Features Implemented

- **Public Landing Page (`/`)**: Hero overview, 4-step workflow guide, core capabilities, use cases, security & privacy commitments, FAQ accordion, and responsive navigation.
- **Authentication Screens (`/login`, `/register`, `/forgot-password`)**: Split fintech layout with client-side validation, password visibility toggle, quick demo login, and simulated password recovery.
- **Main Dashboard (`/dashboard`)**: Dynamic KPI summary cards, monthly assessment activity area chart (`Recharts`), approval probability donut split, credit profile readiness bars, financial insights, and recent history table.
- **4-Step Credit Eligibility Assessment (`/assessment`)**:
  - **Step 1 – Personal Information**: Full name, age, optional gender, education level, marital status.
  - **Step 2 – Employment & Income**: Employment status, occupation, annual income, years of employment.
  - **Step 3 – Financial Information**: Existing loans, monthly obligations, active credit cards, credit history duration, previous payment behaviour (with plain-language tooltips).
  - **Step 4 – Review & Submit**: Section-by-section summary with inline "Edit" shortcuts, required demo consent checkbox, and simulated evaluation trigger.
- **Eligibility Result Page (`/result`)**: Animated circular likelihood gauge, status badge (`Likely Approved` / `Needs Improvement` / `Likely Rejected`), horizontal factor impact chart, positive drivers vs. risk areas, personalized suggestions, `.txt` report download, and prominent demo disclaimer.
- **Assessment History (`/history`)**: Search by applicant/occupation/ID, filter by status, sort by date or likelihood, inspect quick-view modal, or open the full report.
- **Profile & Settings (`/profile`)**: Editable user profile details, notification preference toggles, simulated password change modal, and session logout.

---

## Technology Stack

| Layer | Technology | Current Status |
| :--- | :--- | :--- |
| **Frontend UI** | React.js (v19), Material UI (MUI), React Router | **Implemented** |
| **Charts & Icons** | Recharts, Lucide React | **Implemented** |
| **Prediction Layer** | `src/services/predictionService.js` (Demo Heuristic) | **Frontend Placeholder** |
| **Backend API** | Python + FastAPI (REST JSON) | *Planned (Phase 2)* |
| **Machine Learning** | Scikit-learn / Classification Models + SHAP | *Planned (Phase 2)* |
| **Database** | MongoDB | *Planned (Phase 2)* |

---

## Project Directory Structure

```text
├── docs/
│   └── diagrams/                  # Architecture, Level 1 & 2 DFD, ER, and Use Case PNGs
├── public/
├── src/
│   ├── assets/                    # Bespoke fintech hero & overview visuals
│   ├── components/
│   │   ├── common/                # BrandLogo, DemoNoticeBanner, ScoreGauge, StatusBadge
│   │   └── layout/                # PublicNavbar, PublicFooter, AppShell (sidebar + topbar)
│   ├── context/
│   │   └── AppContext.jsx         # Shared frontend state (assessments, profile, toasts)
│   ├── data/
│   │   └── mockData.js            # Realistic sample records, trends, FAQs, initial profile
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── ForgotPasswordPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── AssessmentFormPage.jsx
│   │   ├── EligibilityResultPage.jsx
│   │   ├── AssessmentHistoryPage.jsx
│   │   └── ProfileSettingsPage.jsx
│   ├── services/
│   │   └── predictionService.js   # Decoupled demo evaluation & future FastAPI contract
│   ├── theme/
│   │   └── theme.js               # CreditAI MUI theme (#14243A, #2563EB, #14B8A6)
│   ├── App.jsx
│   └── main.jsx
├── CreditAI_Project_Presentation.pptx   # 20-slide project presentation
├── package.json
└── README.md
```

---

## Local Setup & Development

### Prerequisites
- Node.js v18+ (tested with v24.11.1)
- npm v9+

### Install & Run
```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Run linter
npm run lint

# 4. Build production bundle
npm run build

# 5. Preview production build locally
npm run preview
```

---

## Future Backend & ML Integration Guide (Phase 2)

The frontend is intentionally decoupled from scoring logic via `src/services/predictionService.js`. To connect a Python FastAPI + Scikit-learn backend without redesigning any UI components:

1. **Configure API Base URL**: Set `VITE_API_BASE_URL` in `.env` (e.g., `http://localhost:8000/api/v1`).
2. **Implement FastAPI Endpoints**:
   - `POST /api/v1/predictions/evaluate` — Accepts the 4-step applicant JSON payload, runs the trained Scikit-learn preprocessing + classification pipeline, computes feature importances, saves to MongoDB, and returns:
     ```json
     {
       "id": "CAI-50120",
       "date": "2026-12-06",
       "probability": 84,
       "status": "Likely Approved",
       "riskTier": "Low Risk",
       "positiveFactors": [{ "title": "...", "detail": "..." }],
       "negativeFactors": [{ "title": "...", "detail": "..." }],
       "suggestions": ["..."],
       "factorImpacts": [{ "factor": "Payment Behaviour", "impact": 15 }],
       "isDemo": false
     }
     ```
   - `GET /api/v1/assessments` — Retrieves persisted assessment history for the authenticated user.
   - `POST /api/v1/auth/login` & `POST /api/v1/auth/register` — JWT-based authentication.
3. **Swap Service Implementation**: Update `evaluateEligibility(applicantData)` in `src/services/predictionService.js` to `fetch` from `FUTURE_API_CONFIG.endpoints.evaluate`.

---

## Project Presentation & Diagrams

- **PowerPoint Deck**: `CreditAI_Project_Presentation.pptx` (20 slides covering Title, Introduction, Scope, Problem Statement, Objectives & Core Features, Tech Stack, System Architecture, Level 1 & 2 DFDs, Proposed ER Diagram, Use Case Diagram, real frontend screenshots, Verification Scenarios, Future Scope, Conclusion, and Thank You).
- **Technical Diagrams**: Located in `docs/diagrams/` (`arch_diagram.png`, `dfd_level1.png`, `dfd_level2.png`, `er_diagram.png`, `use_case_diagram.png`).
