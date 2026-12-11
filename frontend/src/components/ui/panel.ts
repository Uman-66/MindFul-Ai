import { tokens } from '../../theme';

/** A raised, textured panel for loading placeholders. */
export const softPanelSx = {
  p: 2,
  mb: 2,
  borderRadius: 2,
  bgcolor: 'background.paper',
  border: `1px solid ${tokens.colors.border}`,
  boxShadow: tokens.shadows.card,
  backgroundImage: tokens.texture.dots,
  backgroundSize: tokens.texture.size,
} as const;
