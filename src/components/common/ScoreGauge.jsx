import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';

export default function ScoreGauge({ percentage = 0, status = 'Needs Improvement', size = 188 }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  let strokeColor = isDark ? '#FBBF24' : '#D97706';
  let trackBg = isDark ? 'rgba(251, 191, 36, 0.16)' : '#FEF3C7';
  if (status === 'Likely Approved' || clamped >= 72) {
    strokeColor = isDark ? '#10B981' : '#059669';
    trackBg = isDark ? 'rgba(16, 185, 129, 0.16)' : '#D1FAE5';
  } else if (status === 'Likely Rejected' || clamped < 48) {
    strokeColor = isDark ? '#F87171' : '#DC2626';
    trackBg = isDark ? 'rgba(248, 113, 113, 0.16)' : '#FEE2E2';
  }

  return (
    <Box
      sx={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={trackBg}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
        />
      </svg>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          px: 2,
        }}
      >
        <Typography
          className="tabular-nums"
          sx={{
            fontFamily: "'Manrope', sans-serif",
            fontSize: '2.35rem',
            fontWeight: 800,
            color: theme.palette.custom.heading,
            lineHeight: 1,
          }}
        >
          {clamped}%
        </Typography>
        <Typography
          variant="caption"
          sx={{
            mt: 0.75,
            fontWeight: 600,
            color: 'text.secondary',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            fontSize: '0.67rem',
          }}
        >
          Demo Likelihood
        </Typography>
      </Box>
    </Box>
  );
}
