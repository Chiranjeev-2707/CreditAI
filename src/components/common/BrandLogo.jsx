import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';

export default function BrandLogo({ variant = 'auto', size = 'medium' }) {
  const theme = useTheme();
  const isDarkBg =
    variant === 'dark' || (variant === 'auto' && theme.palette.mode === 'dark');
  const iconSize = size === 'small' ? 28 : 34;
  const fontSize = size === 'small' ? '1.05rem' : '1.25rem';

  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, userSelect: 'none' }}>
      <Box
        sx={{
          width: iconSize,
          height: iconSize,
          borderRadius: '8px',
          bgcolor: isDarkBg ? 'rgba(20, 184, 166, 0.16)' : '#14243A',
          border: isDarkBg ? '1px solid rgba(20, 184, 166, 0.38)' : '1px solid #1E3554',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <svg
          width={iconSize * 0.62}
          height={iconSize * 0.62}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="5"
            width="19"
            height="14"
            rx="2.5"
            stroke="#14B8A6"
            strokeWidth="2"
          />
          <path d="M2.5 9.5H21.5" stroke="#3B82F6" strokeWidth="2" />
          <path
            d="M7 14.5L10.2 14.5L12 12.2L14 15.8L15.6 13.8H17.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.4 }}>
        <Typography
          sx={{
            fontFamily: "'Manrope', sans-serif",
            fontWeight: 800,
            fontSize,
            letterSpacing: '-0.02em',
            color: isDarkBg ? '#FFFFFF' : '#14243A',
            lineHeight: 1,
          }}
        >
          Credit
          <Box component="span" sx={{ color: isDarkBg ? '#14B8A6' : '#2563EB' }}>
            AI
          </Box>
        </Typography>
      </Box>
    </Box>
  );
}
