import React, { useState } from 'react';
import {
  Alert,
  Avatar,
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
  Switch,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { Bell, KeyRound, LogOut, Save, Shield, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';

export default function ProfileSettingsPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const {
    user,
    updateUserProfile,
    notificationPrefs,
    updateNotificationPrefs,
    twoFactorPlanned,
    setTwoFactorPlanned,
    logoutDemo,
    showToast,
  } = useApp();

  const [form, setForm] = useState({
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    city: user.city,
    occupation: user.occupation,
    bio: user.bio,
  });
  const [errors, setErrors] = useState({});
  const [pwdDialogOpen, setPwdDialogOpen] = useState(false);
  const [pwdForm, setPwdForm] = useState({ current: '', next: '', confirm: '' });

  const initials = form.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const nextErr = {};
    if (!form.fullName.trim()) nextErr.fullName = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErr.email = 'Valid email address is required.';
    }
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;
    updateUserProfile(form);
  };

  const handlePasswordSubmit = () => {
    if (!pwdForm.current || pwdForm.next.length < 8 || pwdForm.next !== pwdForm.confirm) {
      showToast('Ensure new password is 8+ characters and matches confirmation.', 'error');
      return;
    }
    setPwdDialogOpen(false);
    setPwdForm({ current: '', next: '', confirm: '' });
    showToast('Password update simulated in frontend demo.', 'success');
  };

  const handleLogout = () => {
    logoutDemo();
    navigate('/login');
  };

  return (
    <AppShell
      title="Profile & Settings"
      subtitle="Manage applicant profile details, notification preferences, and account security"
    >
      <Grid container spacing={3}>
        {/* Left Column: Summary + Security */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Card>
              <CardContent sx={{ p: 3, textAlign: 'center' }}>
                <Avatar
                  sx={{
                    width: 76,
                    height: 76,
                    mx: 'auto',
                    mb: 2,
                    bgcolor: isDark ? '#2563EB' : '#14243A',
                    color: '#FFFFFF',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                  }}
                >
                  {initials || 'CA'}
                </Avatar>
                <Typography variant="h6" color={theme.palette.custom.heading}>
                  {user.fullName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.email}
                </Typography>
                <Box sx={{ mt: 1.5, display: 'flex', justifyContent: 'center', gap: 1 }}>
                  <Chip
                    label={user.role}
                    size="small"
                    sx={{ bgcolor: theme.palette.custom.infoBg, color: theme.palette.custom.accentBlue }}
                  />
                  <Chip label={`Member ${user.memberSince}`} size="small" variant="outlined" />
                </Box>

                <Divider sx={{ my: 2.5 }} />

                <Box sx={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" color="text.secondary">
                      Occupation
                    </Typography>
                    <Typography variant="caption" fontWeight={600}>
                      {user.occupation}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" color="text.secondary">
                      Location
                    </Typography>
                    <Typography variant="caption" fontWeight={600}>
                      {user.city}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" color="text.secondary">
                      Auth Status
                    </Typography>
                    <Typography variant="caption" fontWeight={600} color={theme.palette.custom.successText}>
                      Demo Session Active
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            <Card>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                  <Shield size={19} color={theme.palette.custom.heading} />
                  <Typography variant="h6" fontSize="1.02rem" color={theme.palette.custom.heading}>
                    Security & Session
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="body2" fontWeight={600}>
                        Two-Factor Auth (Planned)
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        UI toggle preview for Phase 2 security
                      </Typography>
                    </Box>
                    <Switch
                      checked={twoFactorPlanned}
                      onChange={() => {
                        setTwoFactorPlanned((p) => !p);
                        showToast('2FA preference toggled (UI preview).', 'info');
                      }}
                    />
                  </Box>

                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<KeyRound size={16} />}
                    onClick={() => setPwdDialogOpen(true)}
                  >
                    Change Password
                  </Button>

                  <Button variant="outlined" color="error" fullWidth startIcon={<LogOut size={16} />} onClick={handleLogout}>
                    Sign Out of Session
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Grid>

        {/* Right Column: Edit Profile + Notification Preferences */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Card>
              <CardContent sx={{ p: 3.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1 }}>
                  <UserCheck size={20} color={theme.palette.custom.accentBlue} />
                  <Typography variant="h6" color={theme.palette.custom.heading}>
                    Edit Profile Information
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
                  Changes are persisted locally in the application state during this frontend phase.
                </Typography>

                <Box component="form" onSubmit={handleSaveProfile} noValidate sx={{ pt: 0.5 }}>
                  <Grid container spacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Full Name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        error={Boolean(errors.fullName)}
                        helperText={errors.fullName}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Email Address"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="Phone Number"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        label="City / Region"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        label="Occupation / Title"
                        value={form.occupation}
                        onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        label="Profile Bio / Financial Goal"
                        multiline
                        rows={3}
                        value={form.bio}
                        onChange={(e) => setForm({ ...form, bio: e.target.value })}
                      />
                    </Grid>
                  </Grid>

                  <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button type="submit" variant="contained" color="secondary" startIcon={<Save size={16} />}>
                      Save Profile Changes
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            <Card>
              <CardContent sx={{ p: 3.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1 }}>
                  <Bell size={20} color="#14B8A6" />
                  <Typography variant="h6" color={theme.palette.custom.heading}>
                    Notification Preferences
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                  Configure alert preferences for future backend notification delivery.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {[
                    {
                      key: 'assessmentSummaryEmail',
                      title: 'Assessment Summary Emails',
                      desc: 'Receive a formatted copy of completed eligibility reports.',
                    },
                    {
                      key: 'eligibilityTips',
                      title: 'Credit Improvement Insights',
                      desc: 'Get tailored suggestions when debt-to-income ratios change.',
                    },
                    {
                      key: 'securityAlerts',
                      title: 'Account Security Alerts',
                      desc: 'Notify on new logins or password modifications.',
                    },
                    {
                      key: 'productUpdates',
                      title: 'Model & Platform Updates',
                      desc: 'Announcements when Scikit-learn ML scoring goes live.',
                    },
                  ].map((pref) => (
                    <Box
                      key={pref.key}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 2,
                        p: 1.75,
                        borderRadius: '8px',
                        bgcolor: theme.palette.custom.surfaceSubtle,
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Box>
                        <Typography variant="body2" fontWeight={600} color="text.primary">
                          {pref.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {pref.desc}
                        </Typography>
                      </Box>
                      <Switch
                        checked={Boolean(notificationPrefs[pref.key])}
                        onChange={() => updateNotificationPrefs(pref.key)}
                      />
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>

      {/* Change Password Modal */}
      <Dialog open={pwdDialogOpen} onClose={() => setPwdDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: theme.palette.custom.heading }}>
          Change Password (Demo)
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '12px !important' }}>
          <Alert severity="info" sx={{ fontSize: '0.78rem' }}>
            Frontend validation demo only. Real credential hashing happens in Phase 2 FastAPI.
          </Alert>
          <TextField
            label="Current Password"
            type="password"
            value={pwdForm.current}
            onChange={(e) => setPwdForm({ ...pwdForm, current: e.target.value })}
          />
          <TextField
            label="New Password (8+ chars)"
            type="password"
            value={pwdForm.next}
            onChange={(e) => setPwdForm({ ...pwdForm, next: e.target.value })}
          />
          <TextField
            label="Confirm New Password"
            type="password"
            value={pwdForm.confirm}
            onChange={(e) => setPwdForm({ ...pwdForm, confirm: e.target.value })}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setPwdDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" color="secondary" onClick={handlePasswordSubmit}>
            Update Password
          </Button>
        </DialogActions>
      </Dialog>
    </AppShell>
  );
}
