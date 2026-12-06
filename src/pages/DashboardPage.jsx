import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useTheme,
} from '@mui/material';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Lightbulb,
  PlusCircle,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import DemoNoticeBanner from '../components/common/DemoNoticeBanner';
import StatusBadge from '../components/common/StatusBadge';
import { useApp } from '../context/AppContext';
import { MONTHLY_ACTIVITY_DATA } from '../data/mockData';

export default function DashboardPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { user, assessments, selectResultById } = useApp();

  const totalCount = assessments.length;
  const approvedCount = assessments.filter((a) => a.status === 'Likely Approved').length;
  const reviewCount = assessments.filter((a) => a.status === 'Needs Improvement').length;
  const rejectedCount = assessments.filter((a) => a.status === 'Likely Rejected').length;
  const avgLikelihood = totalCount
    ? Math.round(assessments.reduce((acc, cur) => acc + cur.probability, 0) / totalCount)
    : 0;

  const pieData = [
    { name: 'Likely Approved', value: approvedCount, color: isDark ? '#10B981' : '#059669' },
    { name: 'Needs Improvement', value: reviewCount, color: isDark ? '#F59E0B' : '#D97706' },
    { name: 'Likely Rejected', value: rejectedCount, color: isDark ? '#EF4444' : '#DC2626' },
  ].filter((d) => d.value > 0);

  const kpiCards = [
    {
      label: 'Total Assessments',
      value: totalCount,
      hint: 'Sample + local session runs',
      icon: ClipboardList,
      accent: theme.palette.custom.accentBlue,
      bg: theme.palette.custom.infoBg,
    },
    {
      label: 'Approved Predictions',
      value: approvedCount,
      hint: 'Demo score ≥ 72%',
      icon: CheckCircle2,
      accent: theme.palette.custom.successText,
      bg: theme.palette.custom.successBg,
    },
    {
      label: 'Needs Improvement',
      value: reviewCount,
      hint: 'Pending / borderline review',
      icon: Clock,
      accent: theme.palette.custom.warningText,
      bg: theme.palette.custom.warningBg,
    },
    {
      label: 'Rejected Predictions',
      value: rejectedCount,
      hint: 'Demo score < 48%',
      icon: XCircle,
      accent: theme.palette.custom.errorText,
      bg: theme.palette.custom.errorBg,
    },
  ];

  const handleOpenReport = (id) => {
    selectResultById(id);
    navigate('/result');
  };

  const tooltipStyle = {
    borderRadius: 8,
    backgroundColor: isDark ? '#162338' : '#FFFFFF',
    border: `1px solid ${theme.palette.custom.border}`,
    color: theme.palette.text.primary,
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
  };

  return (
    <AppShell
      title="Dashboard"
      subtitle="Overview of credit card eligibility assessments and financial indicators"
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Welcome Header */}
        <Card
          sx={{
            bgcolor: isDark ? '#142238' : '#14243A',
            color: '#FFFFFF',
            border: isDark ? `1px solid ${theme.palette.custom.borderStrong}` : 'none',
          }}
        >
          <CardContent
            sx={{
              p: { xs: 2.5, sm: 3.5 },
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'flex-start', md: 'center' },
              justifyContent: 'space-between',
              gap: 2.5,
            }}
          >
            <Box>
              <Chip
                label="Applicant Workspace"
                size="small"
                sx={{
                  bgcolor: 'rgba(20, 184, 166, 0.16)',
                  color: '#5EEAD4',
                  border: '1px solid rgba(20, 184, 166, 0.35)',
                  mb: 1.5,
                }}
              />
              <Typography variant="h4" sx={{ fontSize: { xs: '1.45rem', sm: '1.75rem' } }}>
                Welcome back, {user.fullName}
              </Typography>
              <Typography variant="body2" sx={{ color: '#CBD5E1', mt: 0.75, maxWidth: 600 }}>
                Review your recent eligibility simulations, inspect financial health metrics, or
                launch a guided 4-step credit card eligibility check.
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<PlusCircle size={18} />}
                onClick={() => navigate('/assessment')}
                sx={{
                  bgcolor: '#14B8A6',
                  color: '#0C1726',
                  fontWeight: 700,
                  '&:hover': { bgcolor: '#2DD4BF' },
                }}
              >
                Start New Assessment
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/history')}
                sx={{
                  borderColor: 'rgba(255,255,255,0.28)',
                  color: '#FFFFFF',
                  '&:hover': { borderColor: '#FFFFFF', bgcolor: 'rgba(255,255,255,0.06)' },
                }}
              >
                View All History
              </Button>
            </Box>
          </CardContent>
        </Card>

        <DemoNoticeBanner compact />

        {/* KPI Grid */}
        <Grid container spacing={2.5}>
          {kpiCards.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Grid key={kpi.label} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 2.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.75 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        {kpi.label}
                      </Typography>
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: '8px',
                          bgcolor: kpi.bg,
                          color: kpi.accent,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon size={18} />
                      </Box>
                    </Box>
                    <Typography
                      className="tabular-nums"
                      sx={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '2rem',
                        fontWeight: 800,
                        color: theme.palette.custom.heading,
                        lineHeight: 1.1,
                      }}
                    >
                      {kpi.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.75 }}>
                      {kpi.hint}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* Charts Row */}
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5, flexWrap: 'wrap', gap: 1 }}>
                  <Box>
                    <Typography variant="h6" sx={{ color: theme.palette.custom.heading, fontSize: '1.05rem' }}>
                      Monthly Assessment Activity
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Sample 6-month trend of simulated assessment outcomes
                    </Typography>
                  </Box>
                  <Chip label="Sample Trend Data" size="small" variant="outlined" />
                </Box>

                <Box sx={{ width: '100%', height: 270 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MONTHLY_ACTIVITY_DATA} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                      <defs>
                        <linearGradient id="approvedGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.01} />
                        </linearGradient>
                        <linearGradient id="reviewGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.24} />
                          <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.01} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.custom.chartGrid} vertical={false} />
                      <XAxis dataKey="month" tick={{ fill: theme.palette.custom.chartTick, fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: theme.palette.custom.chartTick, fontSize: 12 }} axisLine={false} tickLine={false} />
                      <RechartsTooltip contentStyle={tooltipStyle} />
                      <Area
                        type="monotone"
                        dataKey="approved"
                        name="Likely Approved"
                        stroke="#3B82F6"
                        strokeWidth={2.5}
                        fill="url(#approvedGrad)"
                      />
                      <Area
                        type="monotone"
                        dataKey="review"
                        name="Needs Improvement"
                        stroke="#14B8A6"
                        strokeWidth={2}
                        fill="url(#reviewGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Typography variant="h6" sx={{ color: theme.palette.custom.heading, fontSize: '1.05rem' }}>
                  Approval Probability Split
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1.5 }}>
                  Avg. likelihood across {totalCount} assessments: <strong>{avgLikelihood}%</strong>
                </Typography>

                <Box sx={{ width: '100%', height: 195, position: 'relative' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={54}
                        outerRadius={78}
                        paddingAngle={3}
                        stroke="none"
                      >
                        {pieData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip contentStyle={tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      pointerEvents: 'none',
                    }}
                  >
                    <Typography className="tabular-nums" variant="h5" sx={{ fontWeight: 800, color: theme.palette.custom.heading }}>
                      {avgLikelihood}%
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem' }}>
                      Avg. Demo
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {pieData.map((item) => (
                    <Box
                      key={item.name}
                      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: item.color }} />
                        <Typography variant="body2" sx={{ color: 'text.primary' }}>
                          {item.name}
                        </Typography>
                      </Box>
                      <Typography className="tabular-nums" variant="body2" fontWeight={700}>
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Credit Profile Overview + Financial Insights */}
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                  <ShieldCheck size={20} color={theme.palette.custom.accentBlue} />
                  <Typography variant="h6" sx={{ color: theme.palette.custom.heading, fontSize: '1.05rem' }}>
                    Credit Profile Overview
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
                  Illustrative readiness indicators based on your most recent demo profile.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.25 }}>
                  {[
                    { label: 'Payment Punctuality', score: 92, color: isDark ? '#10B981' : '#059669', tag: 'Strong' },
                    { label: 'Debt-to-Income Headroom', score: 81, color: '#3B82F6', tag: 'Healthy' },
                    { label: 'Credit History Depth', score: 74, color: '#14B8A6', tag: 'Established' },
                    { label: 'Revolving Card Load', score: 78, color: '#3B82F6', tag: 'Balanced' },
                  ].map((metric) => (
                    <Box key={metric.label}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                        <Typography variant="body2" fontWeight={600} color="text.primary">
                          {metric.label}
                        </Typography>
                        <Typography variant="caption" fontWeight={700} sx={{ color: metric.color }}>
                          {metric.tag} ({metric.score}%)
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={metric.score}
                        sx={{
                          height: 7,
                          borderRadius: 4,
                          bgcolor: theme.palette.custom.border,
                          '& .MuiLinearProgress-bar': {
                            bgcolor: metric.color,
                            borderRadius: 4,
                          },
                        }}
                      />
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
                  <Lightbulb size={20} color={isDark ? '#FBBF24' : '#D97706'} />
                  <Typography variant="h6" sx={{ color: theme.palette.custom.heading, fontSize: '1.05rem' }}>
                    Helpful Financial Insights
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
                  {[
                    {
                      title: 'Keep Monthly Obligations Below 35% of Income',
                      desc: 'Lower fixed EMI commitments directly improve disposable repayment margin in underwriting models.',
                    },
                    {
                      title: 'Maintain Uninterrupted On-Time Payments',
                      desc: 'Payment behaviour is typically the single highest-weighted feature in credit approval scoring.',
                    },
                    {
                      title: 'Space Out New Card Applications',
                      desc: 'Submitting multiple credit card applications within 90 days can signal short-term credit stress.',
                    },
                  ].map((tip) => (
                    <Box
                      key={tip.title}
                      sx={{
                        p: 1.75,
                        borderRadius: '8px',
                        bgcolor: theme.palette.custom.surfaceSubtle,
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.4 }}>
                        <TrendingUp size={15} color="#14B8A6" />
                        <Typography variant="subtitle2" fontWeight={700} color={theme.palette.custom.heading}>
                          {tip.title}
                        </Typography>
                      </Box>
                      <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5, display: 'block' }}>
                        {tip.desc}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Recent Assessment History Table */}
        <Card>
          <CardContent sx={{ p: 0 }}>
            <Box
              sx={{
                p: 3,
                pb: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 1.5,
              }}
            >
              <Box>
                <Typography variant="h6" sx={{ color: theme.palette.custom.heading, fontSize: '1.05rem' }}>
                  Recent Assessment History
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Click any record to inspect its full demo eligibility breakdown
                </Typography>
              </Box>
              <Button size="small" endIcon={<ArrowRight size={15} />} onClick={() => navigate('/history')}>
                All Assessments
              </Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead sx={{ bgcolor: theme.palette.custom.surfaceSubtle }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Applicant</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Annual Income</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Demo Likelihood</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Status</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                      Action
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {assessments.slice(0, 5).map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell
                        className="tabular-nums"
                        sx={{ fontWeight: 600, color: theme.palette.custom.heading, whiteSpace: 'nowrap' }}
                      >
                        {row.id}
                      </TableCell>
                      <TableCell className="tabular-nums" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>
                        {row.date}
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={600}>
                          {row.applicantName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {row.occupation}
                        </Typography>
                      </TableCell>
                      <TableCell className="tabular-nums">
                        ₹{Number(row.annualIncome).toLocaleString('en-IN')}
                      </TableCell>
                      <TableCell className="tabular-nums" sx={{ fontWeight: 700, color: theme.palette.custom.heading }}>
                        {row.probability}%
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={row.status} />
                      </TableCell>
                      <TableCell align="right">
                        <Button size="small" onClick={() => handleOpenReport(row.id)}>
                          View Report
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </AppShell>
  );
}
