import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import { publicEnv, isSupabasePublicConfigAvailable } from '@/lib/env/public';

let browserClient: SupabaseClient | undefined;

export function createClient(): SupabaseClient {
  if (!isSupabasePublicConfigAvailable) {
    throw new Error('La configuration publique Supabase est absente.');
  }

  browserClient ??= createBrowserClient(
    publicEnv.supabaseUrl,
    publicEnv.supabasePublishableKey,
  );

  return browserClient;
}
