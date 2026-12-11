import { Box, Button, Skeleton, Typography } from '@mui/material';

/** Placeholder shown while the welcome screen reads saved consent. */
export function WelcomeLoading() {
  return (
    <Box role="status" aria-live="polite">
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Loading…
      </Typography>
      <Skeleton variant="text" sx={{ fontSize: 28, width: '80%' }} />
      <Skeleton variant="text" sx={{ fontSize: 16, width: '100%' }} />
      <Skeleton variant="text" sx={{ fontSize: 16, width: '60%', mb: 3 }} />
      <Skeleton variant="rounded" height={88} sx={{ mb: 2 }} />
      <Skeleton variant="rounded" height={88} sx={{ mb: 2 }} />
      <Skeleton variant="rounded" height={88} />
    </Box>
  );
}

export type WelcomeErrorProps = {
  onRetry: () => void;
};

/** Shown when the saved consent cannot be read. */
export function WelcomeError({ onRetry }: WelcomeErrorProps) {
  return (
    <Box role="alert">
      <Typography variant="h1" component="h1">
        We could not open this page
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        Your browser blocked saved settings. Check your privacy settings, then
        try again.
      </Typography>
      <Button variant="contained" onClick={onRetry}>
        Try again
      </Button>
    </Box>
  );
}
