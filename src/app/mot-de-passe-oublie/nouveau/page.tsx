'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function NewPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');

    if (password !== confirmation) {
      setError('Les deux mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;

      setMessage('Ton mot de passe a bien été modifié. Tu peux maintenant te connecter avec ce nouveau mot de passe.');
      setPassword('');
      setConfirmation('');
    } catch (caughtError) {
      const detail = caughtError instanceof Error ? caughtError.message.toLowerCase() : '';
      if (detail.includes('session') || detail.includes('token') || detail.includes('expired')) {
        setError('Ce lien de réinitialisation est invalide ou a expiré. Demande un nouveau lien depuis la page de connexion.');
      } else {
        setError(caughtError instanceof Error ? caughtError.message : 'Impossible de modifier le mot de passe. Réessaie.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7fc] px-5 py-12">
      <section className="w-full max-w-xl rounded-2xl border border-[var(--line)] bg-white p-8 shadow-sm">
        <Link href="/" className="text-xl font-extrabold">Invest<span className="text-[var(--purple)]">Zen</span></Link>
        <p className="mt-10 text-xs font-bold tracking-[.2em] text-[var(--purple)]">SÉCURITÉ DU COMPTE</p>
        <h1 className="mt-3 text-3xl font-extrabold">Choisir un nouveau mot de passe</h1>
        <p className="mt-3 leading-7 text-[var(--muted)]">Choisis un mot de passe d’au moins 8 caractères pour sécuriser ton compte.</p>

        {message ? (
          <div className="mt-8 space-y-5">
            <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">{message}</p>
            <Link href="/connexion" className="inline-flex w-full justify-center rounded-xl bg-[var(--purple)] px-5 py-3.5 font-semibold text-white">Aller à la connexion</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <label className="block text-sm font-semibold">
              Nouveau mot de passe
              <input type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-[var(--line)] px-4 py-3 font-normal outline-none focus:border-[var(--purple)]" />
            </label>
            <label className="block text-sm font-semibold">
              Confirmer le mot de passe
              <input type="password" required minLength={8} autoComplete="new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} className="mt-2 w-full rounded-xl border border-[var(--line)] px-4 py-3 font-normal outline-none focus:border-[var(--purple)]" />
            </label>
            {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={loading} className="w-full rounded-xl bg-[var(--purple)] px-5 py-3.5 font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? 'Enregistrement…' : 'Enregistrer mon nouveau mot de passe'}
            </button>
          </form>
        )}
        {!message && <Link href="/connexion" className="mt-8 inline-block text-sm font-semibold text-[var(--muted)] underline">Retour à la connexion</Link>}
      </section>
    </main>
  );
}
