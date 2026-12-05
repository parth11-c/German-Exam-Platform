export interface SafeFetchResult<T> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string | null;
  offline: boolean;
}

export async function safeFetchJson<T>(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<SafeFetchResult<T>> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: 'Keine Internetverbindung (Offline).',
      offline: true,
    };
  }

  try {
    const res = await fetch(input, init);
    const text = await res.text();
    let parsed: (T & { error?: string }) | null = null;
    if (text) {
      try {
        parsed = JSON.parse(text) as T & { error?: string };
      } catch {
        parsed = null;
      }
    }

    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        data: parsed,
        error: parsed?.error ?? `Anfrage fehlgeschlagen (HTTP ${res.status}).`,
        offline: false,
      };
    }

    return {
      ok: true,
      status: res.status,
      data: parsed,
      error: null,
      offline: false,
    };
  } catch {
    const isOffline =
      typeof navigator !== 'undefined' && navigator.onLine === false;
    return {
      ok: false,
      status: 0,
      data: null,
      error: isOffline
        ? 'Keine Internetverbindung (Offline).'
        : 'Server nicht erreichbar. Bitte erneut versuchen.',
      offline: isOffline,
    };
  }
}
