import React, { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  InputAdornment,
  LinearProgress,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { Eye, PlusCircle, RotateCcw, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import DemoNoticeBanner from '../components/common/DemoNoticeBanner';
import StatusBadge from '../components/common/StatusBadge';
import { useApp } from '../context/AppContext';

export default function AssessmentHistoryPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { assessments, selectResultById } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedDetail, setSelectedDetail] = useState(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = assessments.filter((item) => {
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.applicantName.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        (item.occupation || '').toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });

    if (sortBy === 'highest') {
      return [...list].sort((a, b) => b.probability - a.probability);
    }
    if (sortBy === 'lowest') {
      return [...list].sort((a, b) => a.probability - b.probability);
    }
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [assessments, searchQuery, statusFilter, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setSortBy('newest');
  };

  const handleViewFullReport = (id) => {
    selectResultById(id);
    navigate('/result');
  };

  return (
    <AppShell
      title="Assessment History"
      subtitle="Search, filter, and review saved demo credit eligibility evaluations"
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <DemoNoticeBanner
          compact
          title="Sample & Local Session History"
          message="Pre-populated sample records plus any new assessments you submit during this browser session appear below. MongoDB persistence will be integrated in Phase 2."
        />

        {/* Filters Toolbar */}
        <Card>
          <CardContent sx={{ p: 2.5 }}>
            <Grid container spacing={2} sx={{ alignItems: 'center' }}>
              <Grid size={{ xs: 12, md: 5 }}>
                <TextField
                  placeholder="Search by applicant name, occupation, or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search size={16} color={theme.palette.text.secondary} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField
                  select
                  label="Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <MenuItem value="All">All Statuses</MenuItem>
                  <MenuItem value="Likely Approved">Likely Approved</MenuItem>
                  <MenuItem value="Needs Improvement">Needs Improvement</MenuItem>
                  <MenuItem value="Likely Rejected">Likely Rejected</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
                <TextField
                  select
                  label="Sort By"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <MenuItem value="newest">Newest First</MenuItem>
                  <MenuItem value="highest">Highest Likelihood</MenuItem>
                  <MenuItem value="lowest">Lowest Likelihood</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, md: 1.5 }} sx={{ display: 'flex', justifyContent: { md: 'flex-end' } }}>
                <Button variant="outlined" fullWidth startIcon={<RotateCcw size={15} />} onClick={handleResetFilters}>
                  Reset
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Results Table or Empty State */}
        <Card>
          <CardContent sx={{ p: 0 }}>
            <Box
              sx={{
                px: 3,
                py: 2,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="subtitle1" fontWeight={700} color={theme.palette.custom.heading}>
                {filtered.length} {filtered.length === 1 ? 'Assessment' : 'Assessments'} Found
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                size="small"
                startIcon={<PlusCircle size={15} />}
                onClick={() => navigate('/assessment')}
              >
                New Assessment
              </Button>
            </Box>

            {filtered.length === 0 ? (
              <Box sx={{ p: 6, textAlign: 'center' }}>
                <Typography variant="h6" color={theme.palette.custom.heading} sx={{ mb: 1 }}>
                  No matching assessments found
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                  Try clearing your search query or selecting a different status filter.
                </Typography>
                <Button variant="outlined" onClick={handleResetFilters}>
                  Reset All Filters
                </Button>
              </Box>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead sx={{ bgcolor: theme.palette.custom.surfaceSubtle }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>ID</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Date</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Applicant</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Annual Income</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary', minWidth: 160 }}>
                        Demo Likelihood
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Status</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filtered.map((row) => {
                      const barColor =
                        row.probability >= 72
                          ? isDark
                            ? '#10B981'
                            : '#059669'
                          : row.probability >= 48
                            ? isDark
                              ? '#F59E0B'
                              : '#D97706'
                            : isDark
                              ? '#EF4444'
                              : '#DC2626';
                      return (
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
                            <Typography variant="body2" fontWeight={600} color="text.primary">
                              {row.applicantName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {row.occupation}
                            </Typography>
                          </TableCell>
                          <TableCell className="tabular-nums">
                            ₹{Number(row.annualIncome).toLocaleString('en-IN')}
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <LinearProgress
                                variant="determinate"
                                value={row.probability}
                                sx={{
                                  flexGrow: 1,
                                  height: 6,
                                  borderRadius: 3,
                                  bgcolor: theme.palette.custom.border,
                                  '& .MuiLinearProgress-bar': { bgcolor: barColor, borderRadius: 3 },
                                }}
                              />
                              <Typography className="tabular-nums" variant="body2" fontWeight={700}>
                                {row.probability}%
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={row.status} />
                          </TableCell>
                          <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                            <Box sx={{ display: 'inline-flex', gap: 1 }}>
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<Eye size={14} />}
                                onClick={() => setSelectedDetail(row)}
                                sx={{ whiteSpace: 'nowrap' }}
                              >
                                Quick View
                              </Button>
                              <Button
                                size="small"
                                onClick={() => handleViewFullReport(row.id)}
                                sx={{ whiteSpace: 'nowrap' }}
                              >
                                Full Report
                              </Button>
                            </Box>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>
      </Box>

      {/* Quick Detail Dialog */}
      <Dialog open={Boolean(selectedDetail)} onClose={() => setSelectedDetail(null)} maxWidth="sm" fullWidth>
        {selectedDetail && (
          <>
            <DialogTitle sx={{ fontWeight: 700, color: theme.palette.custom.heading }}>
              Assessment {selectedDetail.id} — {selectedDetail.applicantName}
            </DialogTitle>
            <DialogContent dividers>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <StatusBadge status={selectedDetail.status} size="medium" />
                <Typography className="tabular-nums" variant="h5" fontWeight={800} color={theme.palette.custom.heading}>
                  {selectedDetail.probability}% Demo Likelihood
                </Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Grid container spacing={1.5}>
                {[
                  ['Assessment Date', selectedDetail.date],
                  ['Occupation', selectedDetail.occupation],
                  ['Annual Income', `₹${Number(selectedDetail.annualIncome).toLocaleString('en-IN')}`],
                  ['Monthly Obligations', `₹${Number(selectedDetail.monthlyObligations).toLocaleString('en-IN')}`],
                  ['Risk Tier (Demo)', selectedDetail.riskTier],
                ].map(([k, v]) => (
                  <Grid key={k} size={{ xs: 6 }}>
                    <Typography variant="caption" color="text.secondary" display="block">
                      {k}
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {v}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2 }}>
              <Button onClick={() => setSelectedDetail(null)}>Close</Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  const id = selectedDetail.id;
                  setSelectedDetail(null);
                  handleViewFullReport(id);
                }}
              >
                Open Full Result Page
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </AppShell>
  );
}
