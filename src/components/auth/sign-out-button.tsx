'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export function SignOutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function signOut() {
    setLoading(true);
    const { error } = await createClient().auth.signOut();
    setLoading(false);
    if (!error) {
      router.replace('/');
      router.refresh();
    }
  }

  return (
    <button type="button" onClick={signOut} disabled={loading} className="rounded-lg border border-[var(--line)] px-4 py-2 text-sm font-semibold disabled:opacity-60">
      {loading ? 'Déconnexion…' : 'Se déconnecter'}
    </button>
  );
}
