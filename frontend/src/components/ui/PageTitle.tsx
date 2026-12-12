import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

import Kicker from './Kicker';
import { tokens } from '../../theme';

export type PageTitleProps = {
  title: string;
  subtitle?: string;
  /** Small uppercase line above the title. */
  kicker?: string;
  /** Optional action on the right, e.g. a button. */
  action?: ReactNode;
};

/** Page heading: optional kicker, 28/700 title, optional subtitle and action. */
export default function PageTitle({ kicker, title, subtitle, action }: PageTitleProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 2,
        // The page stack owns the space under the title.
        mb: 0,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        {kicker ? (
          <Box sx={{ mb: 0.5 }}>
            <Kicker>{kicker}</Kicker>
          </Box>
        ) : null}
        <Typography variant="h1" component="h1">
          {title}
        </Typography>
        {/* A short olive rule marks the head of the page. */}
        <Box
          aria-hidden
          sx={{
            mt: 1.25,
            width: 40,
            height: 2,
            borderRadius: 1,
            bgcolor: tokens.colors.primary,
          }}
        />
        {subtitle ? (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 0.5, maxWidth: tokens.layout.measure }}
          >
            {subtitle}
          </Typography>
        ) : null}
      </Box>
      {action ? <Box sx={{ flexShrink: 0 }}>{action}</Box> : null}
    </Box>
  );
}
