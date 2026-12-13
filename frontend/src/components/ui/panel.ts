import { tokens } from '../../theme';

/** A quiet panel for loading placeholders. Flat: no texture, one hairline. */
export const softPanelSx = {
  p: 2,
  mb: 2,
  borderRadius: 2,
  bgcolor: 'background.paper',
  border: `1px solid ${tokens.colors.border}`,
  boxShadow: tokens.shadows.card,
  backgroundImage: tokens.texture.grain,
  backgroundSize: tokens.texture.size,
} as const;
