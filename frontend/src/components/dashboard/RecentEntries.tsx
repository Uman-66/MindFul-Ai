import { Link } from 'react-router-dom';
import { Box, Link as MuiLink, Typography } from '@mui/material';

import { riseSx } from '../motion/styles';
import { tokens } from '../../theme';
import type { Entry } from '../../types';
import { parseIso, shortDate, snippet, stateColour } from './helpers';

export type RecentEntriesProps = {
  /** Newest first. */
  items: Entry[];
};

/** Tappable rows: day, first words, one dot for the state. */
export default function RecentEntries({ items }: RecentEntriesProps) {
  if (items.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary">
        No saved days in this range.
      </Typography>
    );
  }

  return (
    <Box
      component="ul"
      sx={{ listStyle: 'none', m: 0, mx: -1, p: 0, display: 'flex', flexDirection: 'column' }}
    >
      {items.map((entry, index) => (
        <Box component="li" key={entry.id} sx={riseSx(index, 40, 120)}>
          <MuiLink
            component={Link}
            to={`/dashboard/entry/${entry.id}`}
            underline="none"
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 1.5,
              py: 1.5,
              px: 1,
              borderRadius: `${tokens.radii.control}px`,
              color: 'text.primary',
              borderTop: index === 0 ? 'none' : `1px solid ${tokens.colors.dividerSoft}`,
              transition: `background-color ${tokens.motion.fast} ease-out, transform ${tokens.motion.fast} ease-out`,
              '&:hover': {
                bgcolor: tokens.colors.primaryLight,
                transform: 'translateY(-1px)',
              },
              '&:active': { transform: 'translateY(0)' },
              '&:focus-visible': {
                outline: `2px solid ${tokens.colors.focusRing}`,
                outlineOffset: 2,
              },
            }}
          >
            <Box
              aria-hidden
              sx={{
                flexShrink: 0,
                width: 8,
                height: 8,
                mt: 1,
                borderRadius: '50%',
                bgcolor: stateColour(entry.indicatorValue),
              }}
            />
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <Typography variant="subtitle2" component="span">
                  {shortDate.format(parseIso(entry.date))}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {entry.indicatorValue} / 100
                </Typography>
              </Box>
              <Typography
                variant="caption"
                color="text.secondary"
                component="p"
                sx={{ mt: 0.25 }}
              >
                {snippet(entry.journalText)}
              </Typography>
            </Box>
          </MuiLink>
        </Box>
      ))}
    </Box>
  );
}
