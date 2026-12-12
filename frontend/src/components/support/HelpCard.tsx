import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Box, ButtonBase, Card, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import { liftSx } from '../motion/styles';
import { tokens } from '../../theme';

const iconBox = {
  flexShrink: 0,
  width: 40,
  height: 40,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  bgcolor: tokens.colors.primaryLight,
  color: tokens.colors.primarySoftText,
  lineHeight: 0,
} as const;

export type HelpCardProps = {
  title: string;
  summary: string;
  icon: ReactNode;
  /** Shown when the card is open. */
  children: ReactNode;
};

const buttonSx = {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: 2,
  p: 2,
  textAlign: 'left',
  color: 'text.primary',
  borderRadius: `${tokens.radii.card}px`,
} as const;

/** One help card that opens in place. */
export function HelpCard({ title, summary, icon, children }: HelpCardProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <Card sx={liftSx}>
      <ButtonBase
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        sx={buttonSx}
      >
        <Box aria-hidden sx={iconBox}>
          {icon}
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h2" component="span" sx={{ display: 'block' }}>
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary" component="span">
            {summary}
          </Typography>
        </Box>
        <Box
          aria-hidden
          sx={{
            flexShrink: 0,
            lineHeight: 0,
            color: 'text.secondary',
            transition: `transform ${tokens.motion.fast} ${tokens.motion.enter}`,
            '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
            transform: open ? 'rotate(180deg)' : 'none',
          }}
        >
          <ExpandMoreIcon fontSize="small" />
        </Box>
      </ButtonBase>

      {open ? (
        <Box
          id={panelId}
          sx={{
            px: 2,
            pb: 2,
            pt: 2,
            borderTop: `1px solid ${tokens.colors.border}`,
            animation: `mp-fade ${tokens.motion.base} ${tokens.motion.enter} both`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        >
          {children}
        </Box>
      ) : null}
    </Card>
  );
}

export type HelpLinkCardProps = {
  title: string;
  summary: string;
  icon: ReactNode;
  to: string;
};

/** One help card that opens another page. */
export function HelpLinkCard({ title, summary, icon, to }: HelpLinkCardProps) {
  return (
    <Card sx={liftSx}>
      <ButtonBase
        component={Link}
        to={to}
        sx={{ ...buttonSx, textDecoration: 'none' }}
      >
        <Box aria-hidden sx={iconBox}>
          {icon}
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h2" component="span" sx={{ display: 'block' }}>
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary" component="span">
            {summary}
          </Typography>
        </Box>
        <Box aria-hidden sx={{ flexShrink: 0, lineHeight: 0, color: 'text.secondary' }}>
          <ChevronRightIcon fontSize="small" />
        </Box>
      </ButtonBase>
    </Card>
  );
}
