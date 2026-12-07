import Link from 'next/link';

const tools = [
  { title: 'Simulateur', text: 'Comparer des scénarios hypothétiques, sans promesse de rendement.' },
  { title: 'Comprendre les ETF', text: 'Découvrir les indices, les frais, la diversification et les risques.' },
  { title: 'Glossaire', text: 'Retrouver des définitions accessibles, sans jargon inutile.' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-extrabold tracking-tight">Invest<span className="text-[var(--purple)]">Zen</span></Link>
        <nav className="flex items-center gap-5 text-sm text-[var(--muted)]">
          <a href="#outils">Les outils</a>
          <Link href="/connexion">Connexion</Link>
        </nav>
      </header>
      <section className="bg-[#f7f7ff] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold tracking-[.2em] text-[var(--purple)]">LA FINANCE, ENFIN LISIBLE</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">Investir devrait être <span className="text-[var(--purple)]">plus simple.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">Comprends le PEA, compare les ETF et simule tes scénarios. Des outils clairs pour apprendre à investir, sans jargon inutile.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a className="rounded-lg bg-[var(--purple)] px-5 py-3 font-semibold text-white" href="#outils">Découvrir les outils</a>
            <Link className="rounded-lg border border-[var(--line)] bg-white px-5 py-3 font-semibold" href="/connexion">Créer mon accès</Link>
          </div>
        </div>
      </section>
      <section id="outils" className="mx-auto grid max-w-6xl gap-5 px-6 py-20 md:grid-cols-3">
        {tools.map((tool, index) => <article key={tool.title} className="rounded-2xl border border-[var(--line)] p-7"><p className="text-xs font-bold text-[var(--purple)]">0{index + 1}</p><h2 className="mt-4 text-xl font-bold">{tool.title}</h2><p className="mt-3 leading-7 text-[var(--muted)]">{tool.text}</p></article>)}
      </section>
      <footer className="border-t border-[var(--line)] px-6 py-8 text-center text-xs leading-6 text-[var(--muted)]">InvestZen est un projet pédagogique indépendant. Les contenus ne constituent pas un conseil en investissement. Investir comporte un risque de perte en capital.</footer>
    </main>
  );
}
