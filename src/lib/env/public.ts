/** Configuration publique uniquement : ces valeurs peuvent être exposées au navigateur. */
export const publicEnv = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  supabasePublishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '',
} as const;

export const isSupabasePublicConfigAvailable = Boolean(
  publicEnv.supabaseUrl && publicEnv.supabasePublishableKey,
);
