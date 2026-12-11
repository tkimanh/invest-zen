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

const STORAGE_PREFIX = 'investzen-scenarios:v2:';
const LEGACY_STORAGE_KEY = 'investzen-scenarios';
const PREVIOUS_STORAGE_KEY = 'investzen-scenarios:v1';
const ANONYMOUS_USER = 'anonymous';
const MAX_SCENARIOS = 10;
const EMPTY_SCENARIOS: SavedScenario[] = [];
const cachedRawByKey = new Map<string, string>();
const cachedScenariosByKey = new Map<string, SavedScenario[]>();

function storageKey(userId: string) {
  return STORAGE_PREFIX + encodeURIComponent(userId);
}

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

/**
 * Les anciennes clés n'étaient pas associées à un compte.
 * Par sécurité, elles sont migrées uniquement vers l'espace anonyme :
 * elles ne sont jamais attribuées automatiquement au compte qui se connecte.
 */
function migrateLegacyAnonymousData(): string | null {
  const existing = window.localStorage.getItem(storageKey(ANONYMOUS_USER));
  if (existing !== null) return existing;

  const legacy = window.localStorage.getItem(PREVIOUS_STORAGE_KEY)
    ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
  if (legacy === null) return null;

  const migrated = JSON.stringify(parseScenarios(legacy));
  window.localStorage.setItem(storageKey(ANONYMOUS_USER), migrated);
  window.localStorage.removeItem(PREVIOUS_STORAGE_KEY);
  window.localStorage.removeItem(LEGACY_STORAGE_KEY);
  return migrated;
}

function readRaw(userId: string): string {
  const key = storageKey(userId);
  const current = window.localStorage.getItem(key);
  if (current !== null) return current;
  if (userId === ANONYMOUS_USER) return migrateLegacyAnonymousData() ?? '[]';
  return '[]';
}

export function readSavedScenarios(userId: string): SavedScenario[] {
  try {
    return parseScenarios(readRaw(userId));
  } catch {
    return [];
  }
}

export function saveSimulationScenario(userId: string, scenario: NewScenario): number | null {
  try {
    const next = [{
      ...scenario,
      id: window.crypto.randomUUID(),
      savedAt: new Date().toISOString(),
    }, ...readSavedScenarios(userId)].slice(0, MAX_SCENARIOS);
    window.localStorage.setItem(storageKey(userId), JSON.stringify(next));
    window.dispatchEvent(new Event('investzen-scenarios-change'));
    return next.length;
  } catch {
    return null;
  }
}

export function removeSavedScenario(userId: string, id: string): SavedScenario[] {
  const next = readSavedScenarios(userId).filter((scenario) => scenario.id !== id);
  window.localStorage.setItem(storageKey(userId), JSON.stringify(next));
  window.dispatchEvent(new Event('investzen-scenarios-change'));
  return next;
}

export function clearSavedScenarios(userId: string): void {
  window.localStorage.setItem(storageKey(userId), JSON.stringify([]));
  window.dispatchEvent(new Event('investzen-scenarios-change'));
}

export function subscribeToSavedScenarios(_userId: string, onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener('investzen-scenarios-change', onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener('investzen-scenarios-change', onChange);
  };
}

export function getSavedScenariosSnapshot(userId: string): SavedScenario[] {
  try {
    const key = storageKey(userId);
    const raw = readRaw(userId);
    if (raw !== cachedRawByKey.get(key)) {
      cachedRawByKey.set(key, raw);
      cachedScenariosByKey.set(key, parseScenarios(raw));
    }
    return cachedScenariosByKey.get(key) ?? EMPTY_SCENARIOS;
  } catch {
    return EMPTY_SCENARIOS;
  }
}

export function getSavedScenariosServerSnapshot(): SavedScenario[] {
  return EMPTY_SCENARIOS;
}
