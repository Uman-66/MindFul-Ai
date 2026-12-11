import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

import { tokens } from '../../theme';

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
      <Box
        aria-hidden
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 64,
          height: 64,
          mb: 2,
          borderRadius: '50%',
          color: 'primary.main',
          lineHeight: 0,
          bgcolor: tokens.colors.primaryLight,
          border: `1px solid ${tokens.colors.border}`,
          boxShadow: 'inset 0 1px 0 ' + tokens.colors.cardHighlight,
          backgroundImage: tokens.texture.dots,
          backgroundSize: tokens.texture.size,
        }}
      >
        {icon}
      </Box>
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
