'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { RefreshCw, WifiOff } from 'lucide-react';

function subscribeOnline(callback: () => void) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

function getOnlineSnapshot() {
  return typeof navigator !== 'undefined' ? navigator.onLine : true;
}

function getServerOnlineSnapshot() {
  return true;
}

export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    getOnlineSnapshot,
    getServerOnlineSnapshot
  );
  const isOffline = !isOnline;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#FAFAFB] px-4 text-center text-slate-900">
      <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xs">
        {isOffline && (
          <div className="mx-auto mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-700">
            <WifiOff className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
        <h1 className="text-xl font-bold tracking-tight text-slate-950">
          {isOffline
            ? 'Keine Verbindung / Offline'
            : 'Seite konnte nicht geladen werden'}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {isOffline
            ? 'Sie sind momentan offline. Sobald die Verbindung wieder steht, können Sie einfach neu laden.'
            : 'Ein vorübergehender Ladefehler ist aufgetreten. Ihre Daten wurden nicht verloren.'}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Erneut versuchen / Retry</span>
          </button>
          <Link
            href="/"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Zur Startseite / Home
          </Link>
        </div>
      </div>
    </div>
  );
}
