import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import LocalFireDepartmentOutlinedIcon from '@mui/icons-material/LocalFireDepartmentOutlined';

import PageTitle from '../components/ui/PageTitle';
import SurfaceCard from '../components/ui/SurfaceCard';
import EmptyState from '../components/ui/EmptyState';
import CheckinSteps from '../components/today/CheckinSteps';
import type { CheckinStep } from '../components/today/CheckinSteps';
import WeekDots from '../components/today/WeekDots';
import type { WeekDay } from '../components/today/WeekDots';
import { TodayError, TodayLoading } from '../components/today/TodayStates';
import { staggerChildrenSx } from '../components/motion/styles';
import { entries } from '../mock/entries';
import profile from '../mock/profile';

type Status = 'loading' | 'ready' | 'error';

type TodayData = {
  todayLabel: string;
  days: WeekDay[];
  streak: number;
  steps: CheckinStep[];
  doneToday: boolean;
  hasEntries: boolean;
};

const weekdayInitial = new Intl.DateTimeFormat('en-GB', { weekday: 'narrow' });
const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
const longDate = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

function pad(value: number) {
  return String(value).padStart(2, '0');
}

function dateKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function buildTodayData(now: Date): TodayData {
  const saved = new Set(entries.map((entry) => entry.date));
  const todayKey = dateKey(now);
  const todayEntry = entries.find((entry) => entry.date === todayKey);

  const days: WeekDay[] = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - index));
    const key = dateKey(day);
    const filled = saved.has(key);
    return {
      key,
      initial: weekdayInitial.format(day),
      filled,
      label: `${shortDate.format(day)}: ${filled ? 'entry saved' : 'no entry'}`,
    };
  });

  // Count back from today. If today has no entry yet, start at yesterday.
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!saved.has(dateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (saved.has(dateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const steps: CheckinStep[] = [
    {
      key: 'journal',
      label: 'Journal',
      done: Boolean(todayEntry && todayEntry.journalText.trim().length > 0),
    },
    {
      key: 'voice',
      label: 'Voice',
      done: Boolean(todayEntry && todayEntry.voiceNote),
    },
    {
      key: 'context',
      label: 'Context',
      done: Boolean(todayEntry && todayEntry.signals.length > 0),
    },
  ];

  return {
    todayLabel: longDate.format(now),
    days,
    streak,
    steps,
    doneToday: steps.every((step) => step.done),
    hasEntries: entries.length > 0,
  };
}

/** Daily starting point: one clear action. */
export default function Today() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<Status>('loading');
  const [data, setData] = useState<TodayData | null>(null);

  const load = useCallback(() => {
    setStatus('loading');
    try {
      setData(buildTodayData(new Date()));
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (status === 'loading') {
    return <TodayLoading />;
  }

  if (status === 'error' || !data) {
    return <TodayError onRetry={load} />;
  }

  const streakLabel =
    data.streak === 0
      ? 'No streak yet'
      : `${data.streak} ${data.streak === 1 ? 'day' : 'days'} in a row`;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, ...staggerChildrenSx }}>
      <PageTitle
        kicker="Today"
        title={`Hello, ${profile.name.split(' ')[0]}`}
        subtitle={data.todayLabel}
      />

              <SurfaceCard
          kicker="Steps"
          title="Today's check-in"
        subtitle={
          data.doneToday
            ? 'All three steps are done. Nice work.'
            : 'Three small steps, about two minutes in total.'
        }
      >
        {data.hasEntries ? (
          <>
            <CheckinSteps steps={data.steps} />
            <Button
              variant="contained"
              size="large"
              fullWidth
              sx={{ mt: 3 }}
              onClick={() =>
                navigate(data.doneToday ? '/dashboard' : '/checkin/journal')
              }
            >
              {data.doneToday
                ? 'Check-in complete. See your trend'
                : 'Start check-in'}
            </Button>
          </>
        ) : (
          <EmptyState
            icon={<EventAvailableOutlinedIcon fontSize="large" />}
            headline="No check-ins yet"
            line="Your first check-in takes about two minutes."
            action={
              <Button
                variant="contained"
                onClick={() => navigate('/checkin/journal')}
              >
                Start today&#39;s check-in
              </Button>
            }
          />
        )}
      </SurfaceCard>

      {data.hasEntries ? (
        <SurfaceCard
          kicker="Week"
          title="Last 7 days"
          subtitle="A filled dot means you saved an entry."
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <LocalFireDepartmentOutlinedIcon
              fontSize="small"
              sx={{ color: 'primary.main' }}
            />
            <Typography variant="subtitle2">{streakLabel}</Typography>
          </Box>
          <WeekDots days={data.days} />
        </SurfaceCard>
      ) : null}
    </Box>
  );
}
