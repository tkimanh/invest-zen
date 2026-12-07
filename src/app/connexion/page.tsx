import Link from 'next/link';

export default function ConnexionPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7fc] px-5 py-12">
      <section className="w-full max-w-xl rounded-2xl border border-[var(--line)] bg-white p-8 shadow-sm">
        <Link href="/" className="text-xl font-extrabold">Invest<span className="text-[var(--purple)]">Zen</span></Link>
        <p className="mt-10 text-xs font-bold tracking-[.2em] text-[var(--purple)]">TON ESPACE INVESTZEN</p>
        <h1 className="mt-3 text-3xl font-extrabold">Connexion en préparation.</h1>
        <p className="mt-4 leading-7 text-[var(--muted)]">La page de connexion validée est conservée dans <code>reference/connexion.html</code>. Son intégration dans Next.js et la véritable authentification seront réalisées dans une prochaine étape.</p>
        <Link href="/" className="mt-8 inline-block rounded-lg bg-[var(--purple)] px-5 py-3 font-semibold text-white">Retour à l’accueil</Link>
      </section>
    </main>
  );
}
