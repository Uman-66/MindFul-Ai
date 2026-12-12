import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography } from '@mui/material';

import PageTitle from '../components/ui/PageTitle';
import SurfaceCard from '../components/ui/SurfaceCard';
import SafetyNote from '../components/checkin/SafetyNote';
import StepProgress from '../components/checkin/StepProgress';
import { readDraft, writeDraft } from '../components/checkin/draft';
import { hasSafetyConcern } from '../lib/safety';
import { noticeSx, pageStackSx } from '../components/motion/styles';

const MAX_CHARS = 2000;
const SAVE_DELAY_MS = 600;

type Status = 'loading' | 'ready' | 'error';
type SaveState = 'idle' | 'pending' | 'saved' | 'failed';

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** Step one: a few lines about the day, saved as a draft on this device. */
export default function Journal() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<Status>('loading');
  const [text, setText] = useState('');
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [safetyHidden, setSafetyHidden] = useState(false);

  useEffect(() => {
    try {
      const draft = readDraft();
      setText(draft.journalText ?? '');
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    if (status !== 'ready') return;

    setSaveState('pending');
    const timer = window.setTimeout(() => {
      const ok = writeDraft({ journalText: text });
      setSaveState(ok ? 'saved' : 'failed');
    }, SAVE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [text, status]);

  const goNext = () => navigate('/checkin/voice');
  const words = countWords(text);
  const showSafety = hasSafetyConcern(text) && !safetyHidden;

  if (status === 'loading') {
    return (
      <Box role="status" aria-live="polite">
        <PageTitle title="How was your day?" />
        <Typography variant="body1" color="text.secondary">
          Loading your draft…
        </Typography>
      </Box>
    );
  }

  if (status === 'error') {
    return (
      <Box role="alert">
        <PageTitle title="How was your day?" />
        <Typography variant="h2" component="p" sx={{ mb: 1 }}>
          We could not open your draft
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          This device blocked local storage. You can still write, but your
          words will not be kept.
        </Typography>
        <Button variant="contained" onClick={() => setStatus('ready')}>
          Write anyway
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ ...pageStackSx }}>
      <PageTitle
        title="How was your day?"
        subtitle="Write a few lines about today. About 50 words is enough."
      />

      <StepProgress step={1} />

      <SurfaceCard>
        <TextField
          label="Your day"
          placeholder="Today I…"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setSafetyHidden(false);
          }}
          multiline
          minRows={6}
          maxRows={10}
          fullWidth
          slotProps={{
            input: {
              inputProps: {
                maxLength: MAX_CHARS,
                'aria-describedby': 'journal-counter',
              },
            },
          }}
        />

        <Box
          id="journal-counter"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
            mt: 1,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            {words} {words === 1 ? 'word' : 'words'}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {text.length} / {MAX_CHARS}
          </Typography>
        </Box>

        <Typography
          key={saveState}
          variant="caption"
          component="p"
          color="text.secondary"
          role="status"
          aria-live="polite"
          sx={{ mt: 2, ...noticeSx }}
        >
          {saveState === 'failed'
            ? 'This browser blocked the draft. Your words will not be kept.'
            : saveState === 'pending'
              ? 'Saving as a draft…'
              : 'Saved as a draft on this device.'}
        </Typography>
      </SurfaceCard>

      {showSafety ? <SafetyNote onDismiss={() => setSafetyHidden(true)} /> : null}

      <Box sx={{ display: 'flex', flexDirection: 'column-reverse', gap: 1 }}>
        <Button
          variant="text"
          size="large"
          onClick={goNext}
          sx={{ color: 'text.secondary' }}
        >
          Skip
        </Button>
        <Button variant="contained" size="large" fullWidth onClick={goNext}>
          Continue
        </Button>
      </Box>
    </Box>
  );
}
