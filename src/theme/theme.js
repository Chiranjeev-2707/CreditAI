import { createTheme } from '@mui/material/styles';

export function getDesignTheme(mode = 'dark') {
  const isDark = mode === 'dark';

  const custom = isDark
    ? {
        heading: '#F8FAFC',
        surfaceSubtle: '#162338',
        surfaceElevated: '#1A2942',
        border: '#24344D',
        borderStrong: '#334155',
        accentBlue: '#60A5FA',
        accentTeal: '#2DD4BF',
        infoBg: 'rgba(37, 99, 235, 0.14)',
        infoBorder: 'rgba(96, 165, 250, 0.32)',
        infoText: '#BFDBFE',
        successBg: 'rgba(5, 150, 105, 0.16)',
        successBorder: 'rgba(52, 211, 153, 0.35)',
        successText: '#6EE7B7',
        successSubtext: '#A7F3D0',
        warningBg: 'rgba(217, 119, 6, 0.15)',
        warningBorder: 'rgba(251, 191, 36, 0.35)',
        warningText: '#FCD34D',
        warningSubtext: '#FDE68A',
        errorBg: 'rgba(220, 38, 38, 0.15)',
        errorBorder: 'rgba(248, 113, 113, 0.35)',
        errorText: '#FCA5A5',
        chartGrid: '#24344D',
        chartTick: '#94A3B8',
        heroCardBg: '#0E1726',
        sidebarBg: '#09111E',
        navGlassBg: 'rgba(11, 19, 32, 0.90)',
      }
    : {
        heading: '#14243A',
        surfaceSubtle: '#F8FAFC',
        surfaceElevated: '#FFFFFF',
        border: '#E2E8F0',
        borderStrong: '#CBD5E1',
        accentBlue: '#2563EB',
        accentTeal: '#0D9488',
        infoBg: '#EFF6FF',
        infoBorder: '#BFDBFE',
        infoText: '#1E3A8A',
        successBg: '#ECFDF5',
        successBorder: '#A7F3D0',
        successText: '#065F46',
        successSubtext: '#047857',
        warningBg: '#FFFBEB',
        warningBorder: '#FDE68A',
        warningText: '#92400E',
        warningSubtext: '#B45309',
        errorBg: '#FEF2F2',
        errorBorder: '#FECACA',
        errorText: '#B91C1C',
        chartGrid: '#E2E8F0',
        chartTick: '#64748B',
        heroCardBg: '#14243A',
        sidebarBg: '#14243A',
        navGlassBg: 'rgba(255, 255, 255, 0.94)',
      };

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#3B82F6' : '#14243A',
        light: isDark ? '#60A5FA' : '#1E3554',
        dark: isDark ? '#2563EB' : '#0C1726',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#2563EB',
        light: '#3B82F6',
        dark: '#1D4ED8',
        contrastText: '#FFFFFF',
      },
      info: {
        main: '#14B8A6',
        light: '#2DD4BF',
        dark: '#0D9488',
        contrastText: '#FFFFFF',
      },
      success: {
        main: isDark ? '#10B981' : '#059669',
        light: isDark ? 'rgba(16, 185, 129, 0.16)' : '#D1FAE5',
        dark: '#047857',
      },
      warning: {
        main: isDark ? '#F59E0B' : '#D97706',
        light: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FEF3C7',
        dark: '#B45309',
      },
      error: {
        main: isDark ? '#EF4444' : '#DC2626',
        light: isDark ? 'rgba(239, 68, 68, 0.16)' : '#FEE2E2',
        dark: '#B91C1C',
      },
      background: {
        default: isDark ? '#0B1320' : '#F6F8FC',
        paper: isDark ? '#111C2E' : '#FFFFFF',
      },
      text: {
        primary: isDark ? '#F1F5F9' : '#1E293B',
        secondary: isDark ? '#94A3B8' : '#64748B',
      },
      divider: custom.border,
      custom,
    },
    typography: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      h1: {
        fontFamily: "'Manrope', 'Inter', sans-serif",
        fontWeight: 800,
        letterSpacing: '-0.025em',
      },
      h2: {
        fontFamily: "'Manrope', 'Inter', sans-serif",
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      h3: {
        fontFamily: "'Manrope', 'Inter', sans-serif",
        fontWeight: 700,
        letterSpacing: '-0.015em',
      },
      h4: {
        fontFamily: "'Manrope', 'Inter', sans-serif",
        fontWeight: 700,
        letterSpacing: '-0.01em',
      },
      h5: {
        fontFamily: "'Manrope', 'Inter', sans-serif",
        fontWeight: 700,
      },
      h6: {
        fontFamily: "'Manrope', 'Inter', sans-serif",
        fontWeight: 600,
      },
      button: {
        fontWeight: 600,
        textTransform: 'none',
      },
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            boxShadow: 'none',
            padding: '9px 18px',
            '&:hover': {
              boxShadow: 'none',
            },
          },
          containedSecondary: {
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            '&:hover': {
              backgroundColor: '#1D4ED8',
            },
          },
          outlined: {
            borderColor: custom.borderStrong,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            borderRadius: 10,
          },
          outlined: {
            borderColor: custom.border,
          },
        },
      },
      MuiCard: {
        defaultProps: {
          variant: 'outlined',
        },
        styleOverrides: {
          root: {
            borderColor: custom.border,
            borderRadius: 10,
            backgroundColor: isDark ? '#111C2E' : '#FFFFFF',
            boxShadow: isDark
              ? '0 1px 3px rgba(0, 0, 0, 0.35)'
              : '0 1px 2px rgba(15, 23, 42, 0.04)',
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          size: 'small',
          fullWidth: true,
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            backgroundColor: isDark ? '#0E1726' : '#FFFFFF',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: custom.borderStrong,
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#64748B' : '#94A3B8',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#60A5FA' : '#2563EB',
              borderWidth: 1.5,
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
            borderRadius: 6,
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: custom.border,
          },
        },
      },
    },
  });
}
