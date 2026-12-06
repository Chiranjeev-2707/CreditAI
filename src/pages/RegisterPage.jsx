import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo';
import ThemeToggleButton from '../components/common/ThemeToggleButton';
import { useApp } from '../context/AppContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const { registerDemo } = useApp();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const updateField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.password || form.password.length < 8) {
      next.password = 'Password must be at least 8 characters long.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (!form.agreeTerms) {
      next.agreeTerms = 'Please accept the demo terms to continue.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    registerDemo({ fullName: form.fullName.trim(), email: form.email.trim() });
    navigate('/dashboard');
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default' }}>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          width: '44%',
          bgcolor: theme.palette.custom.sidebarBg,
          borderRight: theme.palette.mode === 'dark' ? `1px solid ${theme.palette.custom.border}` : 'none',
          color: '#FFFFFF',
          p: 5,
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Box component={RouterLink} to="/" sx={{ textDecoration: 'none' }}>
            <BrandLogo variant="dark" />
          </Box>
          <Typography variant="h3" sx={{ mt: 5, fontSize: '2rem', lineHeight: 1.2 }}>
            Create your personal credit readiness account.
          </Typography>
          <Typography variant="body2" sx={{ mt: 2, color: '#CBD5E1', lineHeight: 1.7, maxWidth: 420 }}>
            Track eligibility estimates, review factor impacts, and compare assessments over time
            in one structured workspace.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
          {[
            'Guided 4-step credit application simulation',
            'Interactive factor impact charts via Recharts',
            'Assessment history & downloadable demo summaries',
          ].map((item) => (
            <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <CheckCircle2 size={17} color="#14B8A6" />
              <Typography variant="body2" sx={{ color: '#E2E8F0' }}>
                {item}
              </Typography>
            </Box>
          ))}
        </Box>

        <Typography variant="caption" sx={{ color: '#94A3B8' }}>
          CreditAI • Frontend Registration Screen
        </Typography>
      </Box>

      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2.5, sm: 5 },
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 460 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
            <Button
              component={RouterLink}
              to="/"
              startIcon={<ArrowLeft size={16} />}
              sx={{ color: 'text.secondary', px: 0 }}
            >
              Back to Homepage
            </Button>
            <ThemeToggleButton />
          </Box>

          <Card>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 2 }}>
                <BrandLogo variant="auto" />
              </Box>
              <Typography variant="h4" sx={{ fontSize: '1.55rem', color: theme.palette.custom.heading }}>
                Create your account
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.75, mb: 2.5 }}>
                Set up a local demo profile to explore CreditAI features.
              </Typography>

              <Alert severity="info" sx={{ mb: 2.5, borderRadius: '8px', fontSize: '0.8rem' }}>
                Account data stays in local browser state during this frontend phase.
              </Alert>

              <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Full Name"
                  placeholder="e.g. Priya Nair"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  error={Boolean(errors.fullName)}
                  helperText={errors.fullName}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <User size={16} color={theme.palette.text.secondary} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <TextField
                  label="Email Address"
                  type="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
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

                <TextField
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  error={Boolean(errors.password)}
                  helperText={errors.password || 'Minimum 8 characters'}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock size={16} color={theme.palette.text.secondary} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="Toggle password visibility"
                            onClick={() => setShowPassword((p) => !p)}
                            edge="end"
                            size="small"
                          >
                            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <TextField
                  label="Confirm Password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  error={Boolean(errors.confirmPassword)}
                  helperText={errors.confirmPassword}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock size={16} color={theme.palette.text.secondary} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <Box>
                  <FormControlLabel
                    control={
                      <Checkbox
                        size="small"
                        checked={form.agreeTerms}
                        onChange={(e) => updateField('agreeTerms', e.target.checked)}
                      />
                    }
                    label={
                      <Typography variant="body2" color="text.secondary">
                        I understand this is a frontend demonstration interface.
                      </Typography>
                    }
                  />
                  {errors.agreeTerms && <FormHelperText error>{errors.agreeTerms}</FormHelperText>}
                </Box>

                <Button type="submit" variant="contained" color="secondary" size="large" fullWidth>
                  Create Demo Account
                </Button>
              </Box>

              <Typography variant="body2" sx={{ mt: 3, textAlign: 'center', color: 'text.secondary' }}>
                Already have an account?{' '}
                <Link
                  component={RouterLink}
                  to="/login"
                  underline="hover"
                  sx={{ color: theme.palette.custom.accentBlue, fontWeight: 600 }}
                >
                  Sign in
                </Link>
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
