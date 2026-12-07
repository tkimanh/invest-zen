import Link from 'next/link';

export default function DashboardPage() {
  return <main className="mx-auto max-w-4xl px-6 py-20"><p className="text-xs font-bold tracking-widest text-[var(--purple)]">ESPACE MEMBRE</p><h1 className="mt-3 text-4xl font-extrabold">Ton tableau de bord</h1><p className="mt-4 text-[var(--muted)]">Structure préparée. Cette page sera protégée par authentification avant d’afficher des données personnelles.</p><Link className="mt-8 inline-block underline" href="/">Retour au site</Link></main>;
}
