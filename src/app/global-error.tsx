'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="de">
      <body className="flex min-h-dvh flex-col items-center justify-center bg-[#FAFAFB] px-4 text-center text-slate-900">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8">
          <h1 className="text-xl font-bold text-slate-950">
            Verbindungs- oder Ladefehler
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Bitte prüfen Sie Ihre Verbindung und laden Sie die Seite neu.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Neu laden / Reload
          </button>
        </div>
      </body>
    </html>
  );
}
