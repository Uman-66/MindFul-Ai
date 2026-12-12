import { useSyncExternalStore } from 'react';

import type { Checkin, Entry } from '../../types';
import { entries as seedEntries } from '../../mock/entries';

/**
 * The saved days.
 *
 * They live in localStorage under `mp.entries`, in the same shape as
 * `mock/entries.ts`. The mock days are used once, when the key is empty,
 * so a new person opens the app with something to look at.
 */
export const ENTRIES_KEY = 'mp.entries';

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function sortByDate(items: Entry[]): Entry[] {
  return [...items].sort((a, b) => a.date.localeCompare(b.date));
}

function isEntry(value: unknown): value is Entry {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<Entry>;
  return (
    typeof item.id === 'string' &&
    typeof item.date === 'string' &&
    typeof item.indicatorValue === 'number' &&
    typeof item.journalText === 'string'
  );
}

/** Stored days, or null when the key is missing or broken. */
function readStored(): Entry[] | null {
  try {
    const raw = storage()?.getItem(ENTRIES_KEY);
    if (raw === null || raw === undefined) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.filter(isEntry);
  } catch {
    return null;
  }
}

function writeStored(items: Entry[]): void {
  try {
    storage()?.setItem(ENTRIES_KEY, JSON.stringify(items));
  } catch {
    // The list still works for this visit.
  }
}

function load(): Entry[] {
  const stored = readStored();
  if (stored !== null) return sortByDate(stored);

  const seed = sortByDate(seedEntries);
  writeStored(seed);
  return seed;
}

let checkins: Entry[] = load();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Entry[] {
  return checkins;
}

/** Pick up to three longer words from the journal text. */
function keywordsFrom(text: string): string[] {
  const seen = new Set<string>();
  const words = text
    .toLowerCase()
    .split(/[^a-z']+/)
    .filter((word) => word.length > 4);

  for (const word of words) {
    if (seen.size >= 3) break;
    seen.add(word);
  }

  return [...seen];
}

/** Turn a saved check-in into the lighter entry shape used by lists. */
function toEntry(checkin: Checkin): Entry {
  return {
    id: checkin.id,
    date: checkin.date,
    journalText: checkin.journalText,
    indicatorValue: checkin.indicatorValue,
    signals: checkin.signals,
    keywords: keywordsFrom(checkin.journalText),
    voiceNote:
      checkin.voiceUrl ??
      (checkin.voiceSeconds ? `Voice note, ${checkin.voiceSeconds} seconds.` : null),
  };
}

/** Read the saved entries. Re-renders the caller after each save. */
export function useCheckins(): Entry[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/**
 * Add one entry and keep it. A save for the same date replaces the earlier
 * entry so a second visit does not create a duplicate day.
 */
export function addCheckin(checkin: Checkin): Entry {
  const entry = toEntry(checkin);
  const withoutSameDay = checkins.filter((item) => item.date !== entry.date);
  checkins = sortByDate([...withoutSameDay, entry]);
  writeStored(checkins);
  emit();
  return entry;
}

/** Delete every saved day, on screen and on disk. */
export function clearEntries(): void {
  checkins = [];
  writeStored([]);
  emit();
}
