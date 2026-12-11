'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { saveSimulationScenario } from '@/features/simulations/storage';
import { createClient } from '@/lib/supabase/client';

const glossary = [
  { term: 'ETF', definition: 'Un fonds coté en bourse qui cherche généralement à suivre un indice.' },
  { term: 'PEA', definition: 'Une enveloppe fiscale française permettant, sous conditions, d’investir dans certains titres et fonds.' },
  { term: 'Indice', definition: 'Un indicateur qui mesure l’évolution d’un ensemble de valeurs selon des règles définies.' },
  { term: 'Volatilité', definition: 'L’ampleur des variations d’un prix, à la hausse comme à la baisse.' },
  { term: 'DCA', definition: 'Investir une somme à intervalles réguliers. Cela ne garantit ni gain ni protection contre les pertes.' },
  { term: 'TER', definition: 'Indicateur des frais récurrents d’un fonds ; il ne représente pas nécessairement tous les coûts.' },
  { term: 'Réplication', definition: 'Méthode utilisée par un ETF pour suivre son indice : physique ou synthétique.' },
  { term: 'Capitalisation', definition: 'Dans un fonds capitalisant, les revenus sont réinvestis plutôt que distribués.' },
  { term: 'Diversification', definition: 'Répartir ses investissements pour réduire certains risques sans les supprimer.' },
];

const euro = (amount: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);

