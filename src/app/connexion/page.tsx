import Link from 'next/link';
import { AuthForm } from '@/components/auth/auth-form';

export default function ConnexionPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7fc] px-5 py-12">
      <section className="w-full max-w-xl rounded-2xl border border-[var(--line)] bg-white p-8 shadow-sm">
        <Link href="/" className="text-xl font-extrabold">Invest<span className="text-[var(--purple)]">Zen</span></Link>
        <p className="mt-10 text-xs font-bold tracking-[.2em] text-[var(--purple)]">TON ESPACE INVESTZEN</p>
        <h1 className="mt-3 text-3xl font-extrabold">Content de te retrouver.</h1>
        <p className="mt-3 leading-7 text-[var(--muted)]">Connecte-toi pour retrouver ton espace personnel, ou crée un compte pour commencer.</p>
        <div className="mt-8"><AuthForm /></div>
        <Link href="/" className="mt-8 inline-block text-sm font-semibold text-[var(--muted)] underline">Retour à l’accueil</Link>
      </section>
    </main>
  );
}
