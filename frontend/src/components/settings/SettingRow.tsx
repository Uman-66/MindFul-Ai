import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Box, ButtonBase, Typography } from '@mui/material';

import { liftSx } from '../motion/styles';
import { tokens } from '../../theme';

export type SettingRowProps = {
  icon: ReactNode;
  title: string;
  /** One short line of explanation. */
  line?: string;
  /** Right side control, e.g. a Switch. */
  control?: ReactNode;
  /** Makes the whole row open another page. */
  to?: string;
  /** Makes the whole row run an action. */
  onClick?: () => void;
};

const rowSx = {
  width: '100%',
  display: 'flex',
  alignItems: 'flex-start',
  gap: 2,
  py: 1.5,
  px: 0,
  textAlign: 'left',
  color: 'text.primary',
  borderRadius: 1,
} as const;

/** One settings row: icon, label, one line, and a control or a page. */
export default function SettingRow({
  icon,
  title,
  line,
  control,
  to,
  onClick,
}: SettingRowProps) {
  const body = (
    <>
      <Box
        aria-hidden
        sx={{ flexShrink: 0, mt: 0.25, lineHeight: 0, color: tokens.colors.textSecondary }}
      >
        {icon}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle2" component="span" sx={{ display: 'block' }}>
          {title}
        </Typography>
        {line ? (
          <Typography
            variant="caption"
            color="text.secondary"
            component="span"
            sx={{ display: 'block', mt: 0.25 }}
          >
            {line}
          </Typography>
        ) : null}
      </Box>
      {control ? <Box sx={{ flexShrink: 0 }}>{control}</Box> : null}
    </>
  );

  if (to) {
    return (
      <ButtonBase
        component={Link}
        to={to}
        sx={{
          ...rowSx,
          ...liftSx,
          textDecoration: 'none',
          '&:hover': {
            bgcolor: tokens.colors.primaryLight,
            transform: 'translateY(-1px)',
            boxShadow: tokens.shadows.lift,
          },
        }}
      >
        {body}
      </ButtonBase>
    );
  }

  if (onClick) {
    return (
      <ButtonBase
        onClick={onClick}
        sx={{
          ...rowSx,
          ...liftSx,
          '&:hover': {
            bgcolor: tokens.colors.primaryLight,
            transform: 'translateY(-1px)',
            boxShadow: tokens.shadows.lift,
          },
        }}
      >
        {body}
      </ButtonBase>
    );
  }

  return <Box sx={rowSx}>{body}</Box>;
}
