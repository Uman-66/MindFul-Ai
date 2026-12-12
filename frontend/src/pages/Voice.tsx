import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  ButtonBase,
  Link as MuiLink,
  TextField,
  Typography,
} from '@mui/material';
import MicNoneOutlinedIcon from '@mui/icons-material/MicNoneOutlined';
import StopOutlinedIcon from '@mui/icons-material/StopOutlined';
import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined';
import PauseOutlinedIcon from '@mui/icons-material/PauseOutlined';
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';

import PageTitle from '../components/ui/PageTitle';
import SurfaceCard from '../components/ui/SurfaceCard';
import SafetyNote from '../components/checkin/SafetyNote';
import StepProgress from '../components/checkin/StepProgress';
import { motion } from '../motion';
import { pageStackSx } from '../components/motion/styles';
import { readDraft, writeDraft } from '../components/checkin/draft';
import { hasSafetyConcern } from '../lib/safety';
import { tokens } from '../theme';

const MAX_SECONDS = 30;
const BAR_COUNT = 28;
const CONSENT_KEY = 'mp.voiceConsent';

type Consent = 'checking' | 'given' | 'missing';
type Phase = 'idle' | 'recording' | 'recorded';

const IDLE_LEVELS = Array<number>(BAR_COUNT).fill(0.12);

