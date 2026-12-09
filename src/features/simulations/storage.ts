export type SavedScenario = {
  id: string;
  initial: number;
  monthly: number;
  years: number;
  rate: number;
  fees: number;
  finalValue: number;
  savedAt: string;
};

export type NewScenario = Omit<SavedScenario, 'id' | 'savedAt'>;

const STORAGE_KEY = 'investzen-scenarios:v1';
const LEGACY_STORAGE_KEY = 'investzen-scenarios';
const MAX_SCENARIOS = 10;
const EMPTY_SCENARIOS: SavedScenario[] = [];
let cachedRaw: string | null = null;
let cachedScenarios: SavedScenario[] = EMPTY_SCENARIOS;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseScenarios(raw: string): SavedScenario[] {
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) return [];

  return parsed.flatMap((entry, index): SavedScenario[] => {
    if (!isRecord(entry)) return [];
    const fields = ['initial', 'monthly', 'years', 'rate', 'fees', 'finalValue'] as const;
    if (fields.some((field) => typeof entry[field] !== 'number' || !Number.isFinite(entry[field]))) return [];
    const savedAt = typeof entry.savedAt === 'string' ? entry.savedAt : new Date().toISOString();
    return [{
      id: typeof entry.id === 'string' ? entry.id : `legacy-${index}-${savedAt}`,
      initial: entry.initial as number,
      monthly: entry.monthly as number,
      years: entry.years as number,
      rate: entry.rate as number,
      fees: entry.fees as number,
      finalValue: entry.finalValue as number,
      savedAt,
    }];
  }).slice(0, MAX_SCENARIOS);
}

export function readSavedScenarios(): SavedScenario[] {
  try {
    const current = window.localStorage.getItem(STORAGE_KEY);
    if (current !== null) return parseScenarios(current);
    const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy === null) return [];
    const migrated = parseScenarios(legacy);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    return migrated;
  } catch {
    return [];
  }
}

export function saveSimulationScenario(scenario: NewScenario): number | null {
  try {
    const next = [{ ...scenario, id: window.crypto.randomUUID(), savedAt: new Date().toISOString() }, ...readSavedScenarios()].slice(0, MAX_SCENARIOS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('investzen-scenarios-change'));
    return next.length;
  } catch {
    return null;
  }
}

export function removeSavedScenario(id: string): SavedScenario[] {
  const next = readSavedScenarios().filter((scenario) => scenario.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event('investzen-scenarios-change'));
  return next;
}

export function clearSavedScenarios(): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  window.localStorage.removeItem(LEGACY_STORAGE_KEY);
  window.dispatchEvent(new Event('investzen-scenarios-change'));
}

export function subscribeToSavedScenarios(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener('investzen-scenarios-change', onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener('investzen-scenarios-change', onChange);
  };
}

export function getSavedScenariosSnapshot(): SavedScenario[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY) ?? '[]';
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedScenarios = readSavedScenarios();
    }
    return cachedScenarios;
  } catch {
    return EMPTY_SCENARIOS;
  }
}

export function getSavedScenariosServerSnapshot(): null {
  return null;
}
