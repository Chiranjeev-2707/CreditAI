import React, { useState } from 'react';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  useTheme,
} from '@mui/material';
import {
  LayoutDashboard,
  ClipboardCheck,
  BarChart3,
  History,
  UserCog,
  Menu as MenuIcon,
  LogOut,
  PlusCircle,
  Home,
  ChevronRight,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';
import ThemeToggleButton from '../common/ThemeToggleButton';
import { useApp } from '../../context/AppContext';

const DRAWER_WIDTH = 256;

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Check Eligibility', path: '/assessment', icon: ClipboardCheck },
  { label: 'Eligibility Result', path: '/result', icon: BarChart3 },
  { label: 'Assessment History', path: '/history', icon: History },
  { label: 'Profile & Settings', path: '/profile', icon: UserCog },
];

export default function AppShell({ title, subtitle, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { user, logoutDemo } = useApp();

  const initials = user.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleNav = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    setAnchorEl(null);
    logoutDemo();
    navigate('/login');
  };

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: theme.palette.custom.sidebarBg,
        color: '#E2E8F0',
        borderRight: isDark ? `1px solid ${theme.palette.custom.border}` : 'none',
      }}
    >
      <Box
        onClick={() => handleNav('/')}
        sx={{
          px: 2.5,
          py: 2.25,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <BrandLogo variant="dark" />
      </Box>

      <Box sx={{ px: 2, pt: 2.5, pb: 1 }}>
        <Typography
          variant="caption"
          sx={{
            px: 1.5,
            color: '#64748B',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontSize: '0.68rem',
          }}
        >
          Workspace
        </Typography>
      </Box>

      <List sx={{ px: 1.5, flexGrow: 1 }}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.path}
              onClick={() => handleNav(item.path)}
              sx={{
                borderRadius: '8px',
                mb: 0.5,
                py: 1.15,
                px: 1.5,
                bgcolor: active ? 'rgba(37, 99, 235, 0.22)' : 'transparent',
                borderLeft: active ? '3px solid #14B8A6' : '3px solid transparent',
                color: active ? '#FFFFFF' : '#CBD5E1',
                '&:hover': {
                  bgcolor: active ? 'rgba(37, 99, 235, 0.28)' : 'rgba(255, 255, 255, 0.06)',
                  color: '#FFFFFF',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 36,
                  color: active ? '#14B8A6' : '#94A3B8',
                }}
              >
                <Icon size={18} />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    fontSize: '0.88rem',
                    fontWeight: active ? 600 : 500,
                  },
                }}
              />
              {active && <ChevronRight size={15} color="#14B8A6" />}
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ px: 2, pb: 2 }}>
        <Box
          sx={{
            p: 1.75,
            borderRadius: '8px',
            bgcolor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            mb: 1.5,
          }}
        >
          <Typography variant="caption" sx={{ color: '#14B8A6', fontWeight: 700, display: 'block' }}>
            Frontend Demo Phase
          </Typography>
          <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mt: 0.4, lineHeight: 1.45 }}>
            ML inference & MongoDB persistence will connect via FastAPI in Phase 2.
          </Typography>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', mb: 1.5 }} />

        <ListItemButton
          onClick={() => handleNav('/')}
          sx={{ borderRadius: '8px', py: 0.9, px: 1.5, color: '#94A3B8', '&:hover': { color: '#FFFFFF' } }}
        >
          <ListItemIcon sx={{ minWidth: 34, color: 'inherit' }}>
            <Home size={17} />
          </ListItemIcon>
          <ListItemText primary="Public Homepage" slotProps={{ primary: { fontSize: '0.84rem' } }} />
        </ListItemButton>

        <ListItemButton
          onClick={handleLogout}
          sx={{ borderRadius: '8px', py: 0.9, px: 1.5, color: '#FCA5A5', '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.12)' } }}
        >
          <ListItemIcon sx={{ minWidth: 34, color: 'inherit' }}>
            <LogOut size={17} />
          </ListItemIcon>
          <ListItemText primary="Sign Out" slotProps={{ primary: { fontSize: '0.84rem' } }} />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box component="nav" sx={{ width: { lg: DRAWER_WIDTH }, flexShrink: { lg: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', lg: 'none' },
            '& .MuiDrawer-paper': { width: DRAWER_WIDTH, border: 'none' },
          }}
        >
          {drawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: 'none', lg: 'block' },
            '& .MuiDrawer-paper': { width: DRAWER_WIDTH, border: 'none' },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <AppBar
          position="sticky"
          elevation={0}
          className="no-print"
          sx={{
            bgcolor: 'background.paper',
            color: 'text.primary',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Toolbar sx={{ minHeight: 68, px: { xs: 2, sm: 3.5 }, justifyContent: 'space-between', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
              <IconButton
                aria-label="Open sidebar"
                onClick={() => setMobileOpen(true)}
                sx={{ display: { lg: 'none' }, color: theme.palette.custom.heading }}
              >
                <MenuIcon size={22} />
              </IconButton>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="h6"
                  noWrap
                  sx={{
                    fontSize: { xs: '1rem', sm: '1.125rem' },
                    fontWeight: 700,
                    color: theme.palette.custom.heading,
                  }}
                >
                  {title}
                </Typography>
                {subtitle && (
                  <Typography variant="caption" noWrap sx={{ color: 'text.secondary', display: { xs: 'none', sm: 'block' } }}>
                    {subtitle}
                  </Typography>
                )}
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <ThemeToggleButton />
              <Chip
                label="Demo Environment"
                size="small"
                sx={{
                  display: { xs: 'none', md: 'inline-flex' },
                  bgcolor: theme.palette.custom.surfaceSubtle,
                  color: 'text.secondary',
                  border: `1px solid ${theme.palette.custom.borderStrong}`,
                  fontSize: '0.72rem',
                }}
              />
              <Button
                variant="contained"
                color="secondary"
                size="small"
                startIcon={<PlusCircle size={16} />}
                onClick={() => navigate('/assessment')}
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                New Assessment
              </Button>
              <IconButton
                onClick={(e) => setAnchorEl(e.currentTarget)}
                size="small"
                aria-label="User profile menu"
              >
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: isDark ? '#2563EB' : '#14243A',
                    color: '#FFFFFF',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                  }}
                >
                  {initials}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              >
                <Box sx={{ px: 2, py: 1 }}>
                  <Typography variant="subtitle2" fontWeight={700}>
                    {user.fullName}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {user.email}
                  </Typography>
                </Box>
                <Divider />
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null);
                    navigate('/profile');
                  }}
                >
                  Profile & Settings
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null);
                    navigate('/history');
                  }}
                >
                  Assessment History
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                  Sign Out
                </MenuItem>
              </Menu>
            </Box>
          </Toolbar>
        </AppBar>

        <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, sm: 3.5 }, maxWidth: 1440, width: '100%', mx: 'auto' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
