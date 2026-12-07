'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';

type FormMode = 'login' | 'signup';

export default function ConnexionPage() {
  const [mode, setMode] = useState<FormMode>('login');
  const [message, setMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      mode === 'login'
        ? 'La connexion sera disponible lorsque le système de comptes sécurisé sera installé.'
        : 'La création de compte sera activée lors de la mise en place du backend.',
    );
  }

  return (
    <main className="auth-page">
      <header className="auth-header">
        <div className="auth-header-inner">
          <Link className="brand" href="/">Invest<span>Zen</span></Link>
          <Link className="back-link" href="/">← Retour au site</Link>
        </div>
      </header>

      <div className="auth-main">
        <div className="auth-intro">
          <p className="eyebrow">TON ESPACE INVESTZEN</p>
          <h1>Content de te retrouver.</h1>
          <p>Connecte-toi pour retrouver ton espace et avancer à ton rythme.</p>
        </div>

        <div className="auth-layout">
          <section className="auth-panel" aria-label="Formulaire de connexion">
            <div className="auth-tabs" role="tablist" aria-label="Type de formulaire">
              <button className={mode === 'login' ? 'auth-tab active' : 'auth-tab'} type="button" role="tab" aria-selected={mode === 'login'} onClick={() => { setMode('login'); setMessage(''); }}>Connexion</button>
              <button className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'} type="button" role="tab" aria-selected={mode === 'signup'} onClick={() => { setMode('signup'); setMessage(''); }}>Créer un compte</button>
            </div>

            <h2>{mode === 'signup' ? 'Créer mon compte' : 'Se connecter'}</h2>
            <p className="auth-hint">{mode === 'signup' ? 'Quelques informations pour préparer ton espace InvestZen.' : 'Accède à ton espace InvestZen avec tes identifiants.'}</p>

            <form onSubmit={handleSubmit}>
              {mode === 'signup' && <div className="auth-field"><label htmlFor="name">Ton prénom</label><input id="name" name="name" autoComplete="given-name" placeholder="Ex. Camille" required /></div>}
              <div className="auth-field"><label htmlFor="email">Adresse e-mail</label><input id="email" name="email" type="email" autoComplete="email" placeholder="toi@exemple.fr" required /></div>
              <div className="auth-field"><label htmlFor="password">Mot de passe</label><input id="password" name="password" type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength={8} placeholder="8 caractères minimum" required /></div>
              {mode === 'login' && <button className="forgot-link" type="button" onClick={() => setMessage('La réinitialisation du mot de passe sera disponible après la mise en place de l’authentification.')}>Mot de passe oublié ?</button>}
              <button className="button auth-submit" type="submit">{mode === 'signup' ? 'Créer mon compte →' : 'Me connecter →'}</button>
            </form>

            <div className="auth-separator">OU POUR DÉCOUVRIR</div>
            <button className="demo-button" type="button" onClick={() => setMessage('L’accès gratuit sera activé après la création du système de comptes. Pour le moment, tu peux utiliser les outils publics depuis la page d’accueil.')}>Continuer avec l’accès gratuit</button>
            {message && <p className="auth-message" role="status" aria-live="polite">{message}</p>}
            <p className="auth-notice">Prototype de démonstration : aucun compte n’est créé et aucune donnée n’est envoyée ou enregistrée. L’authentification sécurisée sera ajoutée avec le backend.</p>
          </section>

          <aside className="auth-side">
            <div>
              <p className="eyebrow">INVESTIR AVEC CLARTÉ</p>
              <h2>Comprendre avant d’investir.</h2>
              <p>Un espace pensé pour apprendre les bases, tester des hypothèses et prendre le temps de comprendre les placements.</p>
              <ul><li>Des explications sans jargon inutile</li><li>Des outils pour apprendre à ton rythme</li><li>Une approche transparente sur les risques</li></ul>
            </div>
            <div className="auth-offer"><strong>Commence gratuitement.</strong><span>Et découvre les outils essentiels d’InvestZen.</span><Link href="/#offres">Comparer les offres sur le site ↗</Link></div>
          </aside>
        </div>
      </div>
      <footer className="auth-footer">© 2026 InvestZen · Prototype MVP · Les contenus ne constituent pas un conseil en investissement.</footer>
    </main>
  );
}
