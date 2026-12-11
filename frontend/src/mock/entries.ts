import type { Entry } from '../types';

/**
 * 14 sample days, newest last.
 * Values are plausible, not real. The trend moves from calm to strained
 * so the dashboard has something interesting to draw.
 */
export const entries: Entry[] = [
  {
    id: 'e01',
    date: '2026-11-27',
    journalText:
      'Quiet day. Finished the reading for class and walked home by the river. I feel steady.',
    indicatorValue: 24,
    signals: [
      { key: 'sleep', label: 'Sleep pattern', weight: 0.24, note: '7.5 hours, usual bedtime.' },
      { key: 'mood', label: 'Journal tone', weight: 0.31, note: 'Calm, neutral wording.' },
    ],
    keywords: ['steady', 'walk', 'reading'],
    voiceNote: 'Short note about a calm evening walk.',
  },
  {
    id: 'e02',
    date: '2026-11-28',
    journalText:
      'Good group meeting. We split the presentation tasks and I know what to do next.',
    indicatorValue: 22,
    signals: [
      { key: 'workload', label: 'Workload', weight: 0.28, note: 'Tasks were clear.' },
      { key: 'social', label: 'Social contact', weight: 0.2, note: 'Met the group in person.' },
    ],
    keywords: ['group', 'plan', 'clear'],
    voiceNote: null,
  },
  {
    id: 'e03',
    date: '2026-11-29',
    journalText:
      'Slept late after a film. A bit tired but nothing serious. Studied for two hours.',
    indicatorValue: 27,
    signals: [
      { key: 'sleep', label: 'Sleep pattern', weight: 0.35, note: '6.5 hours, late bedtime.' },
      { key: 'study', label: 'Study load', weight: 0.18, note: 'Two hours, light day.' },
    ],
    keywords: ['film', 'tired', 'study'],
    voiceNote: null,
  },
  {
    id: 'e04',
    date: '2026-11-30',
    journalText:
      'Deadline on Friday. Spent most of the day in the library. Coffee kept me going.',
    indicatorValue: 33,
    signals: [
      { key: 'workload', label: 'Workload', weight: 0.34, note: 'Deadline week started.' },
      { key: 'activity', label: 'Activity', weight: 0.16, note: 'Little movement today.' },
    ],
    keywords: ['deadline', 'library', 'coffee'],
    voiceNote: 'Sounded a little rushed.',
  },
  {
    id: 'e05',
    date: '2026-12-01',
    journalText:
      'Long day. I keep checking the assignment brief and still feel behind. Slept around 1am.',
    indicatorValue: 38,
    signals: [
      { key: 'sleep', label: 'Sleep pattern', weight: 0.3, note: '5.5 hours, late bedtime.' },
      { key: 'mood', label: 'Journal tone', weight: 0.27, note: 'More tense wording.' },
    ],
    keywords: ['behind', 'assignment', 'late'],
    voiceNote: 'Faster speech, shorter sentences.',
  },
  {
    id: 'e06',
    date: '2026-12-02',
    journalText:
      'Presentation went okay but I could not stop thinking about the parts I fumbled.',
    indicatorValue: 41,
    signals: [
      { key: 'mood', label: 'Journal tone', weight: 0.33, note: 'Self-critical wording.' },
      { key: 'social', label: 'Social contact', weight: 0.14, note: 'Limited contact after class.' },
    ],
    keywords: ['presentation', 'fumbled', 'thinking'],
    voiceNote: null,
  },
  {
    id: 'e07',
    date: '2026-12-03',
    journalText:
      'Skipped the gym to study. Ate late. Two deadlines next week and I cannot see the end.',
    indicatorValue: 46,
    signals: [
      { key: 'activity', label: 'Activity', weight: 0.29, note: 'No exercise for three days.' },
      { key: 'workload', label: 'Workload', weight: 0.31, note: 'Two deadlines next week.' },
    ],
    keywords: ['skipped', 'deadlines', 'late'],
    voiceNote: 'Flat tone through most of the note.',
  },
  {
    id: 'e08',
    date: '2026-12-04',
    journalText:
      'Woke up tired again. Reread the same page five times. Everything feels like a task.',
    indicatorValue: 52,
    signals: [
      { key: 'sleep', label: 'Sleep pattern', weight: 0.32, note: '5 hours, broken sleep.' },
      { key: 'focus', label: 'Focus', weight: 0.22, note: 'Repeated rereading today.' },
    ],
    keywords: ['tired', 'focus', 'overwhelmed'],
    voiceNote: 'Lower energy than last week.',
  },
  {
    id: 'e09',
    date: '2026-12-05',
    journalText:
      'Stayed in all day. Ignored two messages from friends. I just wanted the day to pass.',
    indicatorValue: 58,
    signals: [
      { key: 'social', label: 'Social contact', weight: 0.35, note: 'Withdrew from friends.' },
      { key: 'mood', label: 'Journal tone', weight: 0.28, note: 'Withdrawn language.' },
    ],
    keywords: ['alone', 'ignored', 'pass'],
    voiceNote: null,
  },
  {
    id: 'e10',
    date: '2026-12-06',
    journalText:
      'Handed in one assignment. Felt nothing, then had a short burst of panic about the next.',
    indicatorValue: 61,
    signals: [
      { key: 'mood', label: 'Journal tone', weight: 0.3, note: 'Mixed flat and anxious wording.' },
      { key: 'workload', label: 'Workload', weight: 0.26, note: 'One deadline cleared.' },
    ],
    keywords: ['handed in', 'panic', 'flat'],
    voiceNote: 'Voice shook at the start.',
  },
  {
    id: 'e11',
    date: '2026-12-07',
    journalText:
      'Four hours of sleep. I keep worrying about the exam. Sat with the book but took nothing in.',
    indicatorValue: 66,
    signals: [
      { key: 'sleep', label: 'Sleep pattern', weight: 0.34, note: '4 hours, third short night.' },
      { key: 'focus', label: 'Focus', weight: 0.27, note: 'Low retention while studying.' },
    ],
    keywords: ['worry', 'exam', 'nothing'],
    voiceNote: 'Short 18 second note, quiet volume.',
  },
  {
    id: 'e12',
    date: '2026-12-08',
    journalText:
      'Hard day. I told my sister I am fine but I am not sure. I did not open the lecture notes.',
    indicatorValue: 71,
    signals: [
      { key: 'mood', label: 'Journal tone', weight: 0.32, note: 'Distress in wording.' },
      { key: 'workload', label: 'Workload', weight: 0.24, note: 'Avoided coursework.' },
      { key: 'social', label: 'Social contact', weight: 0.18, note: 'Masked feelings to family.' },
    ],
    keywords: ['hard', 'not fine', 'avoided'],
    voiceNote: 'Long pauses between sentences.',
  },
  {
    id: 'e13',
    date: '2026-12-09',
    journalText:
      'Exhausted. Missed the morning lecture. Everything I need to do is stacked in one pile.',
    indicatorValue: 75,
    signals: [
      { key: 'sleep', label: 'Sleep pattern', weight: 0.3, note: '3.5 hours, missed class.' },
      { key: 'workload', label: 'Workload', weight: 0.29, note: 'Very high load this week.' },
      { key: 'activity', label: 'Activity', weight: 0.15, note: 'Almost no movement.' },
    ],
    keywords: ['exhausted', 'missed', 'pile'],
    voiceNote: 'Slow speech, low energy.',
  },
  {
    id: 'e14',
    date: '2026-12-10',
    journalText:
      'I do not have the energy for much. I keep putting things off and it only gets bigger.',
    indicatorValue: 79,
    signals: [
      { key: 'mood', label: 'Journal tone', weight: 0.33, note: 'Low energy wording.' },
      { key: 'sleep', label: 'Sleep pattern', weight: 0.28, note: 'Short and restless sleep.' },
      { key: 'workload', label: 'Workload', weight: 0.21, note: 'Delaying tasks.' },
    ],
    keywords: ['energy', 'putting off', 'bigger'],
    voiceNote: null,
  },
];

export default entries;
