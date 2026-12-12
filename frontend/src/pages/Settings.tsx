import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Avatar,
  Box,
  Button,
  Link as MuiLink,
  Switch,
  Typography,
} from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import MicNoneIcon from '@mui/icons-material/MicNone';
import VisibilityIcon from '@mui/icons-material/Visibility';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import DeleteIcon from '@mui/icons-material/Delete';
import LogoutIcon from '@mui/icons-material/Logout';
import InfoIcon from '@mui/icons-material/Info';
import LockIcon from '@mui/icons-material/Lock';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';

import PageTitle from '../components/ui/PageTitle';
import SurfaceCard from '../components/ui/SurfaceCard';
import SettingRow from '../components/settings/SettingRow';
import { noticeSx, pageStackSx, staggerChildrenSx } from '../components/motion/styles';
import { useThemeMode } from '../components/theme/ThemeModeProvider';
import {
  REMINDER_KEY,
  SHARE_KEY,
  SOUND_KEY,
  VOICE_KEY,
  clearLocalSettings,
  downloadJson,
  exportFilename,
  readFlag,
  writeFlag,
} from '../components/settings/storage';
import { clearDraft } from '../components/checkin/draft';
import { clearEntries, useCheckins } from '../components/checkin/store';
import { signOut, useUser } from '../lib/auth';
import profile from '../mock/profile';
import { tokens } from '../theme';

const APP_VERSION = '0.1.0';

type DeleteStage = 'idle' | 'confirm' | 'done';

/** Email shown on the profile card, built from the sample name. */
function emailFor(name: string): string {
  const handle = name
    .toLowerCase()
    .replace(/[^a-z]+/g, '.')
    .replace(/^\.+|\.+$/g, '');
  return `${handle}@student.edu`;
}

const linkFocus = {
  '&:focus-visible': {
    outline: `2px solid ${tokens.colors.focusRing}`,
    outlineOffset: 2,
    borderRadius: '4px',
  },
} as const;

const listSx = {
  display: 'flex',
  flexDirection: 'column',
  '& > * + *': { borderTop: `1px solid ${tokens.colors.border}` },
} as const;

