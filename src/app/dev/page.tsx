import { redirect } from 'next/navigation';
import Link from 'next/link';
import { requireRole } from '@/lib/auth/require-role';
import { SignOutButton } from '@/components/auth/sign-out-button';

export const dynamic = 'force-dynamic';

export default async function DevPage() {
  const profile = await requireRole(['developer', 'admin']);
  if (profile.role !== 'developer' && profile.role !== 'admin') redirect('/dashboard');

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="flex items-center justify-between gap-4">
        <Link href="/" className="text-2xl font-extrabold">Invest<span className="text-[var(--purple)]">Zen</span></Link>
        <SignOutButton />
      </header>
      <section className="mt-16">
        <p className="text-xs font-bold tracking-widest text-[var(--purple)]">OUTILS TECHNIQUES</p>
        <h1 className="mt-3 text-4xl font-extrabold">Espace développeur</h1>
        <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">Accès réservé aux comptes développeur et administrateur. Les outils de maintenance seront ajoutés ici.</p>
      </section>
    </main>
  );
}
