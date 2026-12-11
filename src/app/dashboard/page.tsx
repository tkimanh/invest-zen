import Link from 'next/link';
import { requireRole } from '@/lib/auth/require-role';
import { SignOutButton } from '@/components/auth/sign-out-button';
import { SavedSimulations } from '@/components/simulations/saved-simulations';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const profile = await requireRole(['member', 'admin', 'developer']);

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-2xl font-extrabold">Invest<span className="text-[var(--purple)]">Zen</span></Link>
        <SignOutButton />
      </header>
      <section className="mt-16 rounded-3xl bg-[#f7f7ff] p-8 md:p-12">
        <p className="text-xs font-bold tracking-[.2em] text-[var(--purple)]">ESPACE MEMBRE</p>
        <h1 className="mt-4 text-4xl font-extrabold">Bienvenue{profile.display_name ? `, ${profile.display_name}` : ''}.</h1>
        <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">Ton espace personnel InvestZen est prêt. Les prochains outils et ton suivi d’apprentissage viendront s’y ajouter.</p>
        <p className="mt-6 text-sm text-[var(--muted)]">Ton rôle : <span className="font-semibold text-[var(--foreground)]">{profile.role}</span></p>
      </section>
      <SavedSimulations userId={profile.id} />
    </main>
  );
}
