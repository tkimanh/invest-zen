import 'server-only';

/** Secrets disponibles uniquement dans le code exécuté côté serveur. */
export const serverEnv = {
  stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? '',
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? '',
} as const;
