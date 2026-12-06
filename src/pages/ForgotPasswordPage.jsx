import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  InputAdornment,
  Link,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo';
import ThemeToggleButton from '../components/common/ThemeToggleButton';

export default function ForgotPasswordPage() {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid registered email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2.5,
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 440 }}>
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <BrandLogo variant="auto" />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ThemeToggleButton />
            <Button component={RouterLink} to="/login" startIcon={<ArrowLeft size={16} />} size="small">
              Back to Sign In
            </Button>
          </Box>
        </Box>

        <Card>
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Typography variant="h4" sx={{ fontSize: '1.5rem', color: theme.palette.custom.heading }}>
              Reset your password
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.75, mb: 3 }}>
              Enter your email address and we&apos;ll simulate sending password recovery instructions.
            </Typography>

            {submitted ? (
              <Box sx={{ textAlign: 'center', py: 2 }}>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    bgcolor: theme.palette.custom.successBg,
                    color: theme.palette.custom.successText,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <CheckCircle2 size={28} />
                </Box>
                <Typography variant="h6" sx={{ color: theme.palette.custom.heading, mb: 1 }}>
                  Reset Link Simulated
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.6 }}>
                  In production (with FastAPI email service), recovery instructions would be sent to{' '}
                  <strong>{email}</strong>.
                </Typography>
                <Button component={RouterLink} to="/login" variant="contained" color="secondary" fullWidth>
                  Return to Sign In
                </Button>
              </Box>
            ) : (
              <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Alert severity="info" sx={{ borderRadius: '8px', fontSize: '0.8rem' }}>
                  Frontend demo flow — no actual email is dispatched at this stage.
                </Alert>
                <TextField
                  label="Email Address"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  error={Boolean(error)}
                  helperText={error}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Mail size={16} color={theme.palette.text.secondary} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                <Button type="submit" variant="contained" color="secondary" size="large" fullWidth>
                  Send Recovery Link
                </Button>
                <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary', mt: 1 }}>
                  Remembered your password?{' '}
                  <Link
                    component={RouterLink}
                    to="/login"
                    underline="hover"
                    sx={{ fontWeight: 600, color: theme.palette.custom.accentBlue }}
                  >
                    Sign in
                  </Link>
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
