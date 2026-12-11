import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import NoteAltOutlinedIcon from '@mui/icons-material/NoteAltOutlined';

import PageTitle from '../components/ui/PageTitle';
import SurfaceCard from '../components/ui/SurfaceCard';
import EmptyState from '../components/ui/EmptyState';
import DisclaimerLine from '../components/ui/DisclaimerLine';
import RangeSwitch from '../components/dashboard/RangeSwitch';
import TrendChart from '../components/dashboard/TrendChart';
import ScoreSummary from '../components/dashboard/ScoreSummary';
import TrajectoryCard from '../components/dashboard/TrajectoryCard';
import BarList from '../components/dashboard/BarList';
import RecentEntries from '../components/dashboard/RecentEntries';
import {
  contributions,
  entriesInRange,
  longDate,
  parseIso,
  scoreDelta,
  shortDate,
  trajectory,
} from '../components/dashboard/helpers';
import { useCheckins } from '../components/checkin/store';
import { staggerChildrenSx } from '../components/motion/styles';
import { tokens } from '../theme';
import type { TrendRange } from '../types';

/** The saved days, added up. */
export default function Dashboard() {
  const navigate = useNavigate();
  const all = useCheckins();
  const [range, setRange] = useState<TrendRange>(7);

  const items = entriesInRange(all, range);
  const latest = items.length > 0 ? items[items.length - 1] : null;
  const delta = scoreDelta(all);
  const direction = trajectory(items);
  const bars = contributions(items);
  const points = items.map((entry) => ({
    date: entry.date,
    value: entry.indicatorValue,
  }));
  const recent = [...items].reverse().slice(0, 4);

  const rangeLabel = `Last ${range} days`;
  const spanLabel =
    items.length > 0
      ? `${shortDate.format(parseIso(items[0].date))} to ${shortDate.format(
          parseIso(items[items.length - 1].date),
        )}`
      : 'No saved days';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, ...staggerChildrenSx }}>
      <PageTitle kicker="Your days" title="Dashboard" subtitle="Your saved days, side by side." />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <RangeSwitch value={range} onChange={setRange} />
      </Box>

      {latest ? (
        <>
          <SurfaceCard
            kicker="Latest day"
            title="Your score"
            subtitle={`Latest saved day, ${longDate.format(parseIso(latest.date))}`}
          >
            <Box sx={{ mb: 1.5 }}>
              <ScoreSummary
                value={latest.indicatorValue}
                delta={delta}
                caption={
                  delta
                    ? 'Lower is calmer. A small change is normal.'
                    : 'This is the first week in your saved days.'
                }
              />
            </Box>
            <DisclaimerLine />
          </SurfaceCard>

          <SurfaceCard
            kicker="Line"
            title={`Your score, ${range} days`}
            subtitle={spanLabel}
            action={
              <Typography variant="caption" color="text.secondary">
                {points.length} days
              </Typography>
            }
          >
            <TrendChart points={points} label={rangeLabel} />
            <Box sx={{ mt: 2 }}>
              <DisclaimerLine />
            </Box>
          </SurfaceCard>

          <SurfaceCard
            kicker="Last four days"
            title="Direction"
            subtitle="Where the last few days point."
          >
            <TrajectoryCard data={direction} />
          </SurfaceCard>

          <SurfaceCard
            kicker="Breakdown"
            title="What shaped your score"
            subtitle="Share of each part, across the days you see."
          >
            <BarList items={bars} />
            <Box sx={{ mt: 2 }}>
              <DisclaimerLine />
            </Box>
          </SurfaceCard>

          <SurfaceCard kicker="History" title="Recent entries" subtitle="Your newest days first.">
            <RecentEntries items={recent} />
            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                {[
                  { label: 'calm', colour: tokens.colors.success },
                  { label: 'watch', colour: tokens.colors.warning },
                  { label: 'harder', colour: tokens.colors.primary },
                ].map((key) => (
                  <Box
                    key={key.label}
                    sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
                  >
                    <Box
                      aria-hidden
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        bgcolor: key.colour,
                      }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {key.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Typography variant="caption" color="text.secondary">
                Tap a row to read the entry.
              </Typography>
            </Box>
          </SurfaceCard>
        </>
      ) : (
        <SurfaceCard>
          <EmptyState
            icon={<NoteAltOutlinedIcon fontSize="large" />}
            headline="No entries yet"
            line="Start with today's check-in."
            action={
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/checkin/journal')}
                sx={{
                  '&:focus-visible': {
                    outline: `2px solid ${tokens.colors.focusRing}`,
                    outlineOffset: 2,
                  },
                }}
              >
                Start now
              </Button>
            }
          />
        </SurfaceCard>
      )}
    </Box>
  );
}
