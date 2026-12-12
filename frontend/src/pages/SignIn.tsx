import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  CircularProgress,
  Link as MuiLink,
  TextField,
  Typography,
} from '@mui/material';

import { noticeSx } from '../components/motion/styles';
import { signIn } from '../lib/auth';
import { motion } from '../motion';
import { tokens } from '../theme';

type Errors = {
  email?: string;
  password?: string;
  form?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** One calm line under a field. Never red, never a shake. */
function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.75, mt: 0.75, ...noticeSx }}>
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

/**
 * Sign-in screen. Local only for now: there is no server and no password
 * check. The calls live in `lib/auth.ts`, so a real provider is one file away.
 */
export default function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [linkSent, setLinkSent] = useState(false);

  const validate = (): Errors => {
    const next: Errors = {};
    if (!email.trim()) {
      next.email = 'Enter your email address.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Use an address like name@student.edu.';
    }
    if (!password) {
      next.password = 'Enter your password.';
    } else if (password.length < 6) {
      next.password = 'Use at least 6 characters.';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLinkSent(false);
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await signIn({ email, password });
      navigate('/today');
    } catch {
      setErrors({ form: 'We could not sign you in. Try again in a moment.' });
      setSubmitting(false);
    }
  };

  const handleEmailLink = () => {
    const found: Errors = {};
    if (!email.trim()) {
      found.email = 'Enter your email address first.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      found.email = 'Use an address like name@student.edu.';
    }
    setErrors(found);
    setLinkSent(Object.keys(found).length === 0);
  };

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
          Welcome back
        </Typography>
        <Typography variant="h1" component="h1" sx={{ mt: 0.5 }}>
          Sign in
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
            backgroundImage: tokens.texture.dots,
            backgroundSize: tokens.texture.size,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            // The card settles in once when the page opens.
            animation: `mp-enter-y ${motion.duration.slow}ms ${motion.easing.enter} 60ms both`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        >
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
            <FieldError message={errors.email} />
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
              autoComplete="current-password"
              error={Boolean(errors.password)}
              slotProps={{
                htmlInput: { 'aria-invalid': Boolean(errors.password) },
                inputLabel: { shrink: true },
              }}
            />
            <FieldError message={errors.password} />
          </Box>

          {errors.form ? (
            <Typography
            variant="caption"
            component="p"
            color="text.secondary"
            role="alert"
            sx={noticeSx}
          >
            {errors.form}
          </Typography>
          ) : null}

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
            {submitting ? 'Signing in…' : 'Sign in'}
          </Button>

          <Button
            type="button"
            variant="text"
            fullWidth
            onClick={handleEmailLink}
            sx={{ color: 'text.secondary' }}
          >
            Continue with email link
          </Button>

          {linkSent ? (
            <Typography
              variant="caption"
              component="p"
              color="text.secondary"
              role="status"
              sx={noticeSx}
            >
              A sign-in link would go to {email.trim()}. Email links are not
              connected yet, so use your password to continue.
            </Typography>
          ) : null}
        </Box>

        <Typography variant="caption" component="p" color="text.secondary" sx={{ mt: 2 }}>
          Accounts are local for now. Nothing is sent to a server, and no
          password is stored.
        </Typography>

        <MuiLink
          component={Link}
          to="/"
          underline="none"
          sx={{
            display: 'inline-block',
            mt: 2,
            color: 'text.secondary',
            fontSize: 14,
            fontWeight: 500,
            py: 0.5,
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
