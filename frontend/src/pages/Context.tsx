import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Slider,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';

import PageTitle from '../components/ui/PageTitle';
import SurfaceCard from '../components/ui/SurfaceCard';
import StepProgress from '../components/checkin/StepProgress';
import { pageStackSx } from '../components/motion/styles';
import {
  clearDraft,
  readDraft,
  setLastVoiceSeconds,
  writeDraft,
} from '../components/checkin/draft';
import { addCheckin } from '../components/checkin/store';
import type { Checkin, Signal } from '../types';
import { tokens } from '../theme';

type Workload = Checkin['workload'];
type Status = 'loading' | 'ready' | 'error';

const WORKLOADS: { value: Workload; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

const STRESS_TRACK = `linear-gradient(90deg, ${tokens.colors.success} 0%, ${tokens.colors.warning} 100%)`;

/** Shared slider focus ring so every slider is easy to see when tabbed to. */
const sliderSx = {
  '& .MuiSlider-thumb:focus-visible': {
    outline: `2px solid ${tokens.colors.focusRing}`,
    outlineOffset: 2,
  },
} as const;

function pad(value: number) {
  return String(value).padStart(2, '0');
}

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function stressColor(rating: number) {
  return rating <= 4 ? tokens.colors.success : tokens.colors.warning;
}

function buildSignals(
  sleepHours: number,
  studyHours: number,
  workload: Workload,
  activityMinutes: number,
  stressRating: number,
): Signal[] {
  return [
    { key: 'sleep', label: 'Sleep', weight: 0.3, note: `${sleepHours} hours` },
    { key: 'study', label: 'Study', weight: 0.2, note: `${studyHours} hours` },
    { key: 'workload', label: 'Workload', weight: 0.25, note: workload },
    {
      key: 'activity',
      label: 'Activity',
      weight: 0.1,
      note: `${activityMinutes} minutes`,
    },
    {
      key: 'mood',
      label: 'Mood',
      weight: 0.15,
      note: `stress ${stressRating} of 10`,
    },
  ];
}

function buildIndicator(
  sleepHours: number,
  studyHours: number,
  workload: Workload,
  activityMinutes: number,
  stressRating: number,
): number {
  const stressPart = ((stressRating - 1) / 9) * 55;
  const sleepPart = Math.max(0, (7.5 - sleepHours) / 3) * 15;
  const loadPart = workload === 'high' ? 15 : workload === 'medium' ? 8 : 0;
  const activityPart = Math.max(0, (60 - activityMinutes) / 60) * 10;
  const studyPart = Math.max(0, (studyHours - 6) / 6) * 5;
  return Math.round(
    Math.min(100, Math.max(0, stressPart + sleepPart + loadPart + activityPart + studyPart)),
  );
}

function buildAdvice(
  sleepHours: number,
  activityMinutes: number,
  stressRating: number,
): string[] {
  const advice: string[] = [];
  if (sleepHours < 7) advice.push('Try to get to bed a little earlier tonight.');
  if (activityMinutes < 30) advice.push('A short walk today may help you reset.');
  if (stressRating >= 7) advice.push('Take a five minute break and breathe slowly.');
  if (advice.length === 0) advice.push('Keep the same rhythm tomorrow.');
  return advice;
}

/** Step three: sleep, study, workload, activity and stress. */
export default function Context() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<Status>('loading');
  const [sleepHours, setSleepHours] = useState(7);
  const [studyHours, setStudyHours] = useState(3);
  const [workload, setWorkload] = useState<Workload>('medium');
  const [activityMinutes, setActivityMinutes] = useState(30);
  const [stressRating, setStressRating] = useState(5);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    try {
      const draft = readDraft();
      if (typeof draft.sleepHours === 'number') setSleepHours(draft.sleepHours);
      if (typeof draft.studyHours === 'number') setStudyHours(draft.studyHours);
      if (draft.workload) setWorkload(draft.workload);
      if (typeof draft.activityMinutes === 'number') {
        setActivityMinutes(draft.activityMinutes);
      }
      if (typeof draft.stressRating === 'number') {
        setStressRating(draft.stressRating);
      }
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  const handleSave = () => {
    setSaveError(false);
    try {
      const draft = readDraft();
      const checkin: Checkin = {
        id: `mp-${Date.now()}`,
        date: todayKey(),
        journalText: draft.journalText?.trim() ?? '',
        voiceUrl: null,
        voiceSeconds: draft.voiceSeconds ?? null,
        sleepHours,
        studyHours,
        workload,
        activityMinutes,
        stressRating,
        indicatorValue: buildIndicator(
          sleepHours,
          studyHours,
          workload,
          activityMinutes,
          stressRating,
        ),
        signals: buildSignals(
          sleepHours,
          studyHours,
          workload,
          activityMinutes,
          stressRating,
        ),
        advice: buildAdvice(sleepHours, activityMinutes, stressRating),
      };

      addCheckin(checkin);
      setLastVoiceSeconds(checkin.voiceSeconds ?? 0);
      clearDraft();
      navigate('/checkin/done');
    } catch {
      setSaveError(true);
    }
  };

  if (status === 'loading') {
    return (
      <Box role="status" aria-live="polite">
        <PageTitle title="Sleep, study and stress" />
        <Typography variant="body1" color="text.secondary">
          Loading your draft…
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ ...pageStackSx }}>
      <PageTitle
        title="Sleep, study and stress"
        subtitle="Move the sliders. Your values save as a draft."
      />

      <StepProgress step={3} />

      <SurfaceCard title="Your day">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h1" component="p" sx={{ fontVariantNumeric: 'tabular-nums' }}>
            {sleepHours} h
          </Typography>
          <Typography variant="subtitle2" component="p" gutterBottom>
            Sleep
          </Typography>
          <Slider
            value={sleepHours}
            onChange={(_, value) => {
              const next = value as number;
              setSleepHours(next);
              writeDraft({ sleepHours: next });
            }}
            min={0}
            max={12}
            step={0.5}
            aria-label="Sleep hours"
            aria-valuetext={`${sleepHours} hours`}
            sx={sliderSx}
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" color="text.secondary">
              0 h
            </Typography>
            <Typography variant="caption" color="text.secondary">
              12 h
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="h1" component="p" sx={{ fontVariantNumeric: 'tabular-nums' }}>
            {studyHours} h
          </Typography>
          <Typography variant="subtitle2" component="p" gutterBottom>
            Study
          </Typography>
          <Slider
            value={studyHours}
            onChange={(_, value) => {
              const next = value as number;
              setStudyHours(next);
              writeDraft({ studyHours: next });
            }}
            min={0}
            max={16}
            step={0.5}
            aria-label="Study hours"
            aria-valuetext={`${studyHours} hours`}
            sx={sliderSx}
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" color="text.secondary">
              0 h
            </Typography>
            <Typography variant="caption" color="text.secondary">
              16 h
            </Typography>
          </Box>
        </Box>

        <Box>
          <Typography variant="subtitle2" component="p" gutterBottom>
            Workload
          </Typography>
          <ToggleButtonGroup
            value={workload}
            exclusive
            fullWidth
            aria-label="Workload"
            onChange={(_, value: Workload | null) => {
              if (!value) return;
              setWorkload(value);
              writeDraft({ workload: value });
            }}
          >
            {WORKLOADS.map((option) => (
              <ToggleButton
                key={option.value}
                value={option.value}
                aria-label={option.label}
              >
                {option.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>
      </SurfaceCard>

      <SurfaceCard title="Body and mood">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h1" component="p" sx={{ fontVariantNumeric: 'tabular-nums' }}>
            {activityMinutes} min
          </Typography>
          <Typography variant="subtitle2" component="p" gutterBottom>
            Activity
          </Typography>
          <Slider
            value={activityMinutes}
            onChange={(_, value) => {
              const next = value as number;
              setActivityMinutes(next);
              writeDraft({ activityMinutes: next });
            }}
            min={0}
            max={180}
            step={5}
            aria-label="Activity minutes"
            aria-valuetext={`${activityMinutes} minutes`}
            sx={sliderSx}
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" color="text.secondary">
              0 min
            </Typography>
            <Typography variant="caption" color="text.secondary">
              180 min
            </Typography>
          </Box>
        </Box>

        <Box>
          <Typography variant="h1" component="p" sx={{ fontVariantNumeric: 'tabular-nums' }}>
            {stressRating} / 10
          </Typography>
          <Typography variant="subtitle2" component="p" gutterBottom>
            Stress
          </Typography>
          <Slider
            value={stressRating}
            onChange={(_, value) => {
              const next = value as number;
              setStressRating(next);
              writeDraft({ stressRating: next });
            }}
            min={1}
            max={10}
            step={1}
            aria-label="Stress level"
            aria-valuetext={`${stressRating} of 10`}
            sx={{
              ...sliderSx,
              '& .MuiSlider-rail': {
                height: 8,
                opacity: 0.45,
                background: STRESS_TRACK,
              },
              '& .MuiSlider-track': {
                height: 8,
                background: 'transparent',
              },
              '& .MuiSlider-thumb': {
                backgroundColor: stressColor(stressRating),
              },
            }}
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" color="text.secondary">
              calm
            </Typography>
            <Typography variant="caption" color="text.secondary">
              very stressed
            </Typography>
          </Box>
        </Box>
      </SurfaceCard>

      {saveError ? (
        <Typography variant="body1" component="p" role="alert">
          We could not save your entry. Please try again.
        </Typography>
      ) : null}

      <Box sx={{ display: 'flex', flexDirection: 'column-reverse', gap: 1 }}>
        <Button
          variant="text"
          size="large"
          onClick={() => navigate('/checkin/journal')}
          sx={{ color: 'text.secondary' }}
        >
          Back
        </Button>
        <Button variant="contained" size="large" fullWidth onClick={handleSave}>
          Save check-in
        </Button>
      </Box>
    </Box>
  );
}
