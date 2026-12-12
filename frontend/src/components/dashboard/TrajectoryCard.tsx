import { Box, Typography } from '@mui/material';

import { motion } from '../../motion';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import RemoveIcon from '@mui/icons-material/Remove';

import { tokens } from '../../theme';
import type { Trajectory } from './helpers';

export type TrajectoryCardProps = {
  data: Trajectory | null;
};

/** Arrow plus plain words about the last few days. */
export default function TrajectoryCard({ data }: TrajectoryCardProps) {
  if (!data) {
    return (
      <Typography variant="body1" color="text.secondary">
        Save a few more days to see a direction.
      </Typography>
    );
  }

  const colour =
    data.direction === 'up'
      ? tokens.colors.goldInk
      : data.direction === 'down'
        ? tokens.colors.success
        : tokens.colors.textSecondary;

  const Icon =
    data.direction === 'up'
      ? ArrowUpwardRoundedIcon
      : data.direction === 'down'
        ? ArrowDownwardRoundedIcon
        : RemoveIcon;

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
      <Box
        aria-hidden
        sx={{
          flexShrink: 0,
          width: 40,
          height: 40,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: tokens.colors.background,
          color: colour,
          lineHeight: 0,
          // The arrow settles after the score has counted up.
          animation: `mp-settle ${motion.duration.base}ms ${motion.easing.enter} ${motion.countUp}ms both`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        <Icon fontSize="small" />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="h2" component="p">
          {data.headline}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {data.detail}
        </Typography>
      </Box>
    </Box>
  );
}
