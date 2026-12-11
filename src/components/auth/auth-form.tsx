'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type Mode = 'signin' | 'signup' | 'forgot';

function getAuthErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return 'Une erreur est survenue. Réessaie dans quelques instants.';
  }

  const normalizedMessage = error.message.toLowerCase();

  if (
    normalizedMessage.includes('invalid login credentials') ||
    normalizedMessage.includes('invalid_credentials')
  ) {
    return 'Adresse e-mail ou mot de passe incorrect. Vérifie tes identifiants ou crée un compte.';
  }

  if (error.name === 'TypeError' && normalizedMessage.includes('fetch')) {
    return 'Le service de connexion est momentanément inaccessible. Vérifie ta connexion internet et réessaie dans quelques instants.';
  }

  if (normalizedMessage.includes('email not confirmed')) {
    return 'Ton adresse e-mail n’est pas encore confirmée. Consulte le message de confirmation reçu par e-mail.';
  }

  return error.message || 'Une erreur est survenue. Réessaie dans quelques instants.';
}

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    setError('');
    setMessage('');
    setPassword('');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const supabase = createClient();

      if (mode === 'forgot') {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: `${window.location.origin}/auth/callback?next=/mot-de-passe-oublie/nouveau`,
          },
        );
        if (resetError) throw resetError;

        setMessage('Si un compte correspond à cette adresse, un e-mail de réinitialisation vient de lui être envoyé. Pense à vérifier tes courriers indésirables.');
        return;
      }

      if (mode === 'signin') {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) throw signInError;
        router.replace('/dashboard');
        router.refresh();
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { display_name: displayName.trim() },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (signUpError) throw signUpError;

      if (data.session) {
        router.replace('/dashboard');
        router.refresh();
        return;
      }

      setMessage('Compte créé. Consulte ta boîte mail pour confirmer ton adresse avant de te connecter.');
    } catch (caughtError) {
      setError(getAuthErrorMessage(caughtError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {mode !== 'forgot' ? (
        <div className="mb-6 grid grid-cols-2 rounded-xl bg-[#f5f4fa] p-1 text-sm font-semibold">
          <button type="button" onClick={() => changeMode('signin')} className={`rounded-lg px-3 py-2.5 ${mode === 'signin' ? 'bg-white shadow-sm' : 'text-[var(--muted)]'}`}>Connexion</button>
          <button type="button" onClick={() => changeMode('signup')} className={`rounded-lg px-3 py-2.5 ${mode === 'signup' ? 'bg-white shadow-sm' : 'text-[var(--muted)]'}`}>Créer un compte</button>
        </div>
      ) : (
        <div className="mb-6">
          <h2 className="text-xl font-bold">Mot de passe oublié ?</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Indique l’adresse e-mail associée à ton compte. Nous t’enverrons un lien pour choisir un nouveau mot de passe.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'signup' && (
          <label className="block text-sm font-semibold">
            Prénom ou pseudo <span className="font-normal text-[var(--muted)]">(facultatif)</span>
            <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} maxLength={80} autoComplete="nickname" className="mt-2 w-full rounded-xl border border-[var(--line)] px-4 py-3 font-normal outline-none focus:border-[var(--purple)]" />
          </label>
        )}
        <label className="block text-sm font-semibold">
          Adresse e-mail
          <input type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-[var(--line)] px-4 py-3 font-normal outline-none focus:border-[var(--purple)]" />
        </label>
        {mode !== 'forgot' && (
          <label className="block text-sm font-semibold">
            Mot de passe
            <input type="password" required minLength={8} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-[var(--line)] px-4 py-3 font-normal outline-none focus:border-[var(--purple)]" />
            {mode === 'signup' && <span className="mt-1 block text-xs font-normal text-[var(--muted)]">8 caractères minimum.</span>}
          </label>
        )}

        {mode === 'signin' && (
          <div className="-mt-1 text-right">
            <button type="button" onClick={() => changeMode('forgot')} className="text-sm font-semibold text-[var(--purple)] underline underline-offset-2">Mot de passe oublié ?</button>
          </div>
        )}

        {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">{message}</p>}

        <button type="submit" disabled={loading} className="w-full rounded-xl bg-[var(--purple)] px-5 py-3.5 font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? 'Patiente un instant…' : mode === 'signin' ? 'Me connecter' : mode === 'signup' ? 'Créer mon compte' : 'Envoyer le lien de réinitialisation'}
        </button>
      </form>

      {mode === 'forgot' && (
        <button type="button" onClick={() => changeMode('signin')} className="mt-5 text-sm font-semibold text-[var(--muted)] underline underline-offset-2">Retour à la connexion</button>
      )}
    </div>
  );
}
