import { Box, Button, Skeleton, Typography } from '@mui/material';

/** Placeholder shown while the Today page reads saved entries. */
export function TodayLoading() {
  return (
    <Box role="status" aria-live="polite">
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Loading…
      </Typography>
      <Skeleton variant="text" sx={{ fontSize: 28, width: '60%' }} />
      <Skeleton variant="text" sx={{ fontSize: 16, width: '40%', mb: 3 }} />
      <Skeleton variant="rounded" height={200} sx={{ mb: 2 }} />
      <Skeleton variant="rounded" height={120} />
    </Box>
  );
}

export type TodayErrorProps = {
  onRetry: () => void;
};

/** Shown when today's data cannot be prepared. */
export function TodayError({ onRetry }: TodayErrorProps) {
  return (
    <Box role="alert">
      <Typography variant="h1" component="h1">
        We could not load today
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        Your saved entries did not load. Try again in a moment.
      </Typography>
      <Button variant="contained" onClick={onRetry}>
        Try again
      </Button>
    </Box>
  );
}
