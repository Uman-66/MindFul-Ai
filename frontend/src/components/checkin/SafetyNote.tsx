import { Box, Button, Typography } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

import { tokens } from '../../theme';

export type SafetyNoteProps = {
  /** Quiet dismiss. The note must never block the page. */
  onDismiss: () => void;
};

/**
 * A calm inline card shown when the words suggest self-harm or suicide.
 * No red, no modal, and it never stops the save.
 */
export default function SafetyNote({ onDismiss }: SafetyNoteProps) {
  return (
    <Box
      role="note"
      sx={{
        p: 2,
        borderRadius: `${tokens.radii.card}px`,
        bgcolor: tokens.colors.accentLight,
        border: `1px solid ${tokens.colors.border}`,
        boxShadow: tokens.shadows.card,
        backgroundImage: tokens.texture.grain,
        backgroundSize: tokens.texture.size,
        animation: `mp-notice ${tokens.motion.base} ${tokens.motion.enter} both`,
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
        <Box aria-hidden sx={{ lineHeight: 0, color: tokens.colors.accent }}>
          <FavoriteBorderIcon fontSize="small" />
        </Box>
        <Typography variant="subtitle2" component="p">
          Some days are too heavy to hold alone.
        </Typography>
      </Box>

      <Typography variant="caption" component="p" color="text.secondary">
        You can still finish this check-in. If today is heavy, the helpline page
        has three small steps and phone numbers.
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1.5 }}>
        <Button variant="contained" size="small" href="/support/crisis">
          Talk to someone now
        </Button>
        <Button
          variant="text"
          size="small"
          onClick={onDismiss}
          sx={{ color: 'text.secondary' }}
        >
          Not now
        </Button>
      </Box>
    </Box>
  );
}
