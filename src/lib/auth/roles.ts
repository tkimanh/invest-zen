/** Rôles métier persistés dans Supabase. L'autorisation réelle reste côté serveur et en RLS. */
export const APP_ROLES = ['member', 'admin', 'developer'] as const;

export type AppRole = (typeof APP_ROLES)[number];
