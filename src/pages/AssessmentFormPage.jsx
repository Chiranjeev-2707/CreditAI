import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  CircularProgress,
  Divider,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputAdornment,
  LinearProgress,
  MenuItem,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Edit3,
  Info,
  Sparkles,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import DemoNoticeBanner from '../components/common/DemoNoticeBanner';
import { evaluateEligibility } from '../services/predictionService';
import { useApp } from '../context/AppContext';

const STEPS = [
  'Personal Information',
  'Employment & Income',
  'Financial Information',
  'Review & Submit',
];

const INITIAL_FORM = {
  fullName: '',
  age: '',
  gender: '',
  educationLevel: '',
  maritalStatus: '',
  employmentStatus: '',
  occupation: '',
  annualIncome: '',
  yearsEmployed: '',
  existingLoans: '',
  monthlyObligations: '',
  activeCards: '',
  creditHistoryYears: '',
  paymentHistory: '',
  consent: false,
};

const SAMPLE_PROFILE = {
  fullName: 'Vikramaditya Rao',
  age: '29',
  gender: 'Male',
  educationLevel: 'Postgraduate',
  maritalStatus: 'Single',
  employmentStatus: 'Salaried (Full-Time)',
  occupation: 'Data Systems Engineer',
  annualIncome: '980000',
  yearsEmployed: '4',
  existingLoans: 'Single Loan (Education/Auto)',
  monthlyObligations: '16500',
  activeCards: '2',
  creditHistoryYears: '4.5',
  paymentHistory: 'Always On Time',
  consent: true,
};

function FieldLabelWithTip({ label, tip }) {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6 }}>
      <span>{label}</span>
      {tip && (
        <Tooltip title={tip} arrow placement="top">
          <Box component="span" sx={{ display: 'inline-flex', color: 'text.secondary', cursor: 'help' }}>
            <Info size={14} />
          </Box>
        </Tooltip>
      )}
    </Box>
  );
}

