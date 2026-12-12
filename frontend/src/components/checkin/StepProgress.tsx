import { Box, Typography } from '@mui/material';

import { tokens } from '../../theme';

export type StepProgressProps = {
  /** 1 to 3: journal, voice, context. */
  step: 1 | 2 | 3;
};

const STEPS = ['Your day', 'Voice', 'Context'] as const;

/** A short bar that fills between the three check-in steps. */
export default function StepProgress({ step }: StepProgressProps) {
  const percent = Math.round((step / STEPS.length) * 100);

  return (
    <Box>
      <Box
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={STEPS.length}
        aria-valuenow={step}
        aria-valuetext={`Step ${step} of ${STEPS.length}`}
        sx={{
          height: 4,
          borderRadius: tokens.radii.pill,
          bgcolor: tokens.colors.surfaceElevated,
          border: `1px solid ${tokens.colors.border}`,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            height: '100%',
            width: `${percent}%`,
            borderRadius: tokens.radii.pill,
            bgcolor: tokens.colors.primary,
            transition: `width ${tokens.motion.slow} ${tokens.motion.enter}`,
            '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
          }}
        />
      </Box>

      <Box
        aria-hidden
        sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.75 }}
      >
        {STEPS.map((label, index) => {
          const number = index + 1;
          const done = number <= step;
          return (
            <Typography
              key={label}
              variant="caption"
              component="span"
              sx={{
                color: done ? 'primarySoftText' : 'text.secondary',
                fontWeight: done ? 600 : 400,
              }}
            >
              {label}
            </Typography>
          );
        })}
      </Box>
    </Box>
  );
}
