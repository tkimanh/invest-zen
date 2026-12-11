import 'server-only';
import { redirect } from 'next/navigation';
import type { AppRole } from '@/lib/auth/roles';
import { createClient } from '@/lib/supabase/server';

export async function requireRole(allowedRoles: readonly AppRole[]) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (error || typeof userId !== 'string') {
    redirect('/connexion');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, role, display_name')
    .eq('id', userId)
    .maybeSingle();

  if (profileError || !profile) {
    redirect('/connexion?erreur=profil');
  }

  if (!allowedRoles.includes(profile.role as AppRole)) {
    redirect('/dashboard');
  }

  return profile as { id: string; role: AppRole; display_name: string | null };
}
