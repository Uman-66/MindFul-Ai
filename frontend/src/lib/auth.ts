import { useSyncExternalStore } from 'react';
import {
  isAuthError,
  isAuthRetryableFetchError,
  isAuthWeakPasswordError,
} from '@supabase/supabase-js';
import type { User } from '@supabase/supabase-js';

import { supabase } from './supabase';

/**
 * The one place that knows how a person signs in.
 *
 * Uses Supabase Auth (`supabase.ts`). When Supabase env vars are missing
 * (`supabase === null`), it falls back to local browser storage so the app
 * never breaks.
 */

export type AuthUser = {
  name: string;
  email: string;
  /** ISO date and time of the sign-in. */
  signedInAt: string;
};

export type SignInInput = {
  email: string;
  password: string;
};

/** Legacy local storage key kept only for one-time cleanup and env-less fallback. */
const LEGACY_USER_KEY = 'mp.user';
const MIN_PASSWORD_LENGTH = 8;

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function clearLegacyUser(): void {
  try {
    storage()?.removeItem(LEGACY_USER_KEY);
  } catch {
    // Nothing to do when storage is blocked.
  }
}

function parseLocalUser(raw: string | null): AuthUser | null {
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

function readLocalUser(): AuthUser | null {
  return parseLocalUser(storage()?.getItem(LEGACY_USER_KEY) ?? null);
}

function toAuthUser(user: User | null | undefined): AuthUser | null {
  if (!user?.email) return null;
  const metaName =
    typeof user.user_metadata?.name === 'string' && user.user_metadata.name.trim()
      ? user.user_metadata.name.trim()
      : null;

  return {
    name: metaName ?? nameFromEmail(user.email),
    email: user.email,
    signedInAt: user.last_sign_in_at ?? user.created_at ?? new Date().toISOString(),
  };
}

function sameUser(a: AuthUser | null, b: AuthUser | null): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.email === b.email && a.name === b.name && a.signedInAt === b.signedInAt;
}

// When Supabase is active, drop any leftover mock `mp.user` immediately so no
// stale local user lingers in a half-signed-in state.
if (supabase) {
  clearLegacyUser();
}

// When `supabase` is null (no env vars), start from local storage as before.
let current: AuthUser | null = supabase ? null : readLocalUser();
let synced = false;
const listeners = new Set<() => void>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

function setCurrent(next: AuthUser | null): void {
  if (sameUser(current, next)) return;
  current = next;
  emit();
}

function ensureSupabaseSync(): void {
  if (!supabase || synced) return;
  synced = true;

  supabase.auth.onAuthStateChange((_event, session) => {
    setCurrent(toAuthUser(session?.user));
  });

  void getUser();
}

if (supabase) {
  ensureSupabaseSync();
}

/** `aisha.khan@student.edu` becomes `Aisha Khan`. */
export function nameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? '';
  const words = local
    .split(/[._+-]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase());

  return words.length > 0 ? words.join(' ') : 'You';
}

function readCredentials(
  emailOrInput: string | SignInInput,
  maybePassword?: string,
): { email: string; password: string } {
  if (typeof emailOrInput === 'string') {
    return { email: emailOrInput, password: maybePassword ?? '' };
  }
  return { email: emailOrInput.email, password: emailOrInput.password };
}

