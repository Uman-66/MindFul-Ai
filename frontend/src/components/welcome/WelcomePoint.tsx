import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

import SurfaceCard from '../ui/SurfaceCard';

export type WelcomePointProps = {
  /** Icon element, e.g. from @mui/icons-material. */
  icon: ReactNode;
  title: string;
  /** One line that says what this step collects. */
  collects: string;
};

/** One explainer card on the welcome screen. */
export default function WelcomePoint({ icon, title, collects }: WelcomePointProps) {
  return (
    <SurfaceCard>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
        <Box
          aria-hidden
          sx={{
            width: 40,
            height: 40,
            flexShrink: 0,
            borderRadius: '50%',
            bgcolor: 'primary.light',
            color: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            lineHeight: 0,
          }}
        >
          {icon}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h2" component="h3">
            {title}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
            {collects}
          </Typography>
        </Box>
      </Box>
    </SurfaceCard>
  );
}
