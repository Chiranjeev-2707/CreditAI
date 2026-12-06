import React from 'react';
import { Box, Chip, Typography, useTheme } from '@mui/material';
import { FlaskConical } from 'lucide-react';

export default function DemoNoticeBanner({
  title = 'Frontend Demonstration Mode',
  message = 'Predictions shown are simulated using frontend placeholder logic. Python FastAPI backend, Scikit-learn ML model, and MongoDB integration are scheduled for the next phase.',
  compact = false,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'flex-start', sm: 'center' },
        justifyContent: 'space-between',
        gap: 1.5,
        px: compact ? 2 : 2.5,
        py: compact ? 1.25 : 1.75,
        borderRadius: '10px',
        bgcolor: theme.palette.custom.infoBg,
        border: `1px solid ${theme.palette.custom.infoBorder}`,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
        <Box
          sx={{
            mt: 0.2,
            p: 0.75,
            borderRadius: '8px',
            bgcolor: isDark ? 'rgba(59, 130, 246, 0.22)' : '#DBEAFE',
            color: isDark ? '#93C5FD' : '#1D4ED8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <FlaskConical size={16} />
        </Box>
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: theme.palette.custom.heading, lineHeight: 1.3 }}>
            {title}
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: isDark ? '#CBD5E1' : '#334155', display: 'block', mt: 0.25, lineHeight: 1.45 }}
          >
            {message}
          </Typography>
        </Box>
      </Box>
      <Chip
        label="DEMO UI"
        size="small"
        sx={{
          bgcolor: isDark ? '#2563EB' : '#14243A',
          color: '#FFFFFF',
          fontSize: '0.68rem',
          letterSpacing: '0.05em',
          height: 24,
          flexShrink: 0,
        }}
      />
    </Box>
  );
}
