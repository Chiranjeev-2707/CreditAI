import React from 'react';
import { Chip } from '@mui/material';
import { CheckCircle2, AlertTriangle, XCircle, Clock } from 'lucide-react';

const STATUS_MAP = {
  'Likely Approved': {
    bg: '#ECFDF5',
    color: '#047857',
    border: '#A7F3D0',
    Icon: CheckCircle2,
  },
  'Needs Improvement': {
    bg: '#FFFBEB',
    color: '#B45309',
    border: '#FDE68A',
    Icon: AlertTriangle,
  },
  'Likely Rejected': {
    bg: '#FEF2F2',
    color: '#B91C1C',
    border: '#FECACA',
    Icon: XCircle,
  },
  Pending: {
    bg: '#F1F5F9',
    color: '#475569',
    border: '#CBD5E1',
    Icon: Clock,
  },
};

export default function StatusBadge({ status, size = 'small' }) {
  const cfg = STATUS_MAP[status] || STATUS_MAP.Pending;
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
