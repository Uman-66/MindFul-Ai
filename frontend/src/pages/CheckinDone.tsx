import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';

import { clearDraft, takeLastVoiceSeconds } from '../components/checkin/draft';
import { tokens } from '../theme';

/** Final step: a short confirmation. */
export default function CheckinDone() {
  const navigate = useNavigate();
  const [voiceSeconds, setVoiceSeconds] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    let seconds = 0;
    try {
      seconds = takeLastVoiceSeconds();
      clearDraft();
    } catch {
      seconds = 0;
    }

    setVoiceSeconds(seconds);
    setAnalyzing(seconds > 0);

    const timer = window.setTimeout(() => setAnalyzing(false), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        maxWidth: 480,
        mx: 'auto',
        py: { xs: 2, md: 4 },
      }}
    >
      <Box
        aria-hidden
        sx={{
          color: tokens.colors.success,
          lineHeight: 0,
          mb: 2,
          animation: `mp-settle ${tokens.motion.slow} ${tokens.motion.enter} both`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        <CheckCircleOutlinedIcon sx={{ fontSize: 56 }} />
      </Box>

      <Typography variant="h1" component="h1">
        Entry saved.
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
        Your trend is updated.
      </Typography>

      <Box
        sx={{
          minHeight: 32,
          mt: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        {analyzing ? (
          <Box
            role="status"
            aria-live="polite"
            sx={{ display: 'flex', alignItems: 'center', gap: 1, animation: `mp-fade ${tokens.motion.base} ease-out both` }}
          >
            <CircularProgress size={14} sx={{ color: tokens.colors.accent }} />
            <Typography variant="caption" color="text.secondary">
              Analyzing voice… {voiceSeconds} s
            </Typography>
          </Box>
        ) : null}
      </Box>

      <Box sx={{ width: '100%', mt: 2, display: 'flex', flexDirection: 'column-reverse', gap: 1 }}>
        <Button
          variant="text"
          size="large"
          onClick={() => navigate('/today')}
          sx={{ color: 'text.secondary' }}
        >
          Done
        </Button>
        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={() => navigate('/dashboard')}
        >
          View dashboard
        </Button>
      </Box>
    </Box>
  );
}
