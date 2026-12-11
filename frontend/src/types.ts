/**
 * Shared data types for MindPulse AI pages.
 * Pages bind to these shapes; the mocks in `src/mock` satisfy them.
 * No network layer exists yet.
 */

/** One contributing model signal, e.g. "sleep" or "workload". */
export type Signal = {
  key: string;
  label: string;
  /** Relative importance, 0 to 1. */
  weight: number;
  note: string;
};

/** One point on a trend chart. */
export type TrendPoint = {
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  value: number;
};

/** One day of check-in data for the current user. */
export type Checkin = {
  id: string;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  journalText: string;
  voiceUrl: string | null;
  /** Length of the voice note in seconds. */
  voiceSeconds: number | null;
  sleepHours: number;
  studyHours: number;
  workload: 'low' | 'medium' | 'high';
  activityMinutes: number;
  /** Self-reported stress, 1 to 10. */
  stressRating: number;
  /** Model wellness indicator, 0 to 100. */
  indicatorValue: number;
  signals: Signal[];
  advice: string[];
};

/** One saved dashboard entry. */
export type Entry = {
  id: string;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  journalText: string;
  /** Model wellness indicator, 0 to 100. */
  indicatorValue: number;
  signals: Signal[];
  keywords: string[];
  voiceNote: string | null;
};

/** One item in the support list. */
export type SupportItem = {
  id: string;
  title: string;
  reason: string;
  done: boolean;
};

/** The signed-in student. */
export type UserProfile = {
  name: string;
  year: string;
  timezone: string;
  voiceConsent: boolean;
  videoConsent: boolean;
  /** Local time, `HH:MM`. */
  remindersTime: string;
};

/** Trend window used by range toggles on the dashboard. */
export type TrendRange = 7 | 14 | 30;
