import { tokens } from '../../theme';
import type { Entry, TrendRange } from '../../types';

/** Short label, e.g. `10 Dec`. */
export const shortDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
});

/** Long label, e.g. `Wednesday, 10 December`. */
export const longDate = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

/** Label with year, e.g. `10 December 2026`. */
export const fullDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/** Read an ISO `YYYY-MM-DD` value as a local date. */
export function parseIso(iso: string): Date {
  return new Date(`${iso}T00:00:00`);
}

function pad(value: number) {
  return String(value).padStart(2, '0');
}

/** Write a local date as `YYYY-MM-DD`. */
export function isoKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Return a new date, moved by a number of days. */
export function shiftDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** Oldest first, with only the days inside the chosen range. */
export function entriesInRange(entries: Entry[], range: TrendRange): Entry[] {
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  if (sorted.length === 0) {
    return [];
  }
  const latest = parseIso(sorted[sorted.length - 1].date);
  const start = isoKey(shiftDays(latest, -(range - 1)));
  return sorted.filter((entry) => entry.date >= start);
}

export type Delta = {
  text: string;
  tone: 'good' | 'warn';
};

/** Change from the same weekday one week ago. */
export function scoreDelta(entries: Entry[]): Delta | null {
  if (entries.length === 0) {
    return null;
  }
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const latest = sorted[sorted.length - 1];
  const target = isoKey(shiftDays(parseIso(latest.date), -7));
  const previous = sorted.find((entry) => entry.date === target);
  if (!previous) {
    return null;
  }
  const change = latest.indicatorValue - previous.indicatorValue;
  if (change === 0) {
    return { text: 'No change vs last week', tone: 'good' };
  }
  const sign = change > 0 ? '+' : '−';
  return {
    text: `${sign}${Math.abs(change)} vs last week`,
    // The indicator rises with strain, so a rise is the one to watch.
    tone: change > 0 ? 'warn' : 'good',
  };
}

export type Trajectory = {
  direction: 'up' | 'flat' | 'down';
  headline: string;
  detail: string;
};

/** Direction taken from the last four days in the range. */
export function trajectory(items: Entry[]): Trajectory | null {
  if (items.length < 2) {
    return null;
  }
  const window = items.slice(-4);
  const first = window[0].indicatorValue;
  const last = window[window.length - 1].indicatorValue;
  const change = last - first;
  const days = window.length;

  if (change >= 3) {
    return {
      direction: 'up',
      headline: 'Up',
      detail: `Your score rose over the last ${days} days. Higher means more strain.`,
    };
  }
  if (change <= -3) {
    return {
      direction: 'down',
      headline: 'Down',
      detail: `Your score fell over the last ${days} days. Lower means less strain.`,
    };
  }
  return {
    direction: 'flat',
    headline: 'Flat',
    detail: `Your score stayed about the same over the last ${days} days.`,
  };
}

export type BarItem = {
  key: string;
  label: string;
  percent: number;
};

type Weighted = {
  key: string;
  label: string;
  weight: number;
};

/** Whole numbers that add up to 100. */
function toPercents(values: Weighted[]): BarItem[] {
  const total = values.reduce((sum, item) => sum + item.weight, 0);
  if (total <= 0) {
    return values.map((item) => ({ key: item.key, label: item.label, percent: 0 }));
  }

  const rows = values.map((item) => {
    const exact = (item.weight / total) * 100;
    return { key: item.key, label: item.label, exact, percent: Math.round(exact) };
  });

  let rest = 100 - rows.reduce((sum, row) => sum + row.percent, 0);
  const order = [...rows].sort(
    (a, b) => (b.exact - Math.round(b.exact)) - (a.exact - Math.round(a.exact)),
  );

  let index = 0;
  while (rest !== 0 && order.length > 0 && index < 200) {
    const row = order[index % order.length];
    const step = rest > 0 ? 1 : -1;
    const next = row.percent + step;
    if (next >= 0 && next <= 100) {
      row.percent = next;
      rest -= step;
    }
    index += 1;
  }

  return rows.map((row) => ({ key: row.key, label: row.label, percent: row.percent }));
}

/**
 * Four plain buckets, built from the weights of the days in view.
 * A small base keeps every row on screen. Sample data only.
 */
export function contributions(items: Entry[]): BarItem[] {
  const sums = { sleep: 0, workload: 0, journal: 0, voice: 0 };

  items.forEach((entry) => {
    sums.sleep += 0.1;
    sums.workload += 0.1;
    sums.journal += 0.16 + Math.min(entry.keywords.length, 3) * 0.02;
    if (entry.voiceNote) {
      sums.voice += 0.12;
    }

    entry.signals.forEach((signal) => {
      if (signal.key === 'sleep') {
        sums.sleep += signal.weight;
      } else if (signal.key === 'workload' || signal.key === 'study') {
        sums.workload += signal.weight;
      } else if (signal.key === 'mood') {
        sums.journal += signal.weight;
      }
    });
  });

  return toPercents([
    { key: 'sleep', label: 'Sleep', weight: sums.sleep },
    { key: 'workload', label: 'Workload', weight: sums.workload },
    { key: 'journal', label: 'Journal language', weight: sums.journal },
    { key: 'voice', label: 'Voice', weight: sums.voice },
  ]);
}

/** Plain names for the model keys. No clinical wording. */
const SAFE_NAMES: Record<string, string> = {
  sleep: 'Sleep',
  mood: 'Journal language',
  workload: 'Workload',
  study: 'Study time',
  activity: 'Movement',
  social: 'Time with people',
  focus: 'Focus',
};

/** One entry's signals as a bar list of percentages. */
export function signalBars(entry: Entry): BarItem[] {
  return toPercents(
    entry.signals.map((signal) => ({
      key: signal.key,
      label: SAFE_NAMES[signal.key] ?? signal.label,
      weight: signal.weight,
    })),
  );
}

/** Dot colour for a score: calm, watch, harder. No red. */
export function stateColour(value: number): string {
  if (value <= 40) {
    return tokens.colors.success;
  }
  if (value <= 65) {
    return tokens.colors.warning;
  }
  return tokens.colors.primary;
}

/** First characters of the journal text, cut on a word break. */
export function snippet(text: string, max = 60): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) {
    return clean;
  }
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 20 ? lastSpace : max).trimEnd()}…`;
}

/** One plain sentence about the voice note for that day. */
export function voiceSentence(entry: Entry, entries: Entry[]): string {
  if (!entry.voiceNote) {
    return 'You did not add a voice note for this day.';
  }
  const average =
    entries.reduce((sum, item) => sum + item.indicatorValue, 0) / Math.max(entries.length, 1);
  return entry.indicatorValue > average
    ? 'Voice tone was flatter than your average.'
    : 'Voice tone was close to your usual.';
}
