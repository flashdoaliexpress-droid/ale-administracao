const KEY_PREFIX = 'ale-administracao';

export function load<T>(scope: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`${KEY_PREFIX}:${scope}`);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function save<T>(scope: string, value: T): void {
  try {
    localStorage.setItem(`${KEY_PREFIX}:${scope}`, JSON.stringify(value));
  } catch {
    // silencioso — quota exceeded ou private mode
  }
}

export function clearScope(scope: string): void {
  localStorage.removeItem(`${KEY_PREFIX}:${scope}`);
}
