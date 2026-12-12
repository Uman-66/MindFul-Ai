import type { MouseEvent } from 'react';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';

import { tokens } from '../../theme';
import type { TrendRange } from '../../types';

export type RangeSwitchProps = {
  value: TrendRange;
  onChange: (next: TrendRange) => void;
};

const OPTIONS: Array<{ value: TrendRange; label: string }> = [
  { value: 7, label: '7 days' },
  { value: 14, label: '14 days' },
  { value: 30, label: '30 days' },
];

/** Segmented control for the dashboard range. Full width on mobile. */
export default function RangeSwitch({ value, onChange }: RangeSwitchProps) {
  return (
    <ToggleButtonGroup
      exclusive
      value={value}
      size="small"
      aria-label="Time range"
      onChange={(_event: MouseEvent<HTMLElement>, next: TrendRange | null) => {
        if (next !== null) {
          onChange(next);
        }
      }}
      sx={{
        width: { xs: '100%', sm: 'auto' },
        bgcolor: tokens.colors.surface,
        '& .MuiToggleButton-root': {
          flex: { xs: 1, sm: 'none' },
          borderColor: tokens.colors.border,
          bgcolor: tokens.colors.surfaceElevated,
          color: tokens.colors.textSecondary,
          fontSize: 14,
          fontWeight: 500,
          px: 2,
          py: 0.75,
          textTransform: 'none',
        },
        '& .MuiToggleButton-root.Mui-selected': {
          bgcolor: tokens.colors.primary,
          color: tokens.colors.onPrimary,
          borderColor: tokens.colors.primaryDark,
          '&:hover': { bgcolor: tokens.colors.primary },
        },
      }}
    >
      {OPTIONS.map((option) => (
        <ToggleButton key={option.value} value={option.value} aria-label={option.label}>
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
