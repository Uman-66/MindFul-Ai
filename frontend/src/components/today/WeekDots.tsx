import { Box, Typography } from '@mui/material';

import { tokens } from '../../theme';

export type WeekDay = {
  /** ISO date, `YYYY-MM-DD`. */
  key: string;
  /** Weekday initial, e.g. `F`. */
  initial: string;
  /** True when an entry was saved that day. */
  filled: boolean;
  /** Screen reader text, e.g. `5 Dec: entry saved`. */
  label: string;
};

export type WeekDotsProps = {
  days: WeekDay[];
};

/** Last 7 days as dots. Filled means an entry was saved. */
export default function WeekDots({ days }: WeekDotsProps) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
      {days.map((day) => (
        <Box
          key={day.key}
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <Box
            role="img"
            aria-label={day.label}
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: day.filled ? 'primary.main' : 'transparent',
              border: `1px solid ${
                day.filled ? tokens.colors.primary : tokens.colors.border
              }`,
            }}
          />
          <Typography variant="caption" component="span" color="text.secondary">
            {day.initial}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