function mapSupabaseError(error: unknown, mode: 'signin' | 'signup'): Error {
  const fallback =
    mode === 'signup'
      ? 'We could not create your account right now. Try again in a moment.'
      : 'We could not sign you in right now. Try again in a moment.';

  if (isAuthRetryableFetchError(error)) {
    return new Error(
      'Could not reach the sign-in service. Check your connection and try again.',
    );
  }

  if (isAuthWeakPasswordError(error)) {
    return new Error(`Use a password of at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  const code = isAuthError(error) ? error.code : undefined;
  const status = isAuthError(error) ? error.status : undefined;
  const rawMessage = error instanceof Error ? error.message.toLowerCase() : '';

  if (
    error instanceof TypeError ||
    status === 0 ||
    code === 'request_timeout' ||
    /failed to fetch|network|load failed|fetch/.test(rawMessage)
  ) {
    return new Error(
      'Could not reach the sign-in service. Check your connection and try again.',
    );
  }

  if (
    code === 'user_already_exists' ||
    code === 'email_exists' ||
    code === 'identity_already_exists' ||
    /already registered|already exists/.test(rawMessage)
  ) {
    return new Error(
      'An account with that email already exists. Try signing in instead.',
    );
  }

  if (
    code === 'weak_password' ||
    (rawMessage.includes('password') &&
      /(at least|short|characters|length|weak)/.test(rawMessage))
  ) {
    return new Error(`Use a password of at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  if (
    code === 'invalid_credentials' ||
    code === 'user_not_found' ||
    /invalid login credentials|invalid credentials/.test(rawMessage)
  ) {
    return new Error('That email or password does not match.');
  }

  if (
    code === 'email_address_invalid' ||
    (code === 'validation_failed' && rawMessage.includes('email')) ||
    /invalid email|unable to validate email/.test(rawMessage)
  ) {
    return new Error('Enter a valid email address.');
  }

  if (code === 'email_not_confirmed' || rawMessage.includes('email not confirmed')) {
    return new Error('Confirm your email address first, then try signing in.');
  }

  if (
    code === 'over_request_rate_limit' ||
    code === 'over_email_send_rate_limit' ||
    status === 429 ||
    /rate limit|too many/.test(rawMessage)
  ) {
    return new Error('Too many attempts just now. Wait a moment and try again.');
  }

  return new Error(fallback);
}

function localAuthenticate(email: string, password: string): AuthUser {
  const clean = email.trim().toLowerCase();
  if (!clean) throw new Error('Enter your email address.');
  if (!password) throw new Error('Enter your password.');
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(`Use a password of at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  const user: AuthUser = {
    name: nameFromEmail(clean),
    email: clean,
    signedInAt: new Date().toISOString(),
  };

  try {
    storage()?.setItem(LEGACY_USER_KEY, JSON.stringify(user));
  } catch {
    // The sign-in still holds for this visit.
  }
  setCurrent(user);
  return user;
}

/** Sign in with email and password. */
export async function signIn(input: SignInInput): Promise<AuthUser>;
export async function signIn(email: string, password: string): Promise<AuthUser>;
export async function signIn(
  emailOrInput: string | SignInInput,
  maybePassword?: string,
): Promise<AuthUser> {
  const { email, password } = readCredentials(emailOrInput, maybePassword);
  const clean = email.trim().toLowerCase();
  if (!clean) throw new Error('Enter your email address.');
  if (!password) throw new Error('Enter your password.');

  // When `supabase` is null (no env vars), keep local sign-in so the app still works.
  if (!supabase) {
    return localAuthenticate(clean, password);
  }

  ensureSupabaseSync();
  let result;
  try {
    result = await supabase.auth.signInWithPassword({
      email: clean,
      password,
    });
  } catch (error) {
    throw mapSupabaseError(error, 'signin');
  }

  if (result.error) {
    throw mapSupabaseError(result.error, 'signin');
  }

  const user = toAuthUser(result.data.user);
  if (!user) {
    throw new Error('We could not sign you in right now. Try again in a moment.');
  }
  setCurrent(user);
  return user;
}

/** Create an account with email and password. */
export async function signUp(input: SignInInput): Promise<AuthUser>;
export async function signUp(email: string, password: string): Promise<AuthUser>;
export async function signUp(
  emailOrInput: string | SignInInput,
  maybePassword?: string,
): Promise<AuthUser> {
  const { email, password } = readCredentials(emailOrInput, maybePassword);
  const clean = email.trim().toLowerCase();
  if (!clean) throw new Error('Enter your email address.');
  if (!password) throw new Error('Enter your password.');
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(`Use a password of at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  // When `supabase` is null (no env vars), keep local sign-up so the app still works.
  if (!supabase) {
    return localAuthenticate(clean, password);
  }

  ensureSupabaseSync();
  let result;
  try {
    result = await supabase.auth.signUp({
      email: clean,
      password,
    });
  } catch (error) {
    throw mapSupabaseError(error, 'signup');
  }

  if (result.error) {
    throw mapSupabaseError(result.error, 'signup');
  }

  // Supabase returns an empty identities array when signUp hits an existing
  // address while email enumeration protection is active.
  if (
    result.data.user &&
    Array.isArray(result.data.user.identities) &&
    result.data.user.identities.length === 0
  ) {
    throw new Error(
      'An account with that email already exists. Try signing in instead.',
    );
  }

  const user = toAuthUser(result.data.user);
  if (!user || !result.data.session) {
    throw new Error('Check your email to confirm your account, then sign in.');
  }

  setCurrent(user);
  return user;
}

/** Sign out and clear the active session. */
export async function signOut(): Promise<void> {
  clearLegacyUser();

  // When `supabase` is null (no env vars), clearing local state is enough.
  if (!supabase) {
    setCurrent(null);
    return;
  }

  ensureSupabaseSync();
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      await supabase.auth.signOut({ scope: 'local' });
    }
  } catch {
    try {
      await supabase.auth.signOut({ scope: 'local' });
    } catch {
      // Clear in-memory state either way.
    }
  } finally {
    setCurrent(null);
  }
}

/** Read the signed-in user from Supabase, or null. */
export async function getUser(): Promise<AuthUser | null> {
  if (!supabase) {
    const local = readLocalUser();
    setCurrent(local);
    return local;
  }

  ensureSupabaseSync();
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      if (isAuthRetryableFetchError(error)) {
        const { data: sessionData } = await supabase.auth.getSession();
        const fallback = toAuthUser(sessionData.session?.user);
        setCurrent(fallback);
        return fallback;
      }
      setCurrent(null);
      return null;
    }
    const next = toAuthUser(data.user);
    setCurrent(next);
    return next;
  } catch {
    return current;
  }
}

function subscribe(listener: () => void): () => void {
  ensureSupabaseSync();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): AuthUser | null {
  return current;
}

/** Subscribe a component to the signed-in user via `getUser` and `onAuthStateChange`. */
export function useUser(): AuthUser | null {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
