import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Typography,
} from '@mui/material';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FlaskConical,
  History,
  Lightbulb,
  PlusCircle,
  User,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import ScoreGauge from '../components/common/ScoreGauge';
import StatusBadge from '../components/common/StatusBadge';
import { useApp } from '../context/AppContext';

export default function EligibilityResultPage() {
  const navigate = useNavigate();
  const { latestResult, assessments, setLatestResult, showToast } = useApp();
  const [reportDialogOpen, setReportDialogOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [latestResult?.id]);

  if (!latestResult) {
    return (
      <AppShell title="Eligibility Result" subtitle="Detailed credit readiness breakdown">
        <Card sx={{ maxWidth: 640, mx: 'auto', mt: 4 }}>
          <CardContent sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h5" color="#14243A" sx={{ mb: 1 }}>
              No Assessment Selected
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Submit a new credit eligibility assessment or open one of your saved sample assessments.
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5 }}>
              <Button variant="contained" color="secondary" onClick={() => navigate('/assessment')}>
                Start Assessment
              </Button>
              {assessments.length > 0 && (
                <Button variant="outlined" onClick={() => setLatestResult(assessments[0])}>
                  Load Sample Result
                </Button>
              )}
            </Box>
          </CardContent>
        </Card>
      </AppShell>
    );
  }

  const result = latestResult;
  const summary = result.applicantSummary || {};

  const handleDownloadTextReport = () => {
    const content = [
      'CREDITAI — DEMO ELIGIBILITY ASSESSMENT SUMMARY',
      '==============================================',
      `Assessment ID: ${result.id}`,
      `Date: ${result.date}`,
      `Applicant: ${result.applicantName}`,
      `Occupation: ${result.occupation || summary.occupation || 'N/A'}`,
      `Demo Approval Likelihood: ${result.probability}%`,
      `Predicted Status (Demo): ${result.status}`,
      `Risk Tier (Demo): ${result.riskTier}`,
      '',
      'DISCLAIMER:',
      result.disclaimer,
      '',
      'POSITIVE FACTORS:',
      ...(result.positiveFactors || []).map((f) => `- ${f.title}: ${f.detail}`),
      '',
      'AREAS AFFECTING ELIGIBILITY:',
      ...(result.negativeFactors || []).map((f) => `- ${f.title}: ${f.detail}`),
      '',
      'PERSONALIZED SUGGESTIONS:',
      ...(result.suggestions || []).map((s, idx) => `${idx + 1}. ${s}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${result.id}_CreditAI_Demo_Report.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setReportDialogOpen(false);
    showToast('Demo assessment report downloaded (.txt).', 'success');
  };

  return (
    <AppShell
      title="Eligibility Result"
      subtitle={`Assessment ${result.id} • Evaluated on ${result.date}`}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Prominent Demo Disclaimer */}
        <Alert
          severity="warning"
          icon={<FlaskConical size={20} />}
          sx={{
            borderRadius: '10px',
            border: '1px solid #FDE68A',
            bgcolor: '#FFFBEB',
            color: '#78350F',
          }}
        >
          <Typography variant="subtitle2" fontWeight={700}>
            Frontend Demonstration Result — Not an Official Financial Decision
          </Typography>
          <Typography variant="caption" display="block" sx={{ mt: 0.25, color: '#92400E' }}>
            {result.disclaimer}
          </Typography>
        </Alert>

        {/* Hero Result Card + Factor Impact Chart */}
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, lg: 5 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent
                sx={{
                  p: 3.5,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  height: '100%',
                }}
              >
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <Chip label={result.id} size="small" variant="outlined" />
                  <Chip label="Demo Estimate" size="small" sx={{ bgcolor: '#EFF6FF', color: '#1D4ED8' }} />
                </Box>

                <ScoreGauge percentage={result.probability} status={result.status} />

                <Box sx={{ mt: 2.5, mb: 1 }}>
                  <StatusBadge status={result.status} size="medium" />
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: 340, lineHeight: 1.6 }}>
                  Estimated risk tier: <strong>{result.riskTier}</strong> • Monthly obligations represent{' '}
                  <strong>{result.dtiPercent ?? '—'}%</strong> of estimated monthly income.
                </Typography>

                <Divider sx={{ width: '100%', my: 2.5 }} />

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, justifyContent: 'center', width: '100%' }}>
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<Download size={16} />}
                    onClick={() => setReportDialogOpen(true)}
                  >
                    Download Report
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<PlusCircle size={16} />}
                    onClick={() => navigate('/assessment')}
                  >
                    New Assessment
                  </Button>
                  <Button
                    variant="text"
                    startIcon={<History size={16} />}
                    onClick={() => navigate('/history')}
                  >
                    History
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, lg: 7 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ color: '#14243A', fontSize: '1.05rem' }}>
                  Key Factor Influence Breakdown
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2.5 }}>
                  Relative positive and negative weight contributions in this demo simulation
                </Typography>

                <Box sx={{ width: '100%', height: 290 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={result.factorImpacts || []}
                      margin={{ top: 4, right: 24, left: 32, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                      <XAxis type="number" tick={{ fill: '#64748B', fontSize: 12 }} />
                      <YAxis
                        type="category"
                        dataKey="factor"
                        width={135}
                        tick={{ fill: '#1E293B', fontSize: 12, fontWeight: 500 }}
                      />
                      <ReferenceLine x={0} stroke="#94A3B8" />
                      <RechartsTooltip />
                      <Bar dataKey="impact" name="Score Impact" radius={[4, 4, 4, 4]}>
                        {(result.factorImpacts || []).map((entry) => (
                          <Cell
                            key={entry.factor}
                            fill={entry.impact >= 0 ? '#059669' : '#DC2626'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Positive vs Negative Factors */}
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                  <CheckCircle2 size={20} color="#059669" />
                  <Typography variant="h6" sx={{ color: '#14243A', fontSize: '1.05rem' }}>
                    Positive Factors
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {(result.positiveFactors || []).map((item) => (
                    <Box
                      key={item.title}
                      sx={{
                        p: 2,
                        borderRadius: '8px',
                        bgcolor: '#ECFDF5',
                        border: '1px solid #A7F3D0',
                      }}
                    >
                      <Typography variant="subtitle2" fontWeight={700} color="#065F46">
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#047857', mt: 0.4, fontSize: '0.84rem' }}>
                        {item.detail}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                  <AlertTriangle size={20} color="#D97706" />
                  <Typography variant="h6" sx={{ color: '#14243A', fontSize: '1.05rem' }}>
                    Areas Affecting Eligibility
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {(result.negativeFactors || []).map((item) => (
                    <Box
                      key={item.title}
                      sx={{
                        p: 2,
                        borderRadius: '8px',
                        bgcolor: '#FFFBEB',
                        border: '1px solid #FDE68A',
                      }}
                    >
                      <Typography variant="subtitle2" fontWeight={700} color="#92400E">
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#B45309', mt: 0.4, fontSize: '0.84rem' }}>
                        {item.detail}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Suggestions + Applicant Summary */}
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                  <Lightbulb size={20} color="#2563EB" />
                  <Typography variant="h6" sx={{ color: '#14243A', fontSize: '1.05rem' }}>
                    Personalized Improvement Suggestions
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {(result.suggestions || []).map((tip, index) => (
                    <Box
                      key={tip}
                      sx={{
                        display: 'flex',
                        gap: 1.5,
                        p: 1.75,
                        borderRadius: '8px',
                        bgcolor: '#F8FAFC',
                        border: '1px solid #E2E8F0',
                      }}
                    >
                      <Box
                        sx={{
                          width: 24,
                          height: 24,
                          borderRadius: '6px',
                          bgcolor: '#14243A',
                          color: '#FFFFFF',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Typography variant="body2" color="#334155" sx={{ lineHeight: 1.6 }}>
                        {tip}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                  <User size={20} color="#14243A" />
                  <Typography variant="h6" sx={{ color: '#14243A', fontSize: '1.05rem' }}>
                    Applicant Information Summary
                  </Typography>
                </Box>
                <Grid container spacing={1.75}>
                  {[
                    ['Applicant Name', result.applicantName],
                    ['Age', summary.age ? `${summary.age} years` : '—'],
                    ['Education', summary.educationLevel || '—'],
                    ['Employment', summary.employmentStatus || '—'],
                    ['Occupation', summary.occupation || result.occupation || '—'],
                    ['Annual Income', `₹${Number(result.annualIncome || 0).toLocaleString('en-IN')}`],
                    ['Monthly Obligations', `₹${Number(result.monthlyObligations || 0).toLocaleString('en-IN')}`],
                    ['Existing Loans', summary.existingLoans || '—'],
                    ['Active Credit Cards', summary.activeCards ?? '—'],
                    ['Credit History', summary.creditHistoryYears ? `${summary.creditHistoryYears} yrs` : '—'],
                    ['Payment Record', summary.paymentHistory || '—'],
                  ].map(([k, v]) => (
                    <Grid key={k} size={{ xs: 6 }}>
                      <Typography variant="caption" color="text.secondary" display="block">
                        {k}
                      </Typography>
                      <Typography variant="body2" fontWeight={600} color="#1E293B">
                        {v}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Download Report Preview Dialog */}
      <Dialog open={reportDialogOpen} onClose={() => setReportDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: '#14243A' }}>
          Download Demo Eligibility Report
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            Export a plain-text summary for assessment <strong>{result.id}</strong> ({result.applicantName}).
            The file clearly includes the frontend demonstration disclaimer.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setReportDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" color="secondary" startIcon={<Download size={16} />} onClick={handleDownloadTextReport}>
            Download .TXT Report
          </Button>
        </DialogActions>
      </Dialog>
    </AppShell>
  );
}
