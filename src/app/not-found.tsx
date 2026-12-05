import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#FAFAFB] px-4 text-center text-slate-900">
      <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xs">
        <p className="font-mono text-xs font-semibold text-slate-400">404</p>
        <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-950">
          Seite nicht gefunden
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Die angeforderte Seite existiert nicht oder wurde verschoben.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Startseite / Home
          </Link>
          <Link
            href="/telc"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            telc Tests
          </Link>
        </div>
      </div>
    </div>
  );
}
