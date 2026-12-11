import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

import Kicker from './Kicker';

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
        mb: 3,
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
        {subtitle ? (
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
            {subtitle}
          </Typography>
        ) : null}
      </Box>
      {action ? <Box sx={{ flexShrink: 0 }}>{action}</Box> : null}
    </Box>
  );
}