/** Profile, appearance, consent, saved data and a plain about section. */
export default function Settings() {
  const navigate = useNavigate();
  const entries = useCheckins();
  const user = useUser();
  const { mode, setMode } = useThemeMode();
  const dark = mode === 'dark';

  const [voice, setVoice] = useState(() => readFlag(VOICE_KEY, profile.voiceConsent));
  const [shareData, setShareData] = useState(() => readFlag(SHARE_KEY, false));
  const [reminder, setReminder] = useState(() => readFlag(REMINDER_KEY, true));
  const [sound, setSound] = useState(() => readFlag(SOUND_KEY, false));

  const [exported, setExported] = useState<number | null>(null);
  const [exportFailed, setExportFailed] = useState(false);
  const [stage, setStage] = useState<DeleteStage>('idle');

  const toggle = (
    setValue: (next: boolean) => void,
    key: string,
  ) => (next: boolean) => {
    setValue(next);
    writeFlag(key, next);
  };

  const onExport = () => {
    const ok = downloadJson(exportFilename(new Date()), entries);
    setExportFailed(!ok);
    setExported(ok ? entries.length : null);
  };

  const onDelete = () => {
    clearDraft();
    clearEntries();
    clearLocalSettings();
    setVoice(false);
    setShareData(false);
    setReminder(false);
    setSound(false);
    setStage('done');
  };

  const displayName = user?.name ?? profile.name;
  const displayEmail = user?.email ?? emailFor(profile.name);
  const firstLetter = displayName.trim().charAt(0).toUpperCase() || '?';
  const dayLabel = entries.length === 1 ? 'day' : 'days';

  const onSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <Box sx={{ ...pageStackSx, ...staggerChildrenSx }}>
      <PageTitle
        kicker="Account"
        title="Settings"
        subtitle="Your profile, consent and saved data."
      />

      <SurfaceCard kicker="Person" title="Profile" subtitle="The account on this device.">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar
            aria-hidden
            sx={{
              width: 48,
              height: 48,
              fontWeight: 600,
              fontSize: 20,
              bgcolor: tokens.colors.primaryLight,
              color: tokens.colors.primarySoftText,
            }}
          >
            {firstLetter}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h2" component="p">
              {displayName}
            </Typography>
            <Typography variant="caption" color="text.secondary" component="p">
              {displayEmail}
            </Typography>
            <Typography variant="caption" color="text.secondary" component="p">
              {profile.year}
            </Typography>
          </Box>
        </Box>
      </SurfaceCard>

      <SurfaceCard
        kicker="Display"
        title="Appearance"
        subtitle="The app follows your system until you pick a mode."
      >
        <Box sx={listSx}>
          <SettingRow
            icon={
              dark ? (
                <DarkModeOutlinedIcon fontSize="small" />
              ) : (
                <LightModeOutlinedIcon fontSize="small" />
              )
            }
            title="Dark mode"
            line={
              dark
                ? 'On. Warm dark surfaces with olive and gold.'
                : 'Off. Light surfaces with dark text.'
            }
            control={
              <Switch
                checked={dark}
                onChange={(event) => setMode(event.target.checked ? 'dark' : 'light')}
                inputProps={{ 'aria-label': 'Dark mode' }}
              />
            }
          />
        </Box>
      </SurfaceCard>

      <SurfaceCard kicker="Consent" title="What you share" subtitle="You can change this at any time.">
        <Box sx={listSx}>
          <SettingRow
            icon={<MicNoneIcon fontSize="small" />}
            title="Voice check-ins"
            line="Save a voice note with each check-in."
            control={
              <Switch
                checked={voice}
                onChange={(event) => toggle(setVoice, VOICE_KEY)(event.target.checked)}
                inputProps={{ 'aria-label': 'Voice check-ins' }}
              />
            }
          />
          <SettingRow
            icon={<VisibilityIcon fontSize="small" />}
            title="Share anonymous data"
            line="Help improve the app. No names and no journal text."
            control={
              <Switch
                checked={shareData}
                onChange={(event) => toggle(setShareData, SHARE_KEY)(event.target.checked)}
                inputProps={{ 'aria-label': 'Share anonymous data' }}
              />
            }
          />
          <SettingRow
            icon={<NotificationsNoneIcon fontSize="small" />}
            title="Daily reminder"
            line={`A gentle nudge at ${profile.remindersTime}.`}
            control={
              <Switch
                checked={reminder}
                onChange={(event) => toggle(setReminder, REMINDER_KEY)(event.target.checked)}
                inputProps={{ 'aria-label': 'Daily reminder' }}
              />
            }
          />
          <SettingRow
            icon={<VolumeUpIcon fontSize="small" />}
            title="Notification sound"
            line="A soft sound when the reminder arrives."
            control={
              <Switch
                checked={sound}
                onChange={(event) => toggle(setSound, SOUND_KEY)(event.target.checked)}
                inputProps={{ 'aria-label': 'Notification sound' }}
              />
            }
          />
        </Box>
      </SurfaceCard>

      <SurfaceCard kicker="Storage" title="Your data" subtitle="Saved in this browser.">
        <Box sx={listSx}>
          {entries.length > 0 ? (
            <SettingRow
              icon={<FileDownloadIcon fontSize="small" />}
              title="Export my data"
              line={`${entries.length} saved ${dayLabel} as a JSON file.`}
              onClick={onExport}
            />
          ) : (
            <SettingRow
              icon={<FileDownloadIcon fontSize="small" />}
              title="Export my data"
              line="No saved days yet. Save a check-in first."
            />
          )}

          {stage === 'done' ? (
            <SettingRow
              icon={<DeleteIcon fontSize="small" />}
              title="Delete all my data"
              line="Done. Your saved days, your draft and your settings are cleared on this device."
            />
          ) : (
            <SettingRow
              icon={<DeleteIcon fontSize="small" />}
              title="Delete all my data"
              line="Removes your saved days, your draft and your choices from this browser."
              onClick={() => setStage('confirm')}
            />
          )}

          <SettingRow
            icon={<LogoutIcon fontSize="small" />}
            title="Sign out"
            line={
              user
                ? `Signed in as ${user.email}. You will go back to the welcome page.`
                : 'You are not signed in on this device.'
            }
            onClick={() => void onSignOut()}
          />
        </Box>

        {exported !== null ? (
          <Box role="status" sx={{ mt: 2, ...noticeSx }}>
            <Typography variant="caption" color="text.secondary">
              Downloaded {exported} {exported === 1 ? 'day' : 'days'}. Look in your download
              folder.
            </Typography>
          </Box>
        ) : null}

        {exportFailed ? (
          <Box role="alert" sx={{ mt: 2, ...noticeSx }}>
            <Typography variant="caption" color="text.secondary">
              The download did not start. Check that this browser allows downloads, then try
              again.
            </Typography>
          </Box>
        ) : null}

        {stage === 'confirm' ? (
          <Box
            sx={{
              mt: 2,
              p: 2,
              borderRadius: 2,
              border: `1px solid ${tokens.colors.border}`,
              bgcolor: tokens.colors.background,
              ...noticeSx,
            }}
          >
            <Typography variant="subtitle2" component="p">
              Delete your local data?
            </Typography>
            <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 0.5 }}>
              This removes your saved days, your draft and your saved choices from this
              browser. It cannot be undone.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
              <Button variant="contained" onClick={onDelete} sx={linkFocus}>
                Delete my data
              </Button>
              <Button
                variant="text"
                onClick={() => setStage('idle')}
                sx={{ color: 'text.secondary', ...linkFocus }}
              >
                Keep my data
              </Button>
            </Box>
          </Box>
        ) : null}
      </SurfaceCard>

      <SurfaceCard kicker="Info" title="About">
        <Box sx={listSx}>
          <SettingRow
            icon={<InfoIcon fontSize="small" />}
            title="Version"
            line={`MindPulse AI ${APP_VERSION}`}
          />
          <SettingRow
            icon={<LockIcon fontSize="small" />}
            title="Privacy"
            line="Your check-ins stay in this browser. They are not sent to a server."
          />
          <SettingRow
            icon={<FavoriteBorderIcon fontSize="small" />}
            title="Need help now?"
            line="Helplines and three steps for a hard moment."
            to="/support/crisis"
            control={
              <Box aria-hidden sx={{ lineHeight: 0, color: 'text.secondary' }}>
                <ChevronRightIcon fontSize="small" />
              </Box>
            }
          />
        </Box>

        <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 2 }}>
          The app keeps one score per day to show your own days side by side.
        </Typography>
      </SurfaceCard>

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
          ...linkFocus,
        }}
      >
        Go to support
      </MuiLink>
    </Box>
  );
}
