import { Typography } from '@mui/material';

/** Small safety line shown near model output. */
export default function DisclaimerLine() {
  return (
    <Typography variant="caption" color="text.secondary">
      These are model signals, not a medical assessment.
    </Typography>
  );
}