export default function HomePage() {
  const [initial, setInitial] = useState(1000);
  const [monthly, setMonthly] = useState(100);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(5);
  const [fees, setFees] = useState(0.3);
  const [search, setSearch] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  const simulation = useMemo(() => {
    const safeInitial = Math.max(0, initial || 0);
    const safeMonthly = Math.max(0, monthly || 0);
    const annualNet = (1 + rate / 100) * (1 - fees / 100);
    const monthlyRate = Math.pow(Math.max(0.000001, annualNet), 1 / 12) - 1;
    let balance = safeInitial;

    for (let month = 0; month < years * 12; month += 1) {
      balance = balance * (1 + monthlyRate) + safeMonthly;
    }

    const paid = safeInitial + safeMonthly * years * 12;
    return { balance, paid, difference: balance - paid };
  }, [initial, monthly, years, rate, fees]);

  const filteredGlossary = glossary.filter((item) =>
    (item.term + ' ' + item.definition).toLocaleLowerCase('fr').includes(search.toLocaleLowerCase('fr')),
  );

  async function saveScenario() {
    try {
      // Si aucune session n'est disponible, le scénario reste dans l'espace anonyme.
      // Les données anonymes ne sont jamais attribuées automatiquement à un compte.
      let userId = 'anonymous';
      try {
        const { data, error } = await createClient().auth.getUser();
        if (!error && data.user) userId = data.user.id;
      } catch {
        // La sauvegarde anonyme reste possible si Supabase n'est pas configuré.
      }
      const count = saveSimulationScenario(userId, { initial, monthly, years, rate, fees, finalValue: Math.round(simulation.balance) });
      setSavedMessage(count === null
        ? 'Impossible d’enregistrer ce scénario dans le navigateur.'
        : 'Scénario enregistré sur cet appareil (' + count + '/10).');
    } catch {
      setSavedMessage('Impossible d’enregistrer ce scénario dans le navigateur.');
    }
  }

  return (
    <main>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link className="brand" href="/">Invest<span>Zen</span></Link>
          <nav className="main-nav" aria-label="Navigation principale">
            <a href="#outils">Outils</a>
            <a href="#etf">ETF</a>
            <a href="#glossaire">Glossaire</a>
            <a href="#offres">Offres</a>
          </nav>
          <Link className="button button-small" href="/connexion">Se connecter ↗</Link>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">LA FINANCE, ENFIN LISIBLE</p>
            <h1>Investir devrait être <em>plus simple.</em></h1>
            <p className="lead">Comprends le PEA, compare les ETF et simule tes scénarios. Des outils clairs pour apprendre à investir, sans jargon inutile.</p>
            <div className="hero-actions">
              <a className="button" href="#simulateur">Lancer une simulation →</a>
              <a className="text-link" href="#outils">Découvrir les outils ↓</a>
            </div>
          </div>
          <div className="preview-card" aria-label="Exemple de simulation illustrative">
            <p className="preview-label">APERÇU DE SIMULATION · EXEMPLE</p>
            <p className="preview-caption">Capital théorique à {years} ans</p>
            <strong>{euro(simulation.balance)}</strong>
            <span className="mint-text">Scénario illustratif · non garanti</span>
            <div className="chart-bars" aria-hidden="true">
              {[25, 34, 42, 50, 65, 75, 92].map((height, index) => <i key={index} style={{ height: height + '%' }} />)}
            </div>
            <div className="chart-labels"><span>Départ</span><span>Projection</span></div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="stats-row">
          <div><strong>100 %</strong><span>pédagogique</span></div>
          <div><strong>0 €</strong><span>pour commencer</span></div>
          <div><strong>À ton rythme</strong><span>sans promesse de rendement</span></div>
        </div>
      </div>

      <section className="section" id="outils">
        <div className="wrap">
          <div className="section-heading">
            <div><p className="eyebrow">TA BOÎTE À OUTILS</p><h2>Moins de jargon.<br /><em>Plus de clarté.</em></h2></div>
            <p>Les premières réponses aux questions que tout débutant se pose avant de placer son argent.</p>
          </div>
          <div className="tool-grid">
            <article className="tool-card featured-card"><span className="card-number">01 · PROJECTION</span><h3>Simulateur d’investissement</h3><p>Visualise l’effet des versements, de la durée et des frais sur des scénarios hypothétiques.</p><a className="text-link" href="#simulateur">Tester l’outil →</a></article>
            <article className="tool-card"><span className="card-number">02 · COMPARAISON</span><h3>Comprendre les ETF</h3><p>Découvre les indices, les frais, la réplication et les risques à examiner.</p><a className="text-link" href="#etf">Voir le comparatif →</a></article>
            <article className="tool-card"><span className="card-number">03 · DÉCODAGE</span><h3>Le glossaire sans jargon</h3><p>Des définitions accessibles pour apprendre à parler le langage de la bourse.</p><a className="text-link" href="#glossaire">Décoder un terme →</a></article>
          </div>
        </div>
      </section>

      <section className="simulation-section" id="simulateur">
        <div className="wrap simulation-grid">
          <div className="simulation-intro">
            <p className="eyebrow">OUTIL GRATUIT · 01</p>
            <h2>Et si tu visualisais <em>ton scénario ?</em></h2>
            <p>Un scénario est une hypothèse : choisis un montant de départ, des versements, une durée et des paramètres estimés pour voir comment ton capital pourrait évoluer. Modifie-les pour comparer plusieurs possibilités. Les marchés ne progressent pas de façon régulière.</p>
            <p className="risk-note">ⓘ Une simulation n’est ni une prévision, ni une recommandation. Le capital peut baisser.</p>
          </div>
          <div className="simulator-card">
            <p className="eyebrow">SIMULATEUR PEA / ETF</p>
            <h3>Construis ton scénario</h3>
            <div className="sim-fields">
              <div className="field"><label htmlFor="initial">Capital de départ (€)</label><input id="initial" type="number" min="0" value={initial} onChange={(event) => setInitial(Number(event.target.value))} /></div>
              <div className="field"><label htmlFor="monthly">Versement mensuel (€)</label><input id="monthly" type="number" min="0" value={monthly} onChange={(event) => setMonthly(Number(event.target.value))} /></div>
              <div className="field"><label htmlFor="years">Durée <output>{years} ans</output></label><input id="years" type="range" min="1" max="30" value={years} onChange={(event) => setYears(Number(event.target.value))} /></div>
              <div className="field"><label htmlFor="rate">Rendement annuel hypothétique <output>{rate.toLocaleString('fr-FR')} %</output></label><input id="rate" type="range" min="-5" max="10" step="0.5" value={rate} onChange={(event) => setRate(Number(event.target.value))} /></div>
              <div className="field"><label htmlFor="fees">Frais annuels estimés <output>{fees.toLocaleString('fr-FR')} %</output></label><input id="fees" type="range" min="0" max="2" step="0.1" value={fees} onChange={(event) => setFees(Number(event.target.value))} /></div>
            </div>
            <div className="result-panel">
              <span className="result-label">Capital final théorique</span>
              <strong className="result-total">{euro(simulation.balance)}</strong>
              <div className="result-details">
                <div><span>Total versé</span><b>{euro(simulation.paid)}</b></div>
                <div><span>Écart théorique</span><b>{simulation.difference >= 0 ? '+' : ''}{euro(simulation.difference)}</b></div>
              </div>
              <button className="button save-button" type="button" onClick={saveScenario}>Enregistrer ce scénario ＋</button>
              <p className="save-feedback" role="status">{savedMessage}</p>
            </div>
            <p className="fine-print">Calcul simplifié à rendement constant, frais annuels approximés. Hors fiscalité, inflation, frais ponctuels et variations réelles des marchés. Ce résultat n’est pas une prévision.</p>
          </div>
        </div>
      </section>

      <section className="section" id="etf">
        <div className="wrap">
          <div className="section-heading">
            <div><p className="eyebrow">COMPARER POUR COMPRENDRE</p><h2>Un ETF, ce n’est pas<br /><em>juste un code en Bourse.</em></h2></div>
            <p>Un ETF peut regrouper des centaines d’entreprises en un seul placement. Voici quelques indices à connaître. Ce tableau est pédagogique et ne compare pas des fonds précis.</p>
          </div>
          <div className="table-scroll">
            <table><thead><tr><th>Indice</th><th>Exposition</th><th>À comprendre</th><th>Risque principal</th></tr></thead>
              <tbody>
                <tr><td><strong>MSCI World</strong></td><td>Actions des pays développés</td><td>Diversification et poids des États-Unis</td><td>Risque actions et concentration</td></tr>
                <tr><td><strong>S&amp;P 500</strong></td><td>Grandes sociétés américaines</td><td>Exposition à un seul marché national</td><td>Concentration géographique</td></tr>
                <tr><td><strong>MSCI Emerging Markets</strong></td><td>Pays émergents</td><td>Devises, gouvernance, volatilité</td><td>Risque pays et change</td></tr>
              </tbody>
            </table>
          </div>
          <p className="fine-print light-note">L’éligibilité PEA, les frais, la réplication et les performances dépendent de chaque ETF. Vérifie toujours le document d’informations clés (DIC) et le prospectus.</p>
        </div>
      </section>

      <section className="section" id="glossaire">
        <div className="wrap">
          <div className="section-heading">
            <div><p className="eyebrow">LE MINI-GLOSSAIRE</p><h2>La finance parle.<br /><em>On traduit.</em></h2></div>
            <p>Recherche un mot et découvre une explication accessible.</p>
          </div>
          <label className="sr-only" htmlFor="glossary-search">Rechercher un terme</label>
          <input className="glossary-search" id="glossary-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher : ETF, volatilité, PEA…" />
          <div className="glossary-grid">
            {filteredGlossary.length > 0 ? filteredGlossary.map((item) => <article className="glossary-card" key={item.term}><h3>{item.term}</h3><p>{item.definition}</p></article>) : <p>Aucun terme trouvé.</p>}
          </div>
        </div>
      </section>

      <section className="pricing-section" id="offres">
        <div className="wrap pricing-wrap">
          <p className="eyebrow">SIMPLE ET TRANSPARENT</p>
          <h2>Tu commences <em>gratuitement.</em></h2>
          <p className="pricing-lead">Le socle pédagogique reste accessible. Les fonctions avancées sont à l’étude.</p>
          <div className="pricing-grid">
            <article className="price-card"><p className="eyebrow">POUR DÉCOUVRIR</p><h3>Essentiel</h3><strong>0 €</strong><ul><li>Simulateur de scénarios</li><li>Glossaire pédagogique</li><li>Comparaison d’indices</li><li>Parcours débutant</li></ul><Link className="button price-button" href="/connexion">Créer mon accès gratuit</Link></article>
            <article className="price-card premium-card"><p className="eyebrow">À VENIR</p><h3>InvestZen Plus</h3><strong>5,90 € <small>/ mois envisagés</small></strong><ul><li>Historique avancé des simulations</li><li>Suivi manuel de portefeuille</li><li>Comparaisons ETF enrichies</li><li>Outils pédagogiques avancés</li></ul><Link className="button price-button" href="/connexion">Découvrir InvestZen Plus</Link></article>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <Link className="brand" href="/">Invest<span>Zen</span></Link>
        <p>InvestZen est un projet pédagogique indépendant. Les contenus ne constituent pas un conseil en investissement, une recommandation personnalisée ou une incitation à acheter ou vendre un instrument financier. Les investissements présentent un risque de perte en capital.</p>
        <span>© 2026 InvestZen · Prototype MVP</span>
      </footer>
    </main>
  );
}
