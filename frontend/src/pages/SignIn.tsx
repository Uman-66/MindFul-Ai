import { useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  CircularProgress,
  Link as MuiLink,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';

import { noticeSx } from '../components/motion/styles';
import { signIn, signUp } from '../lib/auth';
import { motion } from '../motion';
import { tokens } from '../theme';

type AuthMode = 'signin' | 'signup';

type Errors = {
  email?: string;
  password?: string;
  form?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

/** One calm line for field or form feedback. Never red, never a shake. */
function CalmError({ message, role }: { message?: string; role?: 'alert' }) {
  if (!message) return null;
  return (
    <Box
      role={role}
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 0.75,
        mt: role ? 0 : 0.75,
        ...noticeSx,
      }}
    >
      <Box
        aria-hidden
        sx={{
          width: 6,
          height: 6,
          mt: '6px',
          borderRadius: '50%',
          bgcolor: tokens.colors.warning,
          flexShrink: 0,
        }}
      />
      <Typography variant="caption" component="p" color="text.secondary">
        {message}
      </Typography>
    </Box>
  );
}

/** Sign-in and account-creation screen backed by `lib/auth.ts`. */
export default function SignIn() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const isSignUp = mode === 'signup';

  const validate = (): Errors => {
    const next: Errors = {};
    if (!email.trim()) {
      next.email = 'Enter your email address.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Use an address like name@student.edu.';
    }
    if (!password) {
      next.password = 'Enter your password.';
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      next.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
    }
    return next;
  };

  const handleModeChange = (
    _event: MouseEvent<HTMLElement>,
    next: AuthMode | null,
  ) => {
    if (!next || next === mode) return;
    setMode(next);
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      if (isSignUp) {
        await signUp({ email, password });
      } else {
        await signIn({ email, password });
      }
      navigate('/today');
    } catch (error) {
      const fallback = isSignUp
        ? 'We could not create your account right now. Try again in a moment.'
        : 'We could not sign you in right now. Try again in a moment.';
      setErrors({
        form: error instanceof Error && error.message ? error.message : fallback,
      });
      setSubmitting(false);
    }
  };

  const submitLabel = isSignUp
    ? submitting
      ? 'Creating account…'
      : 'Create an account'
    : submitting
      ? 'Signing in…'
      : 'Sign in';

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        justifyContent: 'center',
        px: 2,
        py: { xs: 4, md: 8 },
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 440 }}>
        <Box
          component={Link}
          to="/"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            minHeight: 44,
            mb: 4,
            textDecoration: 'none',
            color: 'text.primary',
            '&:focus-visible': {
              outline: `2px solid ${tokens.colors.focusRing}`,
              outlineOffset: 2,
              borderRadius: 4,
            },
          }}
        >
          <Box
            aria-hidden
            sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'secondary.main' }}
          />
          <Typography sx={{ fontSize: 16, fontWeight: 600 }}>MindPulse AI</Typography>
        </Box>

        <Typography
          variant="caption"
          component="p"
          sx={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'text.secondary',
          }}
        >
          {isSignUp ? 'New account' : 'Welcome back'}
        </Typography>
        <Typography variant="h1" component="h1" sx={{ mt: 0.5 }}>
          {isSignUp ? 'Create an account' : 'Sign in'}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
          Your check-ins stay in this browser.
        </Typography>

        <Box
          component="form"
          noValidate
          onSubmit={handleSubmit}
          sx={{
            mt: 3,
            p: 3,
            borderRadius: `${tokens.radii.card}px`,
            bgcolor: 'background.paper',
            border: `1px solid ${tokens.colors.border}`,
            boxShadow: tokens.shadows.card,
            backgroundImage: tokens.texture.grain,
            backgroundSize: tokens.texture.size,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            // The card settles in once when the page opens.
            animation: `mp-enter-y ${motion.duration.slow}ms ${motion.easing.enter} 60ms both`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        >
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            value={mode}
            aria-label="Account mode"
            disabled={submitting}
            onChange={handleModeChange}
            sx={{
              bgcolor: 'transparent',
              '& .MuiToggleButton-root': {
                borderColor: tokens.colors.border,
                bgcolor: 'transparent',
                color: tokens.colors.textSecondary,
                fontSize: 14,
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': { bgcolor: tokens.colors.surfaceElevated },
              },
              // The switch stays quiet: a raised tint and amber text, not a
              // second solid button.
              '& .MuiToggleButton-root.Mui-selected': {
                bgcolor: tokens.colors.surfaceElevated,
                color: tokens.colors.primary,
                borderColor: tokens.colors.primary,
                fontWeight: 600,
                '&:hover': { bgcolor: tokens.colors.surfaceElevated },
              },
            }}
          >
            <ToggleButton value="signin">Sign in</ToggleButton>
            <ToggleButton value="signup">Create an account</ToggleButton>
          </ToggleButtonGroup>

          <Box>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((prev) => ({ ...prev, email: undefined, form: undefined }));
              }}
              fullWidth
              autoComplete="email"
              autoFocus
              error={Boolean(errors.email)}
              slotProps={{
                htmlInput: { 'aria-invalid': Boolean(errors.email) },
                inputLabel: { shrink: true },
              }}
            />
            <CalmError message={errors.email} />
          </Box>

          <Box>
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((prev) => ({ ...prev, password: undefined, form: undefined }));
              }}
              fullWidth
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              error={Boolean(errors.password)}
              slotProps={{
                htmlInput: { 'aria-invalid': Boolean(errors.password) },
                inputLabel: { shrink: true },
              }}
            />
            <CalmError message={errors.password} />
          </Box>

          <CalmError message={errors.form} role="alert" />

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={submitting}
            startIcon={
              submitting ? (
                <CircularProgress size={16} color="inherit" thickness={5} />
              ) : undefined
            }
          >
            {submitLabel}
          </Button>
        </Box>

        <MuiLink
          component={Link}
          to="/"
          underline="none"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 44,
            mt: 2,
            color: 'text.secondary',
            fontSize: 14,
            fontWeight: 500,
            '&:hover': { color: 'text.primary' },
            '&:focus-visible': {
              outline: `2px solid ${tokens.colors.focusRing}`,
              outlineOffset: 2,
              borderRadius: 4,
            },
          }}
        >
          Back to the welcome page
        </MuiLink>
      </Box>
    </Box>
  );
}
