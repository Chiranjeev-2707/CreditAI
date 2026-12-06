import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo';
import ThemeToggleButton from '../components/common/ThemeToggleButton';
import introFinanceImg from '../assets/intro-finance.jpg';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const { loginDemo } = useApp();
  const [email, setEmail] = useState('aarav.sharma@creditai.demo');
  const [password, setPassword] = useState('Demo@2026');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    loginDemo(email.trim());
    navigate('/dashboard');
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default' }}>
      {/* Left Brand Trust Panel */}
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
            Clear credit insights before every card application.
          </Typography>
          <Typography variant="body2" sx={{ mt: 2, color: '#CBD5E1', lineHeight: 1.7, maxWidth: 420 }}>
            Sign in to access your assessment dashboard, evaluate new applicant profiles, and
            compare factor breakdowns.
          </Typography>
        </Box>

        <Box sx={{ my: 4 }}>
          <Box
            component="img"
            src={introFinanceImg}
            alt="Financial planning workspace"
            sx={{
              width: '100%',
              height: 220,
              objectFit: 'cover',
              objectPosition: 'center 22%',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.14)',
              mb: 3,
            }}
          />
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            {[
              'Multi-step eligibility wizard with plain-language guidance',
              'Transparent positive & risk factor breakdown',
              'Frontend demo authentication (JWT backend planned)',
            ].map((point) => (
              <Box key={point} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <CheckCircle2 size={16} color="#14B8A6" />
                <Typography variant="body2" sx={{ color: '#E2E8F0' }}>
                  {point}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Typography variant="caption" sx={{ color: '#94A3B8' }}>
          CreditAI • Frontend Prototype Stage
        </Typography>
      </Box>

      {/* Right Form Panel */}
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2.5, sm: 5 },
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 440 }}>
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

              <Typography variant="h4" sx={{ fontSize: '1.6rem', color: theme.palette.custom.heading }}>
                Welcome back
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.75, mb: 2.5 }}>
                Sign in to your CreditAI workspace to continue.
              </Typography>

              <Alert severity="info" sx={{ mb: 2.5, borderRadius: '8px', fontSize: '0.8rem' }}>
                Frontend-only authentication screen. Real JWT + database verification will connect
                in the backend phase.
              </Alert>

              <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={Boolean(errors.password)}
                  helperText={errors.password}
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

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        size="small"
                      />
                    }
                    label={<Typography variant="body2">Remember session</Typography>}
                  />
                  <Link
                    component={RouterLink}
                    to="/forgot-password"
                    variant="body2"
                    underline="hover"
                    sx={{ color: theme.palette.custom.accentBlue, fontWeight: 600 }}
                  >
                    Forgot password?
                  </Link>
                </Box>

                <Button type="submit" variant="contained" color="secondary" size="large" fullWidth>
                  Sign In to Dashboard
                </Button>

                <Divider sx={{ my: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    OR
                  </Typography>
                </Divider>

                <Button
                  type="button"
                  variant="outlined"
                  fullWidth
                  onClick={() => {
                    loginDemo('aarav.sharma@creditai.demo');
                    navigate('/dashboard');
                  }}
                >
                  Quick Demo Login
                </Button>
              </Box>

              <Typography variant="body2" sx={{ mt: 3, textAlign: 'center', color: 'text.secondary' }}>
                Don&apos;t have an account?{' '}
                <Link
                  component={RouterLink}
                  to="/register"
                  underline="hover"
                  sx={{ color: theme.palette.custom.accentBlue, fontWeight: 600 }}
                >
                  Create account
                </Link>
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