/** Step two: an optional voice note, recorded in the browser. */
export default function Voice() {
  const navigate = useNavigate();
  const [consent, setConsent] = useState<Consent>('checking');
  const [phase, setPhase] = useState<Phase>('idle');
  const [seconds, setSeconds] = useState(0);
  const [savedSeconds, setSavedSeconds] = useState(0);
  const [levels, setLevels] = useState<number[]>(IDLE_LEVELS);
  const [voiceUrl, setVoiceUrl] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState('');
  const [safetyHidden, setSafetyHidden] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const startRef = useRef(0);
  const urlRef = useRef<string | null>(null);
  const playerRef = useRef<HTMLAudioElement | null>(null);

  const release = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    analyserRef.current = null;
    recorderRef.current = null;
    const ctx = audioCtxRef.current;
    audioCtxRef.current = null;
    if (ctx && ctx.state !== 'closed') {
      void ctx.close();
    }
  }, []);

  useEffect(() => {
    try {
      setConsent(
        window.localStorage.getItem(CONSENT_KEY) === 'true' ? 'given' : 'missing',
      );
      const draft = readDraft();
      setTranscript(draft.voiceTranscript ?? '');
      if (typeof draft.voiceSeconds === 'number' && draft.voiceSeconds > 0) {
        setSavedSeconds(draft.voiceSeconds);
        setSeconds(draft.voiceSeconds);
      }
    } catch {
      setConsent('missing');
    }
  }, []);

  useEffect(() => {
    return () => {
      const recorder = recorderRef.current;
      if (recorder && recorder.state !== 'inactive') {
        recorder.onstop = null;
        recorder.stop();
      }
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
        urlRef.current = null;
      }
      release();
    };
  }, [release]);

  const stopRecording = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop();
    }
  }, []);

  const startRecording = async () => {
    setError(null);

    if (
      typeof window.MediaRecorder === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function'
    ) {
      setError(
        'This browser cannot record sound. Allow a microphone or continue without a voice note.',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioContext();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, {
          type: recorder.mimeType || 'audio/webm',
        });
        const url = URL.createObjectURL(blob);
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        urlRef.current = url;

        const length = Math.max(
          1,
          Math.min(MAX_SECONDS, Math.round((Date.now() - startRef.current) / 1000)),
        );
        setVoiceUrl(url);
        setSavedSeconds(length);
        setSeconds(length);
        setPlaying(false);
        setPhase('recorded');
        writeDraft({ voiceSeconds: length });
        release();
      };

      streamRef.current = stream;
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      recorderRef.current = recorder;
      startRef.current = Date.now();
      setSeconds(0);
      setLevels(IDLE_LEVELS);
      setVoiceUrl(null);
      setPlaying(false);
      setPhase('recording');
      recorder.start();
    } catch {
      release();
      setPhase('idle');
      setError(
        'We could not use your microphone. Allow microphone access in your browser, then try again. You can continue without a voice note.',
      );
    }
  };

  // Timer and live wave while recording.
  useEffect(() => {
    if (phase !== 'recording') return;

    const analyser = analyserRef.current;
    const data = analyser ? new Uint8Array(analyser.fftSize) : null;
    let raf = 0;

    const loop = () => {
      if (analyser && data) {
        analyser.getByteTimeDomainData(data);
        const step = Math.max(1, Math.floor(data.length / BAR_COUNT));
        const next: number[] = [];
        for (let i = 0; i < BAR_COUNT; i += 1) {
          let sum = 0;
          for (let j = 0; j < step; j += 1) {
            const value = (data[i * step + j] - 128) / 128;
            sum += value * value;
          }
          const rms = Math.sqrt(sum / step);
          next.push(Math.min(1, Math.max(0.08, rms * 4)));
        }
        setLevels(next);
      }
      raf = window.requestAnimationFrame(loop);
    };

    raf = window.requestAnimationFrame(loop);

    const tick = window.setInterval(() => {
      const elapsed = (Date.now() - startRef.current) / 1000;
      setSeconds(Math.min(MAX_SECONDS, Math.floor(elapsed)));
      if (elapsed >= MAX_SECONDS) {
        stopRecording();
      }
    }, 200);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(tick);
    };
  }, [phase, stopRecording]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const handleEnd = () => setPlaying(false);
    player.addEventListener('ended', handleEnd);
    player.addEventListener('pause', handleEnd);
    return () => {
      player.removeEventListener('ended', handleEnd);
      player.removeEventListener('pause', handleEnd);
    };
  }, [voiceUrl]);

  const goNext = () => navigate('/checkin/context');

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (player.paused) {
      void player.play();
      setPlaying(true);
    } else {
      player.pause();
      setPlaying(false);
    }
  };

  const deleteNote = () => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
    setVoiceUrl(null);
    setSavedSeconds(0);
    setSeconds(0);
    setPlaying(false);
    setPhase('idle');
    setLevels(IDLE_LEVELS);
    writeDraft({ voiceSeconds: null });
  };

  if (consent === 'checking') {
    return (
      <Box role="status" aria-live="polite">
        <PageTitle title="Voice note" subtitle="Say how you feel. 30 seconds is enough." />
        <Typography variant="body1" color="text.secondary">
          Checking your voice settings…
        </Typography>
      </Box>
    );
  }

  if (consent === 'missing') {
    return (
      <Box sx={{ ...pageStackSx }}>
        <PageTitle
          title="Voice note"
          subtitle="Say how you feel. 30 seconds is enough."
        />
        <SurfaceCard title="Voice notes are off">
          <Typography variant="body1" color="text.secondary">
            You did not agree to voice analysis. You can turn it on in{' '}
            <MuiLink component={Link} to="/settings" underline="always">
              Settings
            </MuiLink>
            . You can still finish without a voice note.
          </Typography>
        </SurfaceCard>
        <Box sx={{ display: 'flex', flexDirection: 'column-reverse', gap: 1 }}>
          <Button
            variant="text"
            size="large"
            onClick={goNext}
            sx={{ color: 'text.secondary' }}
          >
            Skip
          </Button>
          <Button variant="contained" size="large" fullWidth onClick={goNext}>
            Continue without voice
          </Button>
        </Box>
      </Box>
    );
  }

  const recording = phase === 'recording';
  const hasNote = Boolean(voiceUrl) && savedSeconds > 0;
  const showSafety = hasSafetyConcern(transcript) && !safetyHidden;

  return (
    <Box sx={{ ...pageStackSx }}>
      <PageTitle
        title="Voice note"
        subtitle="Say how you feel. 30 seconds is enough."
      />

      <StepProgress step={2} />

      <SurfaceCard>
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="h1"
            component="p"
            sx={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {seconds} s
          </Typography>
          <Typography variant="caption" color="text.secondary">
            of 30 s
          </Typography>

          {/* Live wave */}
          <Box
            aria-hidden
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              height: 72,
              my: 2,
            }}
          >
            {levels.map((level, index) => (
              <Box
                key={index}
                sx={{
                  width: 4,
                  borderRadius: `${tokens.radii.pill}px`,
                  height: `${Math.round(level * 100)}%`,
                  minHeight: 4,
                  bgcolor: recording
                    ? tokens.colors.accent
                    : tokens.colors.accentLight,
                  transition: recording ? 'none' : `height ${tokens.motion.base} ease-out`,
                }}
              />
            ))}
          </Box>

          {/* Record button with pulse ring while recording */}
          {!hasNote ? (
            <Box
              sx={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {recording ? (
                <Box
                  aria-hidden
                  sx={{
                    position: 'absolute',
                    width: 108,
                    height: 108,
                    borderRadius: '50%',
                    bgcolor: tokens.colors.accentLight,
                    // A slow breath while the mic is open. Still when it is not.
                    animation: `mp-breathe ${motion.breathe}ms ease-in-out infinite`,
                    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                  }}
                />
              ) : null}
              <ButtonBase
                aria-label={recording ? 'Stop recording' : 'Start recording'}
                aria-pressed={recording}
                onClick={recording ? stopRecording : startRecording}
                sx={{
                  position: 'relative',
                  width: 96,
                  height: 96,
                  borderRadius: '50%',
                  bgcolor: tokens.colors.accent,
                  color: tokens.colors.onAccent,
                  '&:hover': { bgcolor: tokens.colors.accent },
                  '&:focus-visible': {
                    outline: `2px solid ${tokens.colors.focusRing}`,
                    outlineOffset: 4,
                  },
                  transition: `transform ${tokens.motion.fast} ${tokens.motion.enter}`,
                  '&:active': { transform: 'scale(0.995)' },
                  '@media (prefers-reduced-motion: reduce)': {
                    '&:active': { transform: 'none' },
                  },
                }}
              >
                {recording ? (
                  <StopOutlinedIcon sx={{ fontSize: 32 }} />
                ) : (
                  <MicNoneOutlinedIcon sx={{ fontSize: 32 }} />
                )}
              </ButtonBase>
            </Box>
          ) : null}

          <Typography
            variant="caption"
            component="p"
            color="text.secondary"
            sx={{ mt: 2 }}
          >
            {recording
              ? 'Recording. Tap the button to stop.'
              : hasNote
                ? `Voice note saved, ${savedSeconds} seconds.`
                : 'Tap the button and speak. You can stop at any time.'}
          </Typography>
        </Box>

        {error ? (
          <Box
            role="alert"
            sx={{
              mt: 2,
              p: 2,
              border: `1px solid ${tokens.colors.border}`,
              borderRadius: `${tokens.radii.control}px`,
            }}
          >
            <Typography variant="body1">{error}</Typography>
          </Box>
        ) : null}

        {hasNote && voiceUrl ? (
          <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              onClick={togglePlay}
              startIcon={
                playing ? (
                  <PauseOutlinedIcon fontSize="small" />
                ) : (
                  <PlayArrowOutlinedIcon fontSize="small" />
                )
              }
            >
              {playing ? 'Pause' : 'Play'}
            </Button>
            <Button
              variant="outlined"
              onClick={() => {
                deleteNote();
                void startRecording();
              }}
              startIcon={<ReplayOutlinedIcon fontSize="small" />}
            >
              Record again
            </Button>
            <Button
              variant="text"
              onClick={deleteNote}
              startIcon={<DeleteOutlineOutlinedIcon fontSize="small" />}
              sx={{ color: 'text.secondary' }}
            >
              Delete
            </Button>
          </Box>
        ) : null}

        {hasNote && !voiceUrl ? (
          <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              onClick={() => {
                setPhase('idle');
                deleteNote();
                void startRecording();
              }}
              startIcon={<ReplayOutlinedIcon fontSize="small" />}
            >
              Record again
            </Button>
            <Button
              variant="text"
              onClick={deleteNote}
              startIcon={<DeleteOutlineOutlinedIcon fontSize="small" />}
              sx={{ color: 'text.secondary' }}
            >
              Delete
            </Button>
          </Box>
        ) : null}

        <Box sx={{ mt: 3 }}>
          <TextField
            label="Short transcript (optional)"
            placeholder="A few words of what you said…"
            value={transcript}
            onChange={(event) => {
              setTranscript(event.target.value);
              setSafetyHidden(false);
              writeDraft({ voiceTranscript: event.target.value });
            }}
            multiline
            minRows={2}
            maxRows={4}
            fullWidth
            slotProps={{
              inputLabel: { shrink: true },
              htmlInput: { maxLength: 500 },
            }}
          />
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1 }}>
            Only if you want to. It helps the app look for signs that you need
            support.
          </Typography>
        </Box>

        <audio ref={playerRef} src={voiceUrl ?? undefined} preload="metadata" />
      </SurfaceCard>

      {showSafety ? <SafetyNote onDismiss={() => setSafetyHidden(true)} /> : null}

      <Box sx={{ display: 'flex', flexDirection: 'column-reverse', gap: 1 }}>
        <Button
          variant="text"
          size="large"
          onClick={goNext}
          sx={{ color: 'text.secondary' }}
        >
          Skip
        </Button>
        <Button variant="contained" size="large" fullWidth onClick={goNext}>
          Continue
        </Button>
      </Box>
    </Box>
  );
}
