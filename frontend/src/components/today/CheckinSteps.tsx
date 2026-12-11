import { Box, Typography } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

import { tokens } from '../../theme';

export type CheckinStep = {
  key: string;
  label: string;
  done: boolean;
};

export type CheckinStepsProps = {
  steps: CheckinStep[];
};

/**
 * Progress row: Journal → Voice → Context.
 * A filled circle with a tick means the step is done.
 */
export default function CheckinSteps({ steps }: CheckinStepsProps) {
  const ease = `background-color ${tokens.motion.fast} ease-out, border-color ${tokens.motion.fast} ease-out, color ${tokens.motion.fast} ease-out`;

  return (
    <Box component="ol" sx={{ display: 'flex', m: 0, p: 0, listStyle: 'none' }}>
      {steps.map((step, index) => (
        <Box
          key={step.key}
          component="li"
          sx={{ flex: 1, position: 'relative', textAlign: 'center', px: 0.5 }}
        >
          {index > 0 ? (
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                top: 14,
                right: '50%',
                width: '100%',
                height: 2,
                zIndex: 0,
                bgcolor: step.done ? 'primary.light' : tokens.colors.border,
                transition: ease,
              }}
            />
          ) : null}
          <Box
            aria-hidden
            sx={{
              position: 'relative',
              zIndex: 1,
              mx: 'auto',
              width: 28,
              height: 28,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 0,
              bgcolor: step.done ? 'primary.main' : 'background.paper',
              border: `1px solid ${
                step.done ? tokens.colors.primary : tokens.colors.border
              }`,
              color: step.done ? tokens.colors.onPrimary : tokens.colors.textSecondary,
              transition: ease,
            }}
          >
            {step.done ? (
              <CheckIcon sx={{ fontSize: 18 }} />
            ) : (
              <Typography variant="caption" component="span">
                {index + 1}
              </Typography>
            )}
          </Box>
          <Typography variant="subtitle2" component="span" sx={{ display: 'block', mt: 1 }}>
            {step.label}
          </Typography>
          <Typography
            variant="caption"
            component="span"
            color="text.secondary"
            sx={{ display: 'block' }}
          >
            {step.done ? 'Done' : 'Not done'}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
