import React, { useState } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Typography,
  useTheme,
} from '@mui/material';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/layout/PublicNavbar';
import PublicFooter from '../components/layout/PublicFooter';
import heroFintechImg from '../assets/hero-fintech.jpg';
import introFinanceImg from '../assets/intro-finance.jpg';
import { LANDING_FAQS, LANDING_STEPS } from '../data/mockData';

const FEATURES = [
  {
    icon: BrainCircuit,
    title: 'Intelligent Pre-Assessment',
    desc: 'Evaluates income, debt obligations, employment stability, and credit track record together rather than relying on a single cutoff.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Transparent Key Drivers',
    desc: 'See exactly which positive attributes strengthen your profile and which financial obligations lower your approval likelihood.',
  },
  {
    icon: TrendingUp,
    title: 'Personalized Improvement Plan',
    desc: 'Receive clear, practical steps to reduce debt-to-income strain and build stronger repayment readiness before applying.',
  },
  {
    icon: FileCheck2,
    title: '4-Step Guided Intake',
    desc: 'Plain-language fields with helpful tooltips make financial inputs effortless for first-time and non-technical applicants.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Hard Credit Pull',
    desc: 'Pre-assess your readiness privately without triggering bank inquiries that can temporarily dip your credit score.',
  },
  {
    icon: Sparkles,
    title: 'Modular ML-Ready Design',
    desc: 'Currently operates as an interactive frontend demo, cleanly structured to connect to a FastAPI + Scikit-learn backend.',
  },
];

