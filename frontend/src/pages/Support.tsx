import { Box, Link as MuiLink, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import PhoneIcon from '@mui/icons-material/Phone';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import PeopleIcon from '@mui/icons-material/People';
import InfoIcon from '@mui/icons-material/Info';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import PageTitle from '../components/ui/PageTitle';
import SurfaceCard from '../components/ui/SurfaceCard';
import DisclaimerLine from '../components/ui/DisclaimerLine';
import { HelpCard, HelpLinkCard } from '../components/support/HelpCard';
import { pageStackSx, riseSx, staggerChildrenSx } from '../components/motion/styles';
import { tokens } from '../theme';

const COPING_TOOLS = [
  'Breathe in for four counts. Breathe out for six. Do it five times.',
  'Stand up and walk to a window. Look outside for one minute.',
  'Write one line about how you feel. One line is enough.',
  'Drink a glass of water and put your phone face down for a bit.',
];

const PEOPLE = [
  {
    who: 'A friend',
    line: 'Send one short message. You do not need to explain everything.',
  },
  {
    who: 'A family member',
    line: 'Say that today is hard. Ask if they can call you later.',
  },
  {
    who: 'A doctor or campus health',
    line: 'Book a short talk. They hear this often, and it is their work.',
  },
];

/** Help without alarm. */
export default function Support() {
  return (
    <Box sx={{ ...pageStackSx, ...staggerChildrenSx }}>
      <PageTitle kicker="Help" title="Support" subtitle="Small steps that may help." />

      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: tokens.layout.measure }}>
        You do not have to fix everything today. Pick one small thing.
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Box sx={riseSx(0)}>
          <HelpLinkCard
            title="Talk to someone now"
            summary="Helplines and three steps for a hard moment."
            icon={<PhoneIcon fontSize="small" />}
            to="/support/crisis"
          />
        </Box>

        <Box sx={riseSx(1)}>
          <HelpCard
            title="Coping tools"
            summary="Four small things you can start now."
            icon={<SelfImprovementIcon fontSize="small" />}
          >
            <Box
              component="ol"
              sx={{ m: 0, pl: 2.5, display: 'flex', flexDirection: 'column', gap: 1 }}
            >
              {COPING_TOOLS.map((tool) => (
                <Typography variant="body1" component="li" key={tool}>
                  {tool}
                </Typography>
              ))}
            </Box>
          </HelpCard>
        </Box>

        <Box sx={riseSx(2)}>
          <HelpCard
            title="Who to tell"
            summary="You do not have to hold this alone."
            icon={<PeopleIcon fontSize="small" />}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {PEOPLE.map((person) => (
                <Box key={person.who}>
                  <Typography variant="subtitle2" component="p">
                    {person.who}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {person.line}
                  </Typography>
                </Box>
              ))}
            </Box>
          </HelpCard>
        </Box>

        <Box sx={riseSx(3)}>
          <HelpCard
            title="How this app works"
            summary="Plain words on the check-in and the score."
            icon={<InfoIcon fontSize="small" />}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Box>
                <Typography variant="subtitle2" component="p">
                  A check-in is three small steps
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  A journal line, a short voice note, and a little context such as sleep and
                  workload.
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" component="p">
                  The score comes from signals
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Signals are the parts the app looks at: sleep, workload, the words you use
                  and how your voice sounds. They give a rough picture, not a label.
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" component="p">
                  This is not a diagnosis
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  The app cannot tell you if something is wrong. Only a doctor can do that.
                </Typography>
              </Box>
            </Box>
          </HelpCard>
        </Box>
      </Box>

      <SurfaceCard kicker="If today is heavy" title="Not urgent but not fine">
        <Typography variant="body1" color="text.secondary" sx={{ mb: 1.5 }}>
          You do not need a crisis to ask for help. If today is heavy, the next page has
          helplines and three steps.
        </Typography>
        <MuiLink
          component={Link}
          to="/support/crisis"
          underline="none"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.5,
            minHeight: 44,
            py: 0.5,
            color: 'var(--mp-accent-text)',
            fontWeight: 500,
            '&:hover': { textDecoration: 'underline' },
            '&:focus-visible': {
              outline: `2px solid ${tokens.colors.focusRing}`,
              outlineOffset: 2,
              borderRadius: '4px',
            },
          }}
        >
          Open the helpline page
          <ChevronRightIcon fontSize="small" />
        </MuiLink>
      </SurfaceCard>

      <DisclaimerLine />
    </Box>
  );
}
