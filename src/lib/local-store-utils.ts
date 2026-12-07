import { useSyncExternalStore } from 'react';

export function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeWriteJson(key: string, value: unknown): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function generateLocalId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 12)}`;
  }
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36).slice(-4);
  return `${prefix}-${ts}${rand}`;
}

export function subscribeStorageEvent(
  eventName: string,
  callback: () => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  const handleStorage = (e: StorageEvent) => {
    if (e.storageArea === window.localStorage) {
      callback();
    }
  };
  window.addEventListener('storage', handleStorage);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(eventName, callback);
  };
}

export function emitStorageEvent(eventName: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(eventName));
}

function subscribeHydrated() {
  return () => {};
}

/** Returns false during SSR/first hydration pass and true on the client afterward. */
export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false
  );
}
