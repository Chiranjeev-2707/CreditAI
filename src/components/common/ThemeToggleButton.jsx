import React from 'react';
import { IconButton, Tooltip } from '@mui/material';
import { Moon, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ThemeToggleButton({ sx = {} }) {
  const { themeMode, toggleThemeMode } = useApp();
  const isDark = themeMode === 'dark';

  return (
    <Tooltip title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'} arrow>
      <IconButton
        onClick={toggleThemeMode}
        aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        size="small"
        sx={{
          width: 36,
          height: 36,
          borderRadius: '8px',
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: (theme) => theme.palette.custom.surfaceSubtle,
          color: isDark ? '#FBBF24' : '#14243A',
          transition: 'all 0.15s ease',
          '&:hover': {
            bgcolor: (theme) => theme.palette.custom.surfaceElevated,
            borderColor: (theme) => theme.palette.custom.borderStrong,
          },
          ...sx,
        }}
      >
        {isDark ? <Sun size={17} /> : <Moon size={17} />}
      </IconButton>
    </Tooltip>
  );
}
