/**
 * A simple keyword check for signs of self-harm or suicide.
 *
 * It is not a model and it is not a diagnosis. It looks for a short list of
 * plain phrases so the app can offer help. It never blocks the person and it
 * never decides anything for them. A miss is normal: most people who need help
 * write in words this list does not hold.
 */

/** Lowercase phrases. Matching ignores punctuation and spacing. */
const PHRASES = [
  'kill myself',
  'killing myself',
  'killed myself',
  'end my life',
  'ending my life',
  'end it all',
  'take my own life',
  'take my life',
  'want to die',
  'wants to die',
  'want to kill',
  'wish i was dead',
  'wish i were dead',
  'better off dead',
  'no reason to live',
  'nothing to live for',
  'dont want to live',
  'do not want to live',
  'tired of living',
  'suicide',
  'suicidal',
  'self harm',
  'hurt myself',
  'hurting myself',
  'cut myself',
  'cutting myself',
  'overdose',
] as const;

/** Lowercase, letters and spaces only, single spaces. */
function normalise(text: string): string {
  return ` ${text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z]+/g, ' ')
    .trim()} `;
}

/** True when the text holds one of the phrases above. */
export function hasSafetyConcern(text: string): boolean {
  if (!text.trim()) return false;
  const flat = normalise(text).replace(/\s+/g, ' ');
  return PHRASES.some((phrase) => flat.includes(` ${phrase} `));
}
