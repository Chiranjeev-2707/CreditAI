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
} from '@mui/material';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo';

export default function ForgotPasswordPage() {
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
        bgcolor: '#F6F8FC',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2.5,
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 440 }}>
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <BrandLogo />
          <Button component={RouterLink} to="/login" startIcon={<ArrowLeft size={16} />} size="small">
            Back to Sign In
          </Button>
        </Box>

        <Card>
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Typography variant="h4" sx={{ fontSize: '1.5rem', color: '#14243A' }}>
              Reset your password
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748B', mt: 0.75, mb: 3 }}>
              Enter your email address and we&apos;ll simulate sending password recovery instructions.
            </Typography>

            {submitted ? (
              <Box sx={{ textAlign: 'center', py: 2 }}>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    bgcolor: '#ECFDF5',
                    color: '#059669',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <CheckCircle2 size={28} />
                </Box>
                <Typography variant="h6" sx={{ color: '#14243A', mb: 1 }}>
                  Reset Link Simulated
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748B', mb: 3, lineHeight: 1.6 }}>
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
                          <Mail size={16} color="#64748B" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                <Button type="submit" variant="contained" color="secondary" size="large" fullWidth>
                  Send Recovery Link
                </Button>
                <Typography variant="body2" sx={{ textAlign: 'center', color: '#64748B', mt: 1 }}>
                  Remembered your password?{' '}
                  <Link component={RouterLink} to="/login" underline="hover" sx={{ fontWeight: 600, color: '#2563EB' }}>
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
