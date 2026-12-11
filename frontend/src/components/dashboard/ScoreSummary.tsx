import { Box, Typography } from '@mui/material';

import { tokens } from '../../theme';
import type { Delta } from './helpers';

export type ScoreSummaryProps = {
  value: number;
  /** Optional "vs last week" line. */
  delta: Delta | null;
  /** Small label under the number, e.g. the day. */
  caption?: string;
};

/** The big number that carries the page. */
export default function ScoreSummary({ value, delta, caption }: ScoreSummaryProps) {
  const colour = delta?.tone === 'warn' ? tokens.colors.warning : tokens.colors.success;

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, flexWrap: 'wrap' }}>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
        <Typography
          component="p"
          sx={{ fontSize: { xs: 56, md: 64 }, fontWeight: 700, lineHeight: 1 }}
        >
          {value}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          out of 100
        </Typography>
      </Box>

      <Box sx={{ pb: 1 }}>
        {delta ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              aria-hidden
              sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: colour }}
            />
            <Typography variant="subtitle2" component="span" sx={{ color: colour }}>
              {delta.text}
            </Typography>
          </Box>
        ) : null}
        {caption ? (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            {caption}
          </Typography>
        ) : null}
      </Box>
    </Box>
  );
}
