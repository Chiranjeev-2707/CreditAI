import React, { useMemo } from 'react';
import { Alert, CssBaseline, Snackbar, ThemeProvider } from '@mui/material';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { getDesignTheme } from './theme/theme';
import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import AssessmentFormPage from './pages/AssessmentFormPage';
import EligibilityResultPage from './pages/EligibilityResultPage';
import AssessmentHistoryPage from './pages/AssessmentHistoryPage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';

function AppShellRoot() {
  const { themeMode, snackbar, closeToast } = useApp();
  const activeTheme = useMemo(() => getDesignTheme(themeMode), [themeMode]);

  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/assessment" element={<AssessmentFormPage />} />
          <Route path="/result" element={<EligibilityResultPage />} />
          <Route path="/history" element={<AssessmentHistoryPage />} />
          <Route path="/profile" element={<ProfileSettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3600}
        onClose={closeToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={closeToast}
          severity={snackbar.severity}
          variant="filled"
          sx={{ borderRadius: '8px', fontWeight: 500 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShellRoot />
    </AppProvider>
  );
}