const USE_CASES = [
  {
    icon: UserCheck,
    title: 'First-Time Credit Applicants',
    desc: 'Check how education, starter income, and thin credit history impact approval before submitting your first card application.',
  },
  {
    icon: Wallet,
    title: 'Salaried & Self-Employed Professionals',
    desc: 'Benchmark how existing EMIs and monthly obligations affect eligibility for mid-tier or rewards credit cards.',
  },
  {
    icon: TrendingUp,
    title: 'Applicants Rebuilding Credit',
    desc: 'Identify specific payment behaviour or loan-load bottlenecks and track improvements across saved assessments.',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [expandedFaq, setExpandedFaq] = useState('panel-0');

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <PublicNavbar />

      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider',
          pt: { xs: 6, md: 9 },
          pb: { xs: 7, md: 10 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={5} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Chip
                label="AI-Powered Credit Readiness • Frontend Demo"
                size="small"
                sx={{
                  mb: 2.5,
                  bgcolor: theme.palette.custom.infoBg,
                  color: theme.palette.custom.accentBlue,
                  border: `1px solid ${theme.palette.custom.infoBorder}`,
                  fontWeight: 600,
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.1rem', sm: '2.75rem', md: '3.1rem' },
                  lineHeight: 1.12,
                  color: theme.palette.custom.heading,
                  mb: 2.25,
                }}
              >
                Understand Your Credit Card Eligibility Before You Apply.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: '1.05rem',
                  color: 'text.secondary',
                  lineHeight: 1.7,
                  mb: 3.5,
                  maxWidth: 540,
                }}
              >
                CreditAI analyzes key financial indicators—income, employment stability, active
                obligations, and repayment history—to estimate approval likelihood and surface
                clear steps to strengthen your application.
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 4 }}>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  endIcon={<ArrowRight size={18} />}
                  onClick={() => navigate('/assessment')}
                  sx={{ px: 3, py: 1.35 }}
                >
                  Check Eligibility
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/dashboard')}
                  sx={{
                    px: 3,
                    py: 1.35,
                    borderColor: theme.palette.custom.borderStrong,
                    color: theme.palette.custom.heading,
                    '&:hover': {
                      borderColor: theme.palette.custom.accentBlue,
                      bgcolor: theme.palette.custom.surfaceSubtle,
                    },
                  }}
                >
                  Explore Demo Dashboard
                </Button>
              </Box>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                {[
                  '4-Step Guided Assessment',
                  'No Hard Credit Check',
                  'Transparent Factor Insights',
                ].map((item) => (
                  <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 0.9 }}>
                    <CheckCircle2 size={16} color={isDark ? '#10B981' : '#059669'} />
                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: theme.palette.custom.surfaceSubtle,
                  boxShadow: isDark
                    ? '0 16px 36px rgba(0, 0, 0, 0.45)'
                    : '0 12px 32px rgba(20, 36, 58, 0.08)',
                }}
              >
                <Box
                  component="img"
                  src={heroFintechImg}
                  alt="CreditAI intelligent credit card eligibility illustration"
                  sx={{
                    width: '100%',
                    height: { xs: 260, sm: 340, md: 370 },
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <Box
                  sx={{
                    p: 2.25,
                    bgcolor: 'background.paper',
                    borderTop: '1px solid',
                    borderColor: 'divider',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 1.5,
                  }}
                >
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block' }}>
                      SAMPLE DEMO ESTIMATE
                    </Typography>
                    <Typography variant="subtitle2" sx={{ color: theme.palette.custom.heading, fontWeight: 700 }}>
                      Income-to-Obligation & Credit Profile Snapshot
                    </Typography>
                  </Box>
                  <Chip
                    label="86% Likely Approved"
                    size="small"
                    sx={{
                      bgcolor: theme.palette.custom.successBg,
                      color: theme.palette.custom.successText,
                      border: `1px solid ${theme.palette.custom.successBorder}`,
                    }}
                  />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* How It Works */}
      <Box id="how-it-works" sx={{ py: { xs: 7, md: 9 } }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 620, mb: 5 }}>
            <Typography
              variant="overline"
              sx={{ color: theme.palette.custom.accentBlue, fontWeight: 700, letterSpacing: '0.08em' }}
            >
              HOW IT WORKS
            </Typography>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '1.75rem', md: '2.15rem' }, color: theme.palette.custom.heading, mt: 0.75 }}
            >
              Four clear steps from profile input to actionable eligibility insight
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {LANDING_STEPS.map((item) => (
              <Grid key={item.step} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography
                      className="tabular-nums"
                      sx={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.85rem',
                        fontWeight: 800,
                        color: theme.palette.custom.accentBlue,
                        bgcolor: theme.palette.custom.infoBg,
                        display: 'inline-block',
                        px: 1.25,
                        py: 0.4,
                        borderRadius: '6px',
                        mb: 2,
                      }}
                    >
                      STEP {item.step}
                    </Typography>
                    <Typography variant="h6" sx={{ fontSize: '1.05rem', color: theme.palette.custom.heading, mb: 1 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box
        id="features"
        sx={{
          py: { xs: 7, md: 9 },
          bgcolor: 'background.paper',
          borderTop: '1px solid',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 640, mb: 5 }}>
            <Typography
              variant="overline"
              sx={{ color: theme.palette.custom.accentTeal, fontWeight: 700, letterSpacing: '0.08em' }}
            >
              CORE CAPABILITIES
            </Typography>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '1.75rem', md: '2.15rem' }, color: theme.palette.custom.heading, mt: 0.75 }}
            >
              Designed for clarity, fairness, and financial transparency
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <Grid key={feat.title} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card sx={{ height: '100%', bgcolor: theme.palette.custom.surfaceSubtle }}>
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: '8px',
                          bgcolor: isDark ? 'rgba(20, 184, 166, 0.14)' : '#14243A',
                          border: isDark ? '1px solid rgba(20, 184, 166, 0.3)' : 'none',
                          color: '#14B8A6',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2,
                        }}
                      >
                        <Icon size={20} />
                      </Box>
                      <Typography variant="h6" sx={{ fontSize: '1.05rem', color: theme.palette.custom.heading, mb: 1 }}>
                        {feat.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
                        {feat.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* Benefits & Use Cases */}
      <Box sx={{ py: { xs: 7, md: 9 } }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 620, mb: 5 }}>
            <Typography
              variant="overline"
              sx={{ color: theme.palette.custom.accentBlue, fontWeight: 700, letterSpacing: '0.08em' }}
            >
              WHO IT HELPS
            </Typography>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '1.75rem', md: '2.15rem' }, color: theme.palette.custom.heading, mt: 0.75 }}
            >
              Built for every stage of credit readiness
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <Grid key={item.title} size={{ xs: 12, md: 4 }}>
                  <Card sx={{ height: '100%' }}>
                    <CardContent sx={{ p: 3.25 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.75 }}>
                        <Box
                          sx={{
                            p: 1,
                            borderRadius: '8px',
                            bgcolor: theme.palette.custom.infoBg,
                            color: theme.palette.custom.accentBlue,
                            display: 'flex',
                          }}
                        >
                          <Icon size={20} />
                        </Box>
                        <Typography variant="h6" sx={{ fontSize: '1.05rem', color: theme.palette.custom.heading }}>
                          {item.title}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                        {item.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* Security & Privacy */}
      <Box
        id="security"
        sx={{
          py: { xs: 7, md: 9 },
          bgcolor: 'background.paper',
          borderTop: '1px solid',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={5} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                component="img"
                src={introFinanceImg}
                alt="Applicant reviewing personal credit analytics securely"
                sx={{
                  width: '100%',
                  borderRadius: '10px',
                  border: '1px solid',
                  borderColor: 'divider',
                  objectFit: 'cover',
                  objectPosition: 'center 22%',
                  height: { xs: 260, md: 340 },
                  display: 'block',
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                variant="overline"
                sx={{ color: theme.palette.custom.accentTeal, fontWeight: 700, letterSpacing: '0.08em' }}
              >
                SECURITY & TRANSPARENCY
              </Typography>
              <Typography
                variant="h2"
                sx={{ fontSize: { xs: '1.75rem', md: '2.1rem' }, color: theme.palette.custom.heading, mt: 0.75, mb: 2 }}
              >
                Privacy-first architecture with honest stage transparency
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 3 }}>
                Financial applications demand clarity and trust. CreditAI never asks for bank
                passwords, OTPs, or sensitive card numbers, and clearly marks demonstration estimates.
              </Typography>

              <Grid container spacing={2}>
                {[
                  {
                    title: 'No Sensitive Credentials',
                    desc: 'Only high-level income, tenure, and repayment categories are evaluated.',
                  },
                  {
                    title: 'Explicit User Consent',
                    desc: 'Every assessment requires informed review and consent before running.',
                  },
                  {
                    title: 'Clear Demo Labeling',
                    desc: 'Frontend simulations are explicitly separated from planned FastAPI ML models.',
                  },
                  {
                    title: 'Future Encrypted API',
                    desc: 'Service layer is ready for JWT authentication and HTTPS REST endpoints.',
                  },
                ].map((sec) => (
                  <Grid key={sec.title} size={{ xs: 12, sm: 6 }}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '8px',
                        bgcolor: theme.palette.custom.surfaceSubtle,
                        border: '1px solid',
                        borderColor: 'divider',
                        height: '100%',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                        <Lock size={15} color={theme.palette.custom.accentBlue} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: theme.palette.custom.heading }}>
                          {sec.title}
                        </Typography>
                      </Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.5, display: 'block' }}>
                        {sec.desc}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FAQ Section */}
      <Box id="faq" sx={{ py: { xs: 7, md: 9 } }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Typography
              variant="overline"
              sx={{ color: theme.palette.custom.accentBlue, fontWeight: 700, letterSpacing: '0.08em' }}
            >
              FREQUENTLY ASKED QUESTIONS
            </Typography>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '1.75rem', md: '2.1rem' }, color: theme.palette.custom.heading, mt: 0.75 }}
            >
              Everything you need to know about CreditAI
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {LANDING_FAQS.map((faq, idx) => {
              const panelId = `panel-${idx}`;
              return (
                <Accordion
                  key={panelId}
                  expanded={expandedFaq === panelId}
                  onChange={(_, isExpanded) => setExpandedFaq(isExpanded ? panelId : false)}
                  disableGutters
                  elevation={0}
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: '10px !important',
                    bgcolor: 'background.paper',
                    '&::before': { display: 'none' },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ChevronDown size={18} color={theme.palette.text.secondary} />}
                    sx={{ px: 2.5, py: 0.75 }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: theme.palette.custom.heading, fontSize: '0.97rem' }}>
                      {faq.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2.5, pb: 2.5, pt: 0 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              );
            })}
          </Box>

          {/* Bottom CTA Card */}
          <Box
            sx={{
              mt: 7,
              p: { xs: 3.5, md: 5 },
              borderRadius: '12px',
              bgcolor: isDark ? '#111C2E' : '#14243A',
              border: isDark ? `1px solid ${theme.palette.custom.borderStrong}` : 'none',
              color: '#FFFFFF',
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'flex-start', md: 'center' },
              justifyContent: 'space-between',
              gap: 3,
            }}
          >
            <Box>
              <Typography variant="h4" sx={{ fontSize: { xs: '1.4rem', md: '1.7rem' }, mb: 1 }}>
                Ready to preview your credit eligibility profile?
              </Typography>
              <Typography variant="body2" sx={{ color: '#CBD5E1', maxWidth: 520 }}>
                Complete the 4-step assessment form and explore transparent demo insights in under two minutes.
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowRight size={18} />}
              onClick={() => navigate('/assessment')}
              sx={{
                bgcolor: '#14B8A6',
                color: '#0C1726',
                fontWeight: 700,
                px: 3,
                flexShrink: 0,
                '&:hover': { bgcolor: '#2DD4BF' },
              }}
            >
              Start Demo Assessment
            </Button>
          </Box>
        </Container>
      </Box>

      <PublicFooter />
    </Box>
  );
}
