import React from 'react';
import { Box, Chip, Typography } from '@mui/material';
import { FlaskConical } from 'lucide-react';

export default function DemoNoticeBanner({
  title = 'Frontend Demonstration Mode',
  message = 'Predictions shown are simulated using frontend placeholder logic. Python FastAPI backend, Scikit-learn ML model, and MongoDB integration are scheduled for the next phase.',
  compact = false,
}) {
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
        bgcolor: '#EFF6FF',
        border: '1px solid #BFDBFE',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
        <Box
          sx={{
            mt: 0.2,
            p: 0.75,
            borderRadius: '8px',
            bgcolor: '#DBEAFE',
            color: '#1D4ED8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <FlaskConical size={16} />
        </Box>
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#14243A', lineHeight: 1.3 }}>
            {title}
          </Typography>
          <Typography variant="caption" sx={{ color: '#334155', display: 'block', mt: 0.25, lineHeight: 1.45 }}>
            {message}
          </Typography>
        </Box>
      </Box>
      <Chip
        label="DEMO UI"
        size="small"
        sx={{
          bgcolor: '#14243A',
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
