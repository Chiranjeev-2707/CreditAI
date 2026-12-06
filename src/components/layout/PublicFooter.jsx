import React from 'react';
import { Box, Container, Divider, Grid, Typography, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';

export default function PublicFooter() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: isDark ? '#070D17' : '#14243A',
        color: '#CBD5E1',
        borderTop: isDark ? '1px solid #1E293B' : 'none',
        pt: 7,
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <BrandLogo variant="dark" />
            <Typography variant="body2" sx={{ mt: 2, color: '#94A3B8', lineHeight: 1.7, maxWidth: 320 }}>
              CreditAI is an AI-powered credit card approval prediction interface built to help
              applicants understand eligibility drivers before formally applying.
            </Typography>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography variant="subtitle2" sx={{ color: '#FFFFFF', fontWeight: 700, mb: 1.5 }}>
              Platform
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                { label: 'Overview', to: '/' },
                { label: 'Check Eligibility', to: '/assessment' },
                { label: 'User Dashboard', to: '/dashboard' },
                { label: 'Assessment History', to: '/history' },
              ].map((link) => (
                <Typography
                  key={link.label}
                  component={RouterLink}
                  to={link.to}
                  variant="body2"
                  sx={{
                    color: '#94A3B8',
                    textDecoration: 'none',
                    '&:hover': { color: '#14B8A6' },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2.5 }}>
            <Typography variant="subtitle2" sx={{ color: '#FFFFFF', fontWeight: 700, mb: 1.5 }}>
              Account
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                { label: 'Sign In', to: '/login' },
                { label: 'Create Account', to: '/register' },
                { label: 'Reset Password', to: '/forgot-password' },
                { label: 'Profile & Settings', to: '/profile' },
              ].map((link) => (
                <Typography
                  key={link.label}
                  component={RouterLink}
                  to={link.to}
                  variant="body2"
                  sx={{
                    color: '#94A3B8',
                    textDecoration: 'none',
                    '&:hover': { color: '#14B8A6' },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <Typography variant="subtitle2" sx={{ color: '#FFFFFF', fontWeight: 700, mb: 1.5 }}>
              Development Status
            </Typography>
            <Typography variant="body2" sx={{ color: '#94A3B8', lineHeight: 1.65 }}>
              Frontend Milestone (React + Material UI + Recharts). Python FastAPI backend,
              Scikit-learn ML model, and MongoDB database integration are planned next.
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(148, 163, 184, 0.2)', my: 4 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 1,
          }}
        >
          <Typography variant="caption" sx={{ color: '#94A3B8' }}>
            © 2026 CreditAI Project. Frontend Demonstration Release.
          </Typography>
          <Typography variant="caption" sx={{ color: '#64748B' }}>
            Demo predictions are illustrative only and do not represent real bank credit underwriting.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