export default function AssessmentFormPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const { addAssessmentResult, showToast } = useApp();

  const [activeStep, setActiveStep] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validateStep = (stepIndex) => {
    const next = {};

    if (stepIndex === 0) {
      if (!form.fullName.trim() || form.fullName.trim().length < 2) {
        next.fullName = 'Please enter the applicant’s full name.';
      }
      const ageNum = Number(form.age);
      if (!form.age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 85) {
        next.age = 'Applicant age must be between 18 and 85.';
      }
      if (!form.educationLevel) {
        next.educationLevel = 'Please select an education level.';
      }
      if (!form.maritalStatus) {
        next.maritalStatus = 'Please select marital status.';
      }
    }

    if (stepIndex === 1) {
      if (!form.employmentStatus) {
        next.employmentStatus = 'Please select employment status.';
      }
      if (!form.occupation.trim()) {
        next.occupation = 'Please enter occupation or profession.';
      }
      const inc = Number(form.annualIncome);
      if (form.annualIncome === '' || Number.isNaN(inc) || inc < 0) {
        next.annualIncome = 'Enter a valid non-negative annual income.';
      }
      const yrs = Number(form.yearsEmployed);
      if (form.yearsEmployed === '' || Number.isNaN(yrs) || yrs < 0 || yrs > 60) {
        next.yearsEmployed = 'Enter years of employment (0 to 60).';
      }
    }

    if (stepIndex === 2) {
      if (!form.existingLoans) {
        next.existingLoans = 'Select existing loan status.';
      }
      const ob = Number(form.monthlyObligations);
      if (form.monthlyObligations === '' || Number.isNaN(ob) || ob < 0) {
        next.monthlyObligations = 'Enter valid monthly financial obligations (0 if none).';
      }
      const cards = Number(form.activeCards);
      if (form.activeCards === '' || Number.isNaN(cards) || cards < 0 || cards > 20) {
        next.activeCards = 'Enter number of active credit cards (0 to 20).';
      }
      const hist = Number(form.creditHistoryYears);
      if (form.creditHistoryYears === '' || Number.isNaN(hist) || hist < 0 || hist > 50) {
        next.creditHistoryYears = 'Enter credit history duration in years (0 if new).';
      }
      if (!form.paymentHistory) {
        next.paymentHistory = 'Please select previous payment behaviour.';
      }
    }

    if (stepIndex === 3) {
      if (!form.consent) {
        next.consent = 'Please confirm understanding of the demo consent before submitting.';
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(0, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFillSample = () => {
    setForm(SAMPLE_PROFILE);
    setErrors({});
    showToast('Sample applicant profile populated across all steps.', 'info');
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    setSubmitting(true);
    try {
      const result = await evaluateEligibility(form);
      addAssessmentResult(result);
      navigate('/result');
    } finally {
      setSubmitting(false);
    }
  };

  const progressPct = Math.round(((activeStep + 1) / STEPS.length) * 100);

  return (
    <AppShell
      title="Credit Eligibility Assessment"
      subtitle="Complete the 4-step applicant profile to generate a demo eligibility evaluation"
    >
      <Box sx={{ maxWidth: 960, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
        <DemoNoticeBanner
          compact
          title="Demo Assessment Simulation"
          message="Your inputs are evaluated locally by src/services/predictionService.js to demonstrate the user flow. No data is transmitted to a bank or credit bureau."
        />

        <Card>
          <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
            {/* Top Stepper & Progress */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 1.5,
                mb: 2,
              }}
            >
              <Box>
                <Typography
                  variant="caption"
                  sx={{ color: theme.palette.custom.accentBlue, fontWeight: 700, letterSpacing: '0.06em' }}
                >
                  STEP {activeStep + 1} OF {STEPS.length} • {progressPct}% COMPLETE
                </Typography>
                <Typography variant="h5" sx={{ color: theme.palette.custom.heading, mt: 0.4 }}>
                  {STEPS[activeStep]}
                </Typography>
              </Box>
              <Button variant="outlined" size="small" startIcon={<Sparkles size={15} />} onClick={handleFillSample}>
                Fill Sample Profile
              </Button>
            </Box>

            <LinearProgress
              variant="determinate"
              value={progressPct}
              sx={{
                height: 6,
                borderRadius: 3,
                bgcolor: theme.palette.custom.border,
                mb: 3,
                '& .MuiLinearProgress-bar': { bgcolor: '#2563EB', borderRadius: 3 },
              }}
            />

            <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4, display: { xs: 'none', sm: 'flex' } }}>
              {STEPS.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {/* STEP 1: Personal Information */}
            {activeStep === 0 && (
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12 }}>
                  <Alert severity="info" sx={{ borderRadius: '8px', fontSize: '0.83rem' }}>
                    Start with basic demographic details. Gender is optional and never required.
                  </Alert>
                </Grid>

                <Grid size={{ xs: 12, sm: 8 }}>
                  <TextField
                    label="Full Name *"
                    placeholder="e.g. Aarav Sharma"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    error={Boolean(errors.fullName)}
                    helperText={errors.fullName || 'As it would appear on your application'}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    label={
                      <FieldLabelWithTip
                        label="Age *"
                        tip="Applicants must generally be at least 18 years old to apply for a credit card."
                      />
                    }
                    type="number"
                    placeholder="e.g. 28"
                    value={form.age}
                    onChange={(e) => updateField('age', e.target.value)}
                    error={Boolean(errors.age)}
                    helperText={errors.age || 'Between 18 and 85 years'}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    label="Gender (Optional)"
                    value={form.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                    helperText="Optional demographic field"
                  >
                    <MenuItem value="">Prefer not to specify</MenuItem>
                    <MenuItem value="Female">Female</MenuItem>
                    <MenuItem value="Male">Male</MenuItem>
                    <MenuItem value="Non-binary">Non-binary</MenuItem>
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    label="Education Level *"
                    value={form.educationLevel}
                    onChange={(e) => updateField('educationLevel', e.target.value)}
                    error={Boolean(errors.educationLevel)}
                    helperText={errors.educationLevel || 'Highest completed qualification'}
                  >
                    <MenuItem value="High School">High School</MenuItem>
                    <MenuItem value="Diploma">Diploma / Vocational</MenuItem>
                    <MenuItem value="Graduate">Graduate (Bachelor&apos;s)</MenuItem>
                    <MenuItem value="Postgraduate">Postgraduate / Master&apos;s+</MenuItem>
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    label="Marital Status *"
                    value={form.maritalStatus}
                    onChange={(e) => updateField('maritalStatus', e.target.value)}
                    error={Boolean(errors.maritalStatus)}
                    helperText={errors.maritalStatus || 'Current household status'}
                  >
                    <MenuItem value="Single">Single</MenuItem>
                    <MenuItem value="Married">Married</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </TextField>
                </Grid>
              </Grid>
            )}

            {/* STEP 2: Employment & Income */}
            {activeStep === 1 && (
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12 }}>
                  <Alert severity="info" sx={{ borderRadius: '8px', fontSize: '0.83rem' }}>
                    Income stability and employment tenure help estimate steady repayment capacity.
                  </Alert>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    select
                    label={
                      <FieldLabelWithTip
                        label="Employment Status *"
                        tip="Salaried and established self-employed profiles typically show higher income continuity."
                      />
                    }
                    value={form.employmentStatus}
                    onChange={(e) => updateField('employmentStatus', e.target.value)}
                    error={Boolean(errors.employmentStatus)}
                    helperText={errors.employmentStatus || 'Primary source of livelihood'}
                  >
                    <MenuItem value="Salaried (Full-Time)">Salaried (Full-Time)</MenuItem>
                    <MenuItem value="Self-Employed / Business">Self-Employed / Business</MenuItem>
                    <MenuItem value="Freelancer / Contract">Freelancer / Contract</MenuItem>
                    <MenuItem value="Student">Student</MenuItem>
                    <MenuItem value="Unemployed">Unemployed / Between Roles</MenuItem>
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label="Occupation / Role *"
                    placeholder="e.g. Software Engineer, Accountant"
                    value={form.occupation}
                    onChange={(e) => updateField('occupation', e.target.value)}
                    error={Boolean(errors.occupation)}
                    helperText={errors.occupation || 'Your current job title or trade'}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label={
                      <FieldLabelWithTip
                        label="Annual Income (₹) *"
                        tip="Enter your gross yearly income before taxes. Used to calculate debt-to-income headroom."
                      />
                    }
                    type="number"
                    placeholder="e.g. 850000"
                    value={form.annualIncome}
                    onChange={(e) => updateField('annualIncome', e.target.value)}
                    error={Boolean(errors.annualIncome)}
                    helperText={
                      errors.annualIncome ||
                      (form.annualIncome
                        ? `Approx. ₹${Math.round(Number(form.annualIncome) / 12).toLocaleString('en-IN')} / month`
                        : 'Gross yearly earnings in INR')
                    }
                    slotProps={{
                      input: {
                        startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label={
                      <FieldLabelWithTip
                        label="Years of Employment *"
                        tip="Total years in your current job or business. Enter 0 if just starting."
                      />
                    }
                    type="number"
                    placeholder="e.g. 3.5"
                    value={form.yearsEmployed}
                    onChange={(e) => updateField('yearsEmployed', e.target.value)}
                    error={Boolean(errors.yearsEmployed)}
                    helperText={errors.yearsEmployed || 'Tenure in current role or career'}
                    slotProps={{
                      input: {
                        endAdornment: <InputAdornment position="end">yrs</InputAdornment>,
                      },
                    }}
                  />
                </Grid>
              </Grid>
            )}

            {/* STEP 3: Financial Information */}
            {activeStep === 2 && (
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12 }}>
                  <Alert severity="info" sx={{ borderRadius: '8px', fontSize: '0.83rem' }}>
                    Hover over any info icon for plain-language explanations of financial terms.
                  </Alert>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    select
                    label={
                      <FieldLabelWithTip
                        label="Existing Loans *"
                        tip="Active personal, education, auto, or home loans currently being repaid."
                      />
                    }
                    value={form.existingLoans}
                    onChange={(e) => updateField('existingLoans', e.target.value)}
                    error={Boolean(errors.existingLoans)}
                    helperText={errors.existingLoans || 'Current active loan commitments'}
                  >
                    <MenuItem value="None">None</MenuItem>
                    <MenuItem value="Single Loan (Education/Auto)">Single Loan (Education / Auto / Home)</MenuItem>
                    <MenuItem value="Multiple Loans">Multiple Active Loans</MenuItem>
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label={
                      <FieldLabelWithTip
                        label="Monthly Financial Obligations (₹) *"
                        tip="Total fixed monthly EMIs, rent commitments, or recurring debt repayments."
                      />
                    }
                    type="number"
                    placeholder="e.g. 15000"
                    value={form.monthlyObligations}
                    onChange={(e) => updateField('monthlyObligations', e.target.value)}
                    error={Boolean(errors.monthlyObligations)}
                    helperText={errors.monthlyObligations || 'Monthly EMIs + recurring debt payments'}
                    slotProps={{
                      input: {
                        startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label={
                      <FieldLabelWithTip
                        label="Number of Active Credit Cards *"
                        tip="How many open credit cards you currently hold across all banks."
                      />
                    }
                    type="number"
                    placeholder="e.g. 2"
                    value={form.activeCards}
                    onChange={(e) => updateField('activeCards', e.target.value)}
                    error={Boolean(errors.activeCards)}
                    helperText={errors.activeCards || 'Enter 0 if applying for your first card'}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    label={
                      <FieldLabelWithTip
                        label="Credit History Duration (Years) *"
                        tip="Age of your oldest active loan or credit card account in years."
                      />
                    }
                    type="number"
                    placeholder="e.g. 4"
                    value={form.creditHistoryYears}
                    onChange={(e) => updateField('creditHistoryYears', e.target.value)}
                    error={Boolean(errors.creditHistoryYears)}
                    helperText={errors.creditHistoryYears || 'Enter 0 if new to formal credit'}
                    slotProps={{
                      input: {
                        endAdornment: <InputAdornment position="end">yrs</InputAdornment>,
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <TextField
                    select
                    label={
                      <FieldLabelWithTip
                        label="Previous Payment Behaviour *"
                        tip="Your track record of paying credit card bills and loan EMIs by the due date."
                      />
                    }
                    value={form.paymentHistory}
                    onChange={(e) => updateField('paymentHistory', e.target.value)}
                    error={Boolean(errors.paymentHistory)}
                    helperText={errors.paymentHistory || 'Honest repayment history improves estimate relevance'}
                  >
                    <MenuItem value="Always On Time">Always On Time (Zero missed payments)</MenuItem>
                    <MenuItem value="Occasional Minor Delay">Occasional Minor Delay (1–2 late payments)</MenuItem>
                    <MenuItem value="Frequent Delays / Defaults">Frequent Delays or Past Defaults</MenuItem>
                    <MenuItem value="No Prior Credit History">No Prior Credit History</MenuItem>
                  </TextField>
                </Grid>
              </Grid>
            )}

            {/* STEP 4: Review & Submit */}
            {activeStep === 3 && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Grid container spacing={2.5}>
                  {[
                    {
                      stepIndex: 0,
                      title: 'Personal Information',
                      items: [
                        ['Full Name', form.fullName],
                        ['Age', `${form.age} years`],
                        ['Gender', form.gender || 'Not specified'],
                        ['Education', form.educationLevel],
                        ['Marital Status', form.maritalStatus],
                      ],
                    },
                    {
                      stepIndex: 1,
                      title: 'Employment & Income',
                      items: [
                        ['Employment Status', form.employmentStatus],
                        ['Occupation', form.occupation],
                        ['Annual Income', `₹${Number(form.annualIncome || 0).toLocaleString('en-IN')}`],
                        ['Years Employed', `${form.yearsEmployed} years`],
                      ],
                    },
                    {
                      stepIndex: 2,
                      title: 'Financial Information',
                      items: [
                        ['Existing Loans', form.existingLoans],
                        ['Monthly Obligations', `₹${Number(form.monthlyObligations || 0).toLocaleString('en-IN')}`],
                        ['Active Credit Cards', form.activeCards],
                        ['Credit History', `${form.creditHistoryYears} years`],
                        ['Payment Behaviour', form.paymentHistory],
                      ],
                    },
                  ].map((section) => (
                    <Grid key={section.title} size={{ xs: 12, md: 4 }}>
                      <Box
                        sx={{
                          p: 2.25,
                          borderRadius: '8px',
                          bgcolor: theme.palette.custom.surfaceSubtle,
                          border: '1px solid',
                          borderColor: 'divider',
                          height: '100%',
                        }}
                      >
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                          <Typography variant="subtitle2" fontWeight={700} color={theme.palette.custom.heading}>
                            {section.title}
                          </Typography>
                          <Button
                            size="small"
                            startIcon={<Edit3 size={13} />}
                            onClick={() => setActiveStep(section.stepIndex)}
                            sx={{ minWidth: 'auto', px: 1, py: 0.25, fontSize: '0.75rem' }}
                          >
                            Edit
                          </Button>
                        </Box>
                        <Divider sx={{ mb: 1.5 }} />
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                          {section.items.map(([k, v]) => (
                            <Box key={k}>
                              <Typography variant="caption" color="text.secondary" display="block">
                                {k}
                              </Typography>
                              <Typography variant="body2" fontWeight={600} color="text.primary">
                                {v}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Box
                  sx={{
                    p: 2.25,
                    borderRadius: '8px',
                    bgcolor: theme.palette.custom.infoBg,
                    border: `1px solid ${theme.palette.custom.infoBorder}`,
                  }}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={form.consent}
                        onChange={(e) => updateField('consent', e.target.checked)}
                      />
                    }
                    label={
                      <Typography variant="body2" color="text.primary">
                        I understand that this assessment generates a <strong>frontend demonstration estimate</strong>{' '}
                        and is not an official ML prediction or bank credit approval decision.
                      </Typography>
                    }
                  />
                  {errors.consent && <FormHelperText error>{errors.consent}</FormHelperText>}
                </Box>
              </Box>
            )}

            {/* Navigation Footer */}
            <Divider sx={{ my: 3.5 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
              <Button
                variant="outlined"
                startIcon={<ArrowLeft size={16} />}
                disabled={activeStep === 0 || submitting}
                onClick={handleBack}
              >
                Back
              </Button>

              {activeStep < STEPS.length - 1 ? (
                <Button variant="contained" color="secondary" endIcon={<ArrowRight size={16} />} onClick={handleNext}>
                  Continue
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  disabled={submitting}
                  startIcon={
                    submitting ? <CircularProgress size={16} color="inherit" /> : <CheckCircle2 size={17} />
                  }
                  onClick={handleSubmit}
                >
                  {submitting ? 'Generating Demo Result...' : 'Run Eligibility Assessment'}
                </Button>
              )}
            </Box>
          </CardContent>
        </Card>
      </Box>
    </AppShell>
  );
}
