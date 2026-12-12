import { useSyncExternalStore } from 'react';

/**
 * The one place that knows how a person signs in.
 *
 * This version is local only: a user object goes into localStorage under
 * `mp.user` and nothing leaves the browser. Swapping in Supabase auth means
 * rewriting the four functions below (`signIn`, `signOut`, `getUser`, and the
 * snapshot helpers used by `useUser`) and nothing else in the app.
 */

export type AuthUser = {
  name: string;
  email: string;
  /** ISO date and time of the sign-in. */
  signedInAt: string;
};

/** Local storage key for the signed-in user. */
export const USER_KEY = 'mp.user';

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function parseUser(raw: string | null): AuthUser | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    const candidate = value as Partial<AuthUser>;
    if (typeof candidate.email !== 'string' || !candidate.email) return null;
    return {
      name: typeof candidate.name === 'string' && candidate.name ? candidate.name : 'You',
      email: candidate.email,
      signedInAt:
        typeof candidate.signedInAt === 'string'
          ? candidate.signedInAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function read(): AuthUser | null {
  return parseUser(storage()?.getItem(USER_KEY) ?? null);
}

let current: AuthUser | null = read();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

/** `aisha.khan@student.edu` becomes `Aisha Khan`. */
export function nameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? '';
  const words = local
    .split(/[._-]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase());

  return words.length > 0 ? words.join(' ') : 'You';
}

export type SignInInput = {
  email: string;
  password: string;
};

/**
 * Sign in. Local only for now: no password is checked or stored.
 * Replace the body with `supabase.auth.signInWithPassword` later.
 */
export async function signIn({ email, password }: SignInInput): Promise<AuthUser> {
  const clean = email.trim().toLowerCase();
  if (!clean) throw new Error('Enter your email address.');
  if (!password) throw new Error('Enter your password.');

  const user: AuthUser = {
    name: nameFromEmail(clean),
    email: clean,
    signedInAt: new Date().toISOString(),
  };

  const store = storage();
  try {
    store?.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    // The sign-in still holds for this visit.
  }
  current = user;
  emit();
  return user;
}

/** Sign out and forget the local user. */
export async function signOut(): Promise<void> {
  try {
    storage()?.removeItem(USER_KEY);
  } catch {
    // Nothing to do.
  }
  current = null;
  emit();
}

/** Read the signed-in user, or null. */
export async function getUser(): Promise<AuthUser | null> {
  current = read();
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): AuthUser | null {
  return current;
}

/** Subscribe a component to the signed-in user. */
export function useUser(): AuthUser | null {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
