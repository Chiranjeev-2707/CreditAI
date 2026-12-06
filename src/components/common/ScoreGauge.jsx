import React from 'react';
import { Box, Typography } from '@mui/material';

export default function ScoreGauge({ percentage = 0, status = 'Needs Improvement', size = 188 }) {
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  let strokeColor = '#D97706';
  let trackBg = '#FEF3C7';
  if (status === 'Likely Approved' || clamped >= 72) {
    strokeColor = '#059669';
    trackBg = '#D1FAE5';
  } else if (status === 'Likely Rejected' || clamped < 48) {
    strokeColor = '#DC2626';
    trackBg = '#FEE2E2';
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
            color: '#14243A',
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
            color: '#64748B',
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
