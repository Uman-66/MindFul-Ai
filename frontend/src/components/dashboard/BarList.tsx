import { Box, Typography } from '@mui/material';

import { tokens } from '../../theme';
import type { BarItem } from './helpers';

export type BarListProps = {
  items: BarItem[];
  /** Shown when there is nothing to draw. */
  emptyLine?: string;
};

/** Horizontal bars with a plain label and a percentage. */
export default function BarList({ items, emptyLine }: BarListProps) {
  if (items.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary">
        {emptyLine ?? 'Nothing to show for this day.'}
      </Typography>
    );
  }

  return (
    <Box
      component="ul"
      sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      {items.map((item, index) => (
        <Box component="li" key={item.key}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: 2,
              mb: 0.5,
            }}
          >
            <Typography variant="subtitle2" component="span">
              {item.label}
            </Typography>
            <Typography variant="subtitle2" component="span" color="text.secondary">
              {item.percent}%
            </Typography>
          </Box>
          <Box
            aria-hidden
            sx={{
              height: 10,
              p: '2px',
              borderRadius: tokens.radii.pill,
              bgcolor: tokens.colors.surfaceElevated,
              border: `1px solid ${tokens.colors.border}`,
              boxShadow: `inset 0 1px 2px ${tokens.colors.border}`,
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                height: '100%',
                width: `${item.percent}%`,
                minWidth: item.percent > 0 ? 6 : 0,
                borderRadius: tokens.radii.pill,
                bgcolor: 'primary.main',
                backgroundImage:
                  'linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0))',
                transformOrigin: 'left center',
                animation: 'mp-bar 520ms cubic-bezier(0.2, 0, 0, 1) both',
                animationDelay: `${Math.min(index * 60, 300)}ms`,
              }}
            />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
