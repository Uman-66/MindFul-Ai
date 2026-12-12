import type { Checkin } from '../../types';

/**
 * The partial check-in kept in localStorage while the user moves through the
 * three steps. Every field is optional until the user fills it in.
 */
export type CheckinDraft = {
  journalText?: string;
  /** Short typed copy of the voice note, used for the safety check. */
  voiceTranscript?: string;
  voiceSeconds?: number | null;
  sleepHours?: number;
  studyHours?: number;
  workload?: Checkin['workload'];
  activityMinutes?: number;
  stressRating?: number;
};

/** Draft key shared by Journal, Voice, Context and Done. */
export const DRAFT_KEY = 'mp.draft';

/** Set by Context so Done can show the voice line after the draft is cleared. */
const LAST_VOICE_KEY = 'mp.lastVoiceSeconds';

function getStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Read the draft. Returns an empty object when it is missing or broken. */
export function readDraft(): CheckinDraft {
  const storage = getStorage();
  if (!storage) return {};

  try {
    const raw = storage.getItem(DRAFT_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as CheckinDraft;
  } catch {
    return {};
  }
}

/** Merge a patch into the draft. Returns false when the browser blocks storage. */
export function writeDraft(patch: Partial<CheckinDraft>): boolean {
  const storage = getStorage();
  if (!storage) return false;

  try {
    const next: CheckinDraft = { ...readDraft(), ...patch };
    storage.setItem(DRAFT_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

/** Remove the draft. */
export function clearDraft(): void {
  const storage = getStorage();
  if (!storage) return;

  try {
    storage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing to do. The draft is best effort.
  }
}

/** Remember the voice length for the Done page. */
export function setLastVoiceSeconds(seconds: number): void {
  const storage = getStorage();
  if (!storage) return;

  try {
    storage.setItem(LAST_VOICE_KEY, String(seconds));
  } catch {
    // Nothing to do.
  }
}

/** Read and remove the remembered voice length. */
export function takeLastVoiceSeconds(): number {
  const storage = getStorage();
  if (!storage) return 0;

  try {
    const raw = storage.getItem(LAST_VOICE_KEY);
    storage.removeItem(LAST_VOICE_KEY);
    const value = raw ? Number(raw) : 0;
    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}
