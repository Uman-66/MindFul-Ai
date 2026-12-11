import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

export type EmptyStateProps = {
  /** Icon element, e.g. from @mui/icons-material. */
  icon: ReactNode;
  headline: string;
  /** One short line of guidance. */
  line: string;
  /** Optional primary action. */
  action?: ReactNode;
};

/** Centred empty state for lists and charts with no data. */
export default function EmptyState({
  icon,
  headline,
  line,
  action,
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        py: 6,
        px: 2,
      }}
    >
      <Box sx={{ color: 'primary.main', mb: 1.5, lineHeight: 0 }}>{icon}</Box>
      <Typography variant="h2" component="p">
        {headline}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
        {line}
      </Typography>
      {action ? <Box sx={{ mt: 2.5 }}>{action}</Box> : null}
    </Box>
  );
}
