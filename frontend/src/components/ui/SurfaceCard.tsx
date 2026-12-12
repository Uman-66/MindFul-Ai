import type { ReactNode } from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';

import Kicker from './Kicker';
import { liftSx } from '../motion/styles';
import { tokens } from '../../theme';

export type SurfaceCardProps = {
  title?: string;
  subtitle?: string;
  /** Small uppercase line above the title. */
  kicker?: string;
  children?: ReactNode;
  /** Optional action on the right of the title row. */
  action?: ReactNode;
};

/** Paper card: 12px radius, layered soft shadow, fine dot texture. */
export default function SurfaceCard({
  title,
  subtitle,
  kicker,
  children,
  action,
}: SurfaceCardProps) {
  const hasHeader = Boolean(kicker || title || subtitle || action);

  return (
    <Card sx={liftSx}>
      <CardContent sx={{ p: `${tokens.layout.cardPadding}px`, '&:last-child': { pb: `${tokens.layout.cardPadding}px` } }}>
        {hasHeader ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 2,
              mb: children ? `${tokens.layout.titleGap}px` : 0,
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              {kicker ? (
                <Box sx={{ mb: 0.5 }}>
                  <Kicker>{kicker}</Kicker>
                </Box>
              ) : null}
              {title ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    aria-hidden
                    sx={{
                      flexShrink: 0,
                      width: 2,
                      height: 18,
                      borderRadius: 1,
                      bgcolor: tokens.colors.primary,
                    }}
                  />
                  <Typography variant="h2" component="h2">
                    {title}
                  </Typography>
                </Box>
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
