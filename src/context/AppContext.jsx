import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_ASSESSMENTS,
  INITIAL_NOTIFICATION_PREFS,
  INITIAL_USER_PROFILE,
} from '../data/mockData';

const AppContext = createContext(null);

const THEME_STORAGE_KEY = 'creditai-theme-mode';

function getInitialThemeMode() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

export function AppProvider({ children }) {
  const [themeMode, setThemeMode] = useState(getInitialThemeMode);
  const [user, setUser] = useState(INITIAL_USER_PROFILE);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [assessments, setAssessments] = useState(INITIAL_ASSESSMENTS);
  const [latestResult, setLatestResult] = useState(INITIAL_ASSESSMENTS[0]);
  const [notificationPrefs, setNotificationPrefs] = useState(INITIAL_NOTIFICATION_PREFS);
  const [twoFactorPlanned, setTwoFactorPlanned] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  const toggleThemeMode = () => {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const showToast = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const closeToast = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const loginDemo = (email) => {
    if (email) {
      setUser((prev) => ({ ...prev, email }));
    }
    setIsAuthenticated(true);
    showToast('Signed in to CreditAI Demo Workspace.', 'success');
  };

  const registerDemo = ({ fullName, email }) => {
    setUser((prev) => ({
      ...prev,
      fullName: fullName || prev.fullName,
      email: email || prev.email,
    }));
    setIsAuthenticated(true);
    showToast('Demo account created! Welcome to CreditAI.', 'success');
  };

  const logoutDemo = () => {
    setIsAuthenticated(false);
    showToast('You have been logged out of the demo session.', 'info');
  };

  const addAssessmentResult = (result) => {
    setAssessments((prev) => [result, ...prev]);
    setLatestResult(result);
    showToast('Demo eligibility assessment completed.', 'success');
  };

  const selectResultById = (id) => {
    const found = assessments.find((item) => item.id === id);
    if (found) {
      setLatestResult(found);
      return found;
    }
    return null;
  };

  const updateUserProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }));
    showToast('Profile details updated locally.', 'success');
  };

  const updateNotificationPrefs = (key) => {
    setNotificationPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
    showToast('Notification preference updated.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        themeMode,
        toggleThemeMode,
        user,
        isAuthenticated,
        assessments,
        latestResult,
        notificationPrefs,
        twoFactorPlanned,
        setTwoFactorPlanned,
        snackbar,
        showToast,
        closeToast,
        loginDemo,
        registerDemo,
        logoutDemo,
        addAssessmentResult,
        selectResultById,
        setLatestResult,
        updateUserProfile,
        updateNotificationPrefs,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
