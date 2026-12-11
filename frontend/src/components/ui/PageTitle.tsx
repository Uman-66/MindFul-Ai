import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

export type PageTitleProps = {
  title: string;
  subtitle?: string;
  /** Optional action on the right, e.g. a button. */
  action?: ReactNode;
};

/** Page heading: 28/700 title, optional subtitle, optional action. */
export default function PageTitle({ title, subtitle, action }: PageTitleProps) {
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
