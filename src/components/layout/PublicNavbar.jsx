import React, { useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  useTheme,
} from '@mui/material';
import { Menu as MenuIcon, X, ArrowRight } from 'lucide-react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';
import ThemeToggleButton from '../common/ThemeToggleButton';

const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Security', href: '#security' },
  { label: 'FAQ', href: '#faq' },
];

export default function PublicNavbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();

  const handleAnchor = (href) => {
    setDrawerOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: theme.palette.custom.navGlassBg,
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid',
          borderColor: 'divider',
          color: 'text.primary',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 72, justifyContent: 'space-between', gap: 2 }}>
            <Box
              component={RouterLink}
              to="/"
              sx={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}
            >
              <BrandLogo variant="auto" />
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3.5 }}>
              {NAV_LINKS.map((item) => (
                <Box
                  key={item.label}
                  component="a"
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchor(item.href);
                  }}
                  sx={{
                    textDecoration: 'none',
                    color: 'text.secondary',
                    fontSize: '0.92rem',
                    fontWeight: 500,
                    transition: 'color 0.15s ease',
                    '&:hover': { color: theme.palette.custom.heading },
                  }}
                >
                  {item.label}
                </Box>
              ))}
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1.25 }}>
              <ThemeToggleButton />
              <Button
                component={RouterLink}
                to="/login"
                variant="text"
                sx={{ color: theme.palette.custom.heading, fontWeight: 600 }}
              >
                Sign In
              </Button>
              <Button
                component={RouterLink}
                to="/dashboard"
                variant="outlined"
                sx={{
                  borderColor: theme.palette.custom.borderStrong,
                  color: theme.palette.custom.heading,
                }}
              >
                Dashboard
              </Button>
              <Button
                variant="contained"
                color="secondary"
                endIcon={<ArrowRight size={16} />}
                onClick={() => navigate('/assessment')}
              >
                Check Eligibility
              </Button>
            </Box>

            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1 }}>
              <ThemeToggleButton />
              <IconButton
                aria-label="Open navigation menu"
                onClick={() => setDrawerOpen(true)}
                sx={{ color: theme.palette.custom.heading }}
              >
                <MenuIcon size={22} />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box
          sx={{
            width: 280,
            p: 2.5,
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            bgcolor: 'background.paper',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <BrandLogo variant="auto" size="small" />
            <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close navigation menu">
              <X size={20} />
            </IconButton>
          </Box>
          <List sx={{ flexGrow: 1 }}>
            {NAV_LINKS.map((item) => (
              <ListItemButton key={item.label} onClick={() => handleAnchor(item.href)} sx={{ borderRadius: 1.5 }}>
                <ListItemText primary={item.label} slotProps={{ primary: { fontWeight: 500 } }} />
              </ListItemButton>
            ))}
            <ListItemButton
              onClick={() => {
                setDrawerOpen(false);
                navigate('/dashboard');
              }}
              sx={{ borderRadius: 1.5 }}
            >
              <ListItemText primary="Demo Dashboard" slotProps={{ primary: { fontWeight: 500 } }} />
            </ListItemButton>
          </List>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => {
                setDrawerOpen(false);
                navigate('/login');
              }}
            >
              Sign In
            </Button>
            <Button
              variant="contained"
              color="secondary"
              fullWidth
              onClick={() => {
                setDrawerOpen(false);
                navigate('/assessment');
              }}
            >
              Check Eligibility
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
