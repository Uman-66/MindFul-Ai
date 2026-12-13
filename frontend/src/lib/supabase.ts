import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

function buildClient(): SupabaseClient | null {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim();
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    return null;
  }

  try {
    return createClient(url, anonKey);
  } catch {
    return null;
  }
}

/**
 * Single Supabase client for the browser, or `null` when env vars are missing
 * so the app can still start without throwing.
 */
export const supabase: SupabaseClient | null = buildClient();
