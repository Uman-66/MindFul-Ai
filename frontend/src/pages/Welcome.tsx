import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
} from '@mui/material';
import EditNoteOutlinedIcon from '@mui/icons-material/EditNoteOutlined';
import GraphicEqOutlinedIcon from '@mui/icons-material/GraphicEqOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';

import SurfaceCard from '../components/ui/SurfaceCard';
import WelcomePoint from '../components/welcome/WelcomePoint';
import { riseSx } from '../components/motion/styles';
import { WelcomeError, WelcomeLoading } from '../components/welcome/WelcomeStates';
import { useUser } from '../lib/auth';
import { tokens } from '../theme';

const TERMS_KEY = 'mp.terms';
const VOICE_KEY = 'mp.voiceConsent';

type Status = 'loading' | 'ready' | 'error';

const POINTS = [
  {
    title: 'Journal',
    collects: 'Collects a few short lines about your day.',
    Icon: EditNoteOutlinedIcon,
  },
  {
    title: 'Voice',
    collects: 'Collects an optional voice note, only if you agree.',
    Icon: GraphicEqOutlinedIcon,
  },
  {
    title: 'Context',
    collects: 'Collects your sleep, study time and workload.',
    Icon: TuneOutlinedIcon,
  },
] as const;

/** Welcome and consent screen. Shown before any data is collected. */
export default function Welcome() {
  const navigate = useNavigate();
  const user = useUser();
  const [status, setStatus] = useState<Status>('loading');
  const [terms, setTerms] = useState(false);
  const [voice, setVoice] = useState(false);

  const loadConsent = useCallback(() => {
    setStatus('loading');
    try {
      // Pre-tick the boxes when consent was saved on an earlier visit.
      setTerms(window.localStorage.getItem(TERMS_KEY) === 'true');
      setVoice(window.localStorage.getItem(VOICE_KEY) === 'true');
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadConsent();
  }, [loadConsent]);

  // A signed-in person does not need the welcome page again.
  useEffect(() => {
    if (user) navigate('/today', { replace: true });
  }, [user, navigate]);

  const handleStart = () => {
    try {
      window.localStorage.setItem(TERMS_KEY, terms ? 'true' : 'false');
      window.localStorage.setItem(VOICE_KEY, voice ? 'true' : 'false');
      navigate('/today');
    } catch {
      setStatus('error');
    }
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
      <Box sx={{ width: '100%', maxWidth: 560 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
          <Box
            aria-hidden
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              bgcolor: 'secondary.main',
            }}
          />
          <Typography sx={{ fontSize: 16, fontWeight: 600 }}>MindPulse AI</Typography>
        </Box>

        {status === 'loading' ? <WelcomeLoading /> : null}
        {status === 'error' ? <WelcomeError onRetry={loadConsent} /> : null}

        {status === 'ready' ? (
          <>
            <Typography variant="h1" component="h1">
              Notice your signals, one day at a time
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5 }}>
              A short daily check-in that shows your trend over time.
            </Typography>

            <Box
              sx={{
                mt: 2.5,
                p: 2,
                borderRadius: `${tokens.radii.card}px`,
                bgcolor: 'primary.light',
                border: `1px solid ${tokens.colors.border}`,
              }}
            >
              <Typography variant="subtitle2" component="p">
                Not a diagnosis
              </Typography>
              <Typography variant="caption" component="p" color="text.secondary">
                MindPulse AI shows signals and trends. It does not diagnose or
                treat any condition. For care, talk to a health professional.
              </Typography>
            </Box>

            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mt: 3 }}>
              {POINTS.map(({ title, collects, Icon }, index) => (
                <Box component="li" key={title} sx={{ mb: 1.5, ...riseSx(index) }}>
                  <WelcomePoint
                    icon={<Icon fontSize="small" />}
                    title={title}
                    collects={collects}
                  />
                </Box>
              ))}
            </Box>

            <Box sx={{ mt: 3 }}>
              <SurfaceCard title="Your consent">
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={terms}
                        onChange={(event) => setTerms(event.target.checked)}
                      />
                    }
                    label={<Typography variant="body1">I agree to the terms and privacy notice.</Typography>}
                    sx={{ alignItems: 'flex-start', m: 0 }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={voice}
                        onChange={(event) => setVoice(event.target.checked)}
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="body1">I agree to voice analysis.</Typography>
                        <Typography variant="caption" color="text.secondary" component="p">
                          This is optional. You can still use the app without it.
                        </Typography>
                      </Box>
                    }
                    sx={{ alignItems: 'flex-start', m: 0 }}
                  />
                </Box>
              </SurfaceCard>
            </Box>

            <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Button
                variant="contained"
                size="large"
                fullWidth
                disabled={!terms}
                onClick={handleStart}
              >
                Get started
              </Button>
              <Button
                component={Link}
                to="/signin"
                variant="text"
                fullWidth
                sx={{ color: 'text.secondary' }}
              >
                Sign in
              </Button>
            </Box>
          </>
        ) : null}
      </Box>
    </Box>
  );
}
