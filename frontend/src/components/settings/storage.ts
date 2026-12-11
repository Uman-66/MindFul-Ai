/** Clear local keys used by the settings page. All are `mp.*`. */
export const VOICE_KEY = 'mp.voiceConsent';
export const SHARE_KEY = 'mp.shareData';
export const REMINDER_KEY = 'mp.reminderOn';
export const SOUND_KEY = 'mp.reminderSound';

const LOCAL_KEYS = [VOICE_KEY, SHARE_KEY, REMINDER_KEY, SOUND_KEY];

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Read a stored on/off value. Falls back when the key is missing. */
export function readFlag(key: string, fallback: boolean): boolean {
  const store = storage();
  if (!store) return fallback;

  try {
    const raw = store.getItem(key);
    if (raw === null) return fallback;
    return raw === 'true';
  } catch {
    return fallback;
  }
}

/** Save an on/off value. Fails quietly when the browser blocks storage. */
export function writeFlag(key: string, value: boolean): void {
  const store = storage();
  if (!store) return;

  try {
    store.setItem(key, value ? 'true' : 'false');
  } catch {
    // Nothing to do. The change still applies for this visit.
  }
}

/** Remove every local key this page owns. */
export function clearLocalSettings(): void {
  const store = storage();
  if (!store) return;

  LOCAL_KEYS.forEach((key) => {
    try {
      store.removeItem(key);
    } catch {
      // Nothing to do.
    }
  });
}

/** Save one JSON file. Returns false when the browser blocks the download. */
export function downloadJson(filename: string, data: unknown): boolean {
  try {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    return true;
  } catch {
    return false;
  }
}

/** Plain file name for the export, e.g. `mindpulse-entries-2026-12-11.json`. */
export function exportFilename(now: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `mindpulse-entries-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate(),
  )}.json`;
}
