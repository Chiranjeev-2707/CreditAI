import React from 'react';
import { Chip, useTheme } from '@mui/material';
import { CheckCircle2, AlertTriangle, XCircle, Clock } from 'lucide-react';

export default function StatusBadge({ status, size = 'small' }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const statusStyles = {
    'Likely Approved': {
      bg: isDark ? 'rgba(16, 185, 129, 0.16)' : '#ECFDF5',
      color: isDark ? '#6EE7B7' : '#047857',
      border: isDark ? 'rgba(52, 211, 153, 0.35)' : '#A7F3D0',
      Icon: CheckCircle2,
    },
    'Needs Improvement': {
      bg: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FFFBEB',
      color: isDark ? '#FCD34D' : '#B45309',
      border: isDark ? 'rgba(251, 191, 36, 0.35)' : '#FDE68A',
      Icon: AlertTriangle,
    },
    'Likely Rejected': {
      bg: isDark ? 'rgba(239, 68, 68, 0.16)' : '#FEF2F2',
      color: isDark ? '#FCA5A5' : '#B91C1C',
      border: isDark ? 'rgba(248, 113, 113, 0.35)' : '#FECACA',
      Icon: XCircle,
    },
    Pending: {
      bg: isDark ? 'rgba(148, 163, 184, 0.15)' : '#F1F5F9',
      color: isDark ? '#CBD5E1' : '#475569',
      border: isDark ? 'rgba(148, 163, 184, 0.3)' : '#CBD5E1',
      Icon: Clock,
    },
  };

  const cfg = statusStyles[status] || statusStyles.Pending;
  const Icon = cfg.Icon;

  return (
    <Chip
      size={size}
      icon={<Icon size={14} style={{ color: cfg.color, marginLeft: 8 }} />}
      label={status}
      sx={{
        bgcolor: cfg.bg,
        color: cfg.color,
        border: `1px solid ${cfg.border}`,
        fontWeight: 600,
        fontSize: size === 'small' ? '0.75rem' : '0.82rem',
        '& .MuiChip-label': {
          px: 1.25,
        },
      }}
    />
  );
}
