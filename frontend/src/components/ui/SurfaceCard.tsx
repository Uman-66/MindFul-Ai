import type { ReactNode } from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';

export type SurfaceCardProps = {
  title?: string;
  subtitle?: string;
  children?: ReactNode;
  /** Optional action on the right of the title row. */
  action?: ReactNode;
};

/** Paper card: 12px radius, 1px border, 1px soft shadow. */
export default function SurfaceCard({
  title,
  subtitle,
  children,
  action,
}: SurfaceCardProps) {
  const hasHeader = Boolean(title || subtitle || action);

  return (
    <Card>
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        {hasHeader ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 2,
              mb: children ? 2 : 0,
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              {title ? (
                <Typography variant="h2" component="h2">
                  {title}
                </Typography>
              ) : null}
              {subtitle ? (
                <Typography variant="caption" color="text.secondary">
                  {subtitle}
                </Typography>
              ) : null}
            </Box>
            {action ? <Box sx={{ flexShrink: 0 }}>{action}</Box> : null}
          </Box>
        ) : null}
        {children}
      </CardContent>
    </Card>
  );
}
