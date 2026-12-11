import { useState } from 'react';
import type { ReactNode } from 'react';
import type { MouseEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Box,
  Container,
  IconButton,
  Link as MuiLink,
  Menu,
  MenuItem,
  Paper,
  Toolbar,
  Typography,
} from '@mui/material';
import TodayOutlinedIcon from '@mui/icons-material/TodayOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';

import PageTransition from './motion/PageTransition';
import { focusRingSx } from './motion/styles';
import { useThemeMode } from './theme/ThemeModeProvider';
import { tokens } from '../theme';

/** The four top-level destinations. */
const NAV_ITEMS = [
  { label: 'Today', to: '/today', Icon: TodayOutlinedIcon },
  { label: 'Dashboard', to: '/dashboard', Icon: InsightsOutlinedIcon },
  { label: 'Support', to: '/support', Icon: FavoriteBorderIcon },
  { label: 'Settings', to: '/settings', Icon: SettingsOutlinedIcon },
] as const;

export type AppShellProps = {
  children: ReactNode;
};

/**
 * Signed-in frame: top bar with wordmark and links, bottom nav on mobile,
 * and a centred 1100px content container (16px / 32px page padding).
 */
export default function AppShell({ children }: AppShellProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { mode, toggle } = useThemeMode();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const menuOpen = Boolean(anchorEl);
  const dark = mode === 'dark';

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="sticky"
        elevation={0}
        color="transparent"
        sx={{
          bgcolor: tokens.colors.glass,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${tokens.colors.border}`,
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            maxWidth: 1100,
            px: { xs: 2, md: 4 },
          }}
        >
          <Toolbar disableGutters sx={{ minHeight: 64, gap: { xs: 1, md: 3 } }}>
            <Box
              component={Link}
              to="/today"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                textDecoration: 'none',
                color: 'text.primary',
                ...focusRingSx,
              }}
            >
              <Box
                aria-hidden
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: 'secondary.main',
                }}
              />
              <Typography sx={{ fontSize: 16, fontWeight: 600 }}>
                MindPulse AI
              </Typography>
            </Box>

            <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
              {NAV_ITEMS.map(({ label, to }) => (
                <MuiLink
                  key={to}
                  component={NavLink}
                  to={to}
                  underline="none"
                  sx={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'text.secondary',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: tokens.radii.pill,
                    transition: `color ${tokens.motion.fast} ease-out, background-color ${tokens.motion.fast} ease-out`,
                    '&:hover': { color: 'text.primary', bgcolor: tokens.colors.primaryLight },
                    '&.active': {
                      color: 'primarySoftText',
                      bgcolor: tokens.colors.primaryLight,
                      boxShadow: 'inset 0 1px 0 ' + tokens.colors.cardHighlight,
                    },
                    ...focusRingSx,
                  }}
                >
                  {label}
                </MuiLink>
              ))}
            </Box>

            <Box sx={{ flexGrow: 1 }} />

            <IconButton
              onClick={toggle}
              size="small"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              sx={{ color: 'text.secondary' }}
            >
              {dark ? (
                <LightModeOutlinedIcon fontSize="small" />
              ) : (
                <DarkModeOutlinedIcon fontSize="small" />
              )}
            </IconButton>

            <Avatar
              component="button"
              aria-label="Account menu"
              onClick={(event: MouseEvent<HTMLButtonElement>) =>
                setAnchorEl(event.currentTarget)
              }
              sx={{
                width: 32,
                height: 32,
                fontSize: 14,
                fontWeight: 600,
                bgcolor: tokens.colors.primaryLight,
                color: tokens.colors.primarySoftText,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              MA
            </Avatar>
            <Menu
              anchorEl={anchorEl}
              open={menuOpen}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  navigate('/settings');
                }}
              >
                Settings
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  navigate('/');
                }}
              >
                <LogoutOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
                Sign out
              </MenuItem>
            </Menu>
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" sx={{ pb: { xs: 10, md: 6 } }}>
        <Container
          maxWidth={false}
          sx={{ maxWidth: 1100, px: { xs: 2, md: 4 }, py: { xs: 3, md: 4 } }}
        >
          <PageTransition pathname={location.pathname}>{children}</PageTransition>
        </Container>
      </Box>

      {/* Bottom nav, mobile only */}
      <Paper
        square
        elevation={0}
        component="nav"
        aria-label="Main"
        sx={{
          display: { xs: 'block', md: 'none' },
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: (theme) => theme.zIndex.appBar,
          bgcolor: tokens.colors.glass,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderTop: `1px solid ${tokens.colors.border}`,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-around', py: 1 }}>
          {NAV_ITEMS.map(({ label, to, Icon }) => {
            const active =
              location.pathname === to || location.pathname.startsWith(`${to}/`);
            return (
              <Box
                key={to}
                component={NavLink}
                to={to}
                aria-label={label}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 0.25,
                  px: 2,
                  py: 0.5,
                  textDecoration: 'none',
                  color: active ? 'primarySoftText' : 'text.secondary',
                  fontSize: 12,
                  borderRadius: tokens.radii.pill,
                  bgcolor: active ? tokens.colors.primaryLight : 'transparent',
                  transition: `color ${tokens.motion.fast} ease-out, background-color ${tokens.motion.fast} ease-out`,
                  ...focusRingSx,
                }}
              >
                <Icon fontSize="small" />
                {label}
              </Box>
            );
          })}
        </Box>
      </Paper>
    </Box>
  );
}
