'use client';

import Link from 'next/link';
import { useState, useSyncExternalStore } from 'react';
import {
  clearSavedScenarios,
  getSavedScenariosServerSnapshot,
  getSavedScenariosSnapshot,
  removeSavedScenario,
  subscribeToSavedScenarios,
} from '@/features/simulations/storage';

const euro = (amount: number) => new Intl.NumberFormat('fr-FR', {
  style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
}).format(amount);

function formatSavedDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) || !value.includes('T')
    ? value
    : new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(date);
}

export function SavedSimulations({ userId }: { userId: string }) {
  const subscribe = (onChange: () => void) => subscribeToSavedScenarios(userId, onChange);
  const getSnapshot = () => getSavedScenariosSnapshot(userId);
  const scenarios = useSyncExternalStore(subscribe, getSnapshot, getSavedScenariosServerSnapshot);
  const [storageError, setStorageError] = useState(false);

  function handleRemove(id: string) {
    try { removeSavedScenario(userId, id); setStorageError(false); }
    catch { setStorageError(true); }
  }

  function handleClear() {
    try { clearSavedScenarios(userId); setStorageError(false); }
    catch { setStorageError(true); }
  }

  return (
    <section className="mt-10" aria-labelledby="saved-simulations-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.2em] text-[var(--purple)]">TON SUIVI</p>
          <h2 id="saved-simulations-title" className="mt-2 text-2xl font-extrabold">Mes simulations</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">Retrouve ici les scénarios enregistrés depuis ce navigateur et associés à ton compte. Ils ne sont pas encore synchronisés entre tes appareils.</p>
        </div>
        {scenarios.length > 0 ? (
          <button type="button" onClick={handleClear} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold hover:bg-[#f7f7ff]">Tout supprimer</button>
        ) : null}
      </div>
      {storageError ? <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">Le navigateur n’a pas pu mettre à jour tes simulations. Réessaie ou vérifie ses paramètres de stockage.</p> : null}
      {scenarios.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-[var(--border)] bg-white p-8 text-center">
          <h3 className="text-lg font-bold">Aucune simulation enregistrée</h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[var(--muted)]">Fais varier les versements, la durée et les frais dans le simulateur, puis enregistre un scénario pour le retrouver ici.</p>
          <Link href="/#simulateur" className="mt-5 inline-flex rounded-full bg-[var(--purple)] px-5 py-3 text-sm font-semibold text-white hover:opacity-90">Créer une simulation</Link>
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {scenarios.map((scenario) => (
            <li key={scenario.id} className="rounded-2xl border border-[var(--border)] bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Enregistrée le {formatSavedDate(scenario.savedAt)}</p>
                  <p className="mt-2 text-2xl font-extrabold">{euro(scenario.finalValue)}</p>
                  <p className="text-sm text-[var(--muted)]">Capital final estimé</p>
                </div>
                <button type="button" onClick={() => handleRemove(scenario.id)} aria-label="Supprimer cette simulation" className="rounded-full px-3 py-2 text-sm font-semibold text-[var(--muted)] hover:bg-red-50 hover:text-red-700">Supprimer</button>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <div><dt className="text-[var(--muted)]">Départ</dt><dd className="mt-1 font-semibold">{euro(scenario.initial)}</dd></div>
                <div><dt className="text-[var(--muted)]">Versement mensuel</dt><dd className="mt-1 font-semibold">{euro(scenario.monthly)}</dd></div>
                <div><dt className="text-[var(--muted)]">Durée</dt><dd className="mt-1 font-semibold">{scenario.years} ans</dd></div>
                <div><dt className="text-[var(--muted)]">Hypothèse annuelle</dt><dd className="mt-1 font-semibold">{scenario.rate} %</dd></div>
                <div><dt className="text-[var(--muted)]">Frais annuels</dt><dd className="mt-1 font-semibold">{scenario.fees} %</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs leading-5 text-[var(--muted)]">Ces montants sont des projections mathématiques fondées sur tes hypothèses, pas des prévisions. Les performances réelles varient et peuvent être négatives.</p>
    </section>
  );
}
