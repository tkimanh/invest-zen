import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { publicEnv, isSupabasePublicConfigAvailable } from '@/lib/env/public';

export async function createClient() {
  if (!isSupabasePublicConfigAvailable) {
    throw new Error('La configuration publique Supabase est absente.');
  }

  const cookieStore = await cookies();

  return createServerClient(
    publicEnv.supabaseUrl,
    publicEnv.supabasePublishableKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Les Server Components ne peuvent pas écrire les cookies.
            // Le middleware renouvelle la session avant le rendu.
          }
        },
      },
    },
  );
}
