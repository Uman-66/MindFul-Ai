import type { SupportItem } from '../types';

/** 4 sample support items. */
export const supportItems: SupportItem[] = [
  {
    id: 's1',
    title: 'Take a 10 minute break',
    reason: 'Your study hours are above your recent average.',
    done: true,
  },
  {
    id: 's2',
    title: 'Set a fixed bedtime tonight',
    reason: 'Sleep fell under 6 hours on three nights this week.',
    done: false,
  },
  {
    id: 's3',
    title: 'Message one friend you trust',
    reason: 'Social contact dropped compared with last week.',
    done: false,
  },
  {
    id: 's4',
    title: 'Book a talk with student support',
    reason: 'Stress signals stayed high for five days.',
    done: false,
  },
];

export default supportItems;
