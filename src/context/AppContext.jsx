import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_ASSESSMENTS,
  INITIAL_NOTIFICATION_PREFS,
  INITIAL_USER_PROFILE,
} from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(INITIAL_USER_PROFILE);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [assessments, setAssessments] = useState(INITIAL_ASSESSMENTS);
  const [latestResult, setLatestResult] = useState(INITIAL_ASSESSMENTS[0]);
  const [notificationPrefs, setNotificationPrefs] = useState(INITIAL_NOTIFICATION_PREFS);
  const [twoFactorPlanned, setTwoFactorPlanned] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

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
    setNotificationPrefs((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      return next;
    });
    showToast('Notification preference updated.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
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
