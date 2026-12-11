import { useSyncExternalStore } from 'react';

import type { Checkin, Entry } from '../../types';
import { entries as seedEntries } from '../../mock/entries';

/**
 * In-memory list of saved entries for this session.
 * It starts from the mock days so Today and the dashboard always have data.
 */
let checkins: Entry[] = [...seedEntries];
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
 * Add one entry. A save for the same date replaces the earlier entry
 * so a second visit does not create a duplicate day.
 */
export function addCheckin(checkin: Checkin): Entry {
  const entry = toEntry(checkin);
  const withoutSameDay = checkins.filter((item) => item.date !== entry.date);
  checkins = [...withoutSameDay, entry].sort((a, b) => a.date.localeCompare(b.date));
  emit();
  return entry;
}
