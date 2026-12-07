import 'server-only';

/**
 * Secrets disponibles uniquement dans le code exécuté côté serveur.
 * Ne jamais importer ce module depuis un composant client.
 */
export const serverEnv = {
  supabaseSecretKey: process.env.SUPABASE_SECRET_KEY ?? '',
  stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? '',
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? '',
} as const;
