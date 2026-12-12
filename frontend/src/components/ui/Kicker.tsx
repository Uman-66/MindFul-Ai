import { Typography } from '@mui/material';

export type KickerProps = {
  children: string;
};

/** Small line above a heading. Same style everywhere. */
export default function Kicker({ children }: KickerProps) {
  return (
    <Typography
      variant="caption"
      component="p"
      sx={{
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--mp-accent-text)',
      }}
    >
      {children}
    </Typography>
  );
}
