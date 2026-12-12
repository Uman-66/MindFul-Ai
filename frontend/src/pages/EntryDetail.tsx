import { Link, useParams } from 'react-router-dom';
import { Box, Button, Link as MuiLink, Typography } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';

import PageTitle from '../components/ui/PageTitle';
import SurfaceCard from '../components/ui/SurfaceCard';
import DisclaimerLine from '../components/ui/DisclaimerLine';
import EmptyState from '../components/ui/EmptyState';
import NoteAltOutlinedIcon from '@mui/icons-material/NoteAltOutlined';
import BarList from '../components/dashboard/BarList';
import JournalText from '../components/dashboard/JournalText';
import {
  fullDate,
  longDate,
  parseIso,
  signalBars,
  voiceSentence,
} from '../components/dashboard/helpers';
import { useCheckins } from '../components/checkin/store';
import { pageStackSx, staggerChildrenSx } from '../components/motion/styles';
import useCountUp from '../components/motion/useCountUp';
import { tokens } from '../theme';

/** One saved day, read in full. */
export default function EntryDetail() {
  const { id } = useParams<{ id: string }>();
  const entries = useCheckins();
  const entry = entries.find((item) => item.id === id);
  // Counts up once, then stops.
  const score = useCountUp(entry?.indicatorValue ?? 0);

  const backLink = (
    <MuiLink
      component={Link}
      to="/dashboard"
      underline="none"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
        alignSelf: 'flex-start',
        minHeight: 44,
        color: 'text.secondary',
        fontSize: 14,
        fontWeight: 500,
        py: 0.5,
        '&:hover': { color: 'text.primary' },
        '&:focus-visible': {
          outline: `2px solid ${tokens.colors.focusRing}`,
          outlineOffset: 2,
          borderRadius: '4px',
        },
      }}
    >
      <ArrowBackRoundedIcon fontSize="small" />
      Back to dashboard
    </MuiLink>
  );

  if (!entry) {
    return (
      <Box sx={{ ...pageStackSx, ...staggerChildrenSx }}>
        {backLink}
        <SurfaceCard>
          <EmptyState
            icon={<NoteAltOutlinedIcon fontSize="large" />}
            headline="Entry not found"
            line={
              id
                ? 'This day is not in your saved entries. It may have been removed.'
                : 'This day has no entry. Pick a day from the dashboard.'
            }
            action={
              <Button
                variant="contained"
                component={Link}
                to="/dashboard"
                sx={{
                  '&:focus-visible': {
                    outline: `2px solid ${tokens.colors.focusRing}`,
                    outlineOffset: 2,
                  },
                }}
              >
                Go to dashboard
              </Button>
            }
          />
        </SurfaceCard>
      </Box>
    );
  }

  const date = parseIso(entry.date);
  const bars = signalBars(entry);
  const voice = voiceSentence(entry, entries);

  return (
    <Box sx={{ ...pageStackSx, ...staggerChildrenSx }}>
      {backLink}

      <Box>
        <Typography variant="caption" color="text.secondary">
          {fullDate.format(date)}
        </Typography>
        <PageTitle kicker="One day" title={longDate.format(date)} />
      </Box>

      <SurfaceCard title="Your score" subtitle="One number for this day.">
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 1.5 }}>
          <Typography
            component="p"
            sx={{ fontSize: { xs: 56, md: 64 }, fontWeight: 700, lineHeight: 1 }}
          >
            {score}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            out of 100
          </Typography>
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
          Lower is calmer. A single day can move a lot.
        </Typography>
        <DisclaimerLine />
      </SurfaceCard>

      <SurfaceCard
        title="What shaped this score"
        subtitle="Each part, as a share of the whole day."
      >
        <BarList items={bars} emptyLine="This day has no saved parts." />
        <Box sx={{ mt: 2 }}>
          <DisclaimerLine />
        </Box>
      </SurfaceCard>

      <SurfaceCard title="Your words" subtitle="Words that moved the score are marked.">
        <Typography
          variant="body1"
          component="p"
          sx={{ whiteSpace: 'pre-line', lineHeight: 1.6, maxWidth: tokens.layout.measure }}
        >
          <JournalText text={entry.journalText} keywords={entry.keywords} />
        </Typography>
      </SurfaceCard>

      <SurfaceCard title="How you sounded">
        <Typography variant="body1" component="p">
          {voice}
        </Typography>
      </SurfaceCard>
    </Box>
  );
}
