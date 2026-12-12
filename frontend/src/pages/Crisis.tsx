import { Link } from 'react-router-dom';
import { Box, Button, Card, Link as MuiLink, Typography } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';

import { pageStackSx } from '../components/motion/styles';
import { tokens } from '../theme';

type Helpline = {
  name: string;
  detail: string;
  /** Digits only, or null when the page has no number. */
  tel: string | null;
  label?: string;
};

const HELPLINES: Helpline[] = [
  {
    name: 'Umang',
    detail: 'Talk on the phone, every day, 24 hours.',
    tel: '03117786264',
    label: '0311 7786264',
  },
  {
    name: 'Rozan',
    detail: 'A Pakistani counselling service. Ask your student support office for the current number.',
    tel: null,
  },
  {
    name: 'Emergency services',
    detail: 'Call this if you are in danger right now.',
    tel: '1122',
    label: '1122',
  },
];

const STEPS = [
  {
    title: 'Tell one person you trust',
    line: 'Send one short message. You can keep it simple: "I am having a hard time."',
  },
  {
    title: 'Move to a safer place',
    line: 'Go where another person is near, and put away anything that could hurt you.',
  },
  {
    title: 'Breathe slowly for one minute',
    line: 'Breathe in for four counts, out for six. Repeat five times.',
  },
];

const focusLink = {
  '&:focus-visible': {
    outline: `2px solid ${tokens.colors.focusRing}`,
    outlineOffset: 2,
    borderRadius: '4px',
  },
} as const;

/** The calm, fast page for a bad moment. */
export default function Crisis() {
  return (
    <Box sx={{ ...pageStackSx, maxWidth: 640 }}>
      <Box>
        <Typography
          variant="h1"
          component="h1"
          sx={{ fontSize: { xs: 28, md: 32 }, lineHeight: 1.25 }}
        >
          You are not alone.
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mt: 1, maxWidth: tokens.layout.measure }}
        >
          This moment feels heavy. It will pass, and help is close by.
        </Typography>
      </Box>

      <Card
        sx={{
          bgcolor: tokens.colors.accentLight,
          borderColor: tokens.colors.accent,
        }}
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
            Talk to someone now
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {HELPLINES.map((line) => (
              <Box key={line.name}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 2,
                    flexWrap: 'wrap',
                  }}
                >
                  <Typography variant="subtitle2" component="span">
                    {line.name}
                  </Typography>
                  {line.tel && line.label ? (
                    <MuiLink
                      href={`tel:${line.tel}`}
                      underline="always"
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.5,
                        minHeight: 44,
                        fontWeight: 600,
                        color: 'var(--mp-accent-text)',
                        py: 0.5,
                        ...focusLink,
                      }}
                    >
                      <PhoneIcon sx={{ fontSize: 16 }} />
                      {line.label}
                    </MuiLink>
                  ) : null}
                </Box>
                <Typography variant="caption" color="text.secondary" component="p">
                  {line.detail}
                </Typography>
              </Box>
            ))}
          </Box>

          <Typography
            variant="caption"
            color="text.secondary"
            component="p"
            sx={{ mt: 2, pt: 2, borderTop: `1px solid ${tokens.colors.border}` }}
          >
            Outside Pakistan? Search &ldquo;crisis line&rdquo; with your country name.
          </Typography>
        </Box>
      </Card>

      <Card>
        <Box sx={{ p: 3 }}>
          <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
            Three steps, in order
          </Typography>
          <Box
            component="ol"
            sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            {STEPS.map((step, index) => (
              <Box
                component="li"
                key={step.title}
                sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}
              >
                <Box
                  aria-hidden
                  sx={{
                    flexShrink: 0,
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: tokens.colors.primaryLight,
                    color: tokens.colors.primarySoftText,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  {index + 1}
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="subtitle2" component="p">
                    {step.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {step.line}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Card>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Button
          variant="contained"
          size="large"
          fullWidth
          href="tel:03117786264"
          sx={{ ...focusLink, px: 2 }}
        >
          Talk to someone now
        </Button>
        <Typography variant="caption" color="text.secondary" component="p">
          Opens your phone app and calls Umang on 0311 7786264.
        </Typography>
      </Box>

      <MuiLink
        component={Link}
        to="/support"
        underline="none"
        sx={{
          alignSelf: 'flex-start',
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: 44,
          color: 'text.secondary',
          fontSize: 14,
          fontWeight: 500,
          py: 0.5,
          '&:hover': { color: 'text.primary' },
          ...focusLink,
        }}
      >
        Back to support
      </MuiLink>
    </Box>
  );
}
