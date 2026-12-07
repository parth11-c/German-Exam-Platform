import { SignUp } from '@clerk/nextjs';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Suspense } from 'react';
import { AuthGateNotice } from '@/components/AuthGateNotice';

export default function SignUpPage() {
  return (
    <div className="studio-backdrop flex min-h-dvh flex-col items-center justify-center px-4 py-12">
      <div className="mb-6 w-full max-w-[400px]">
        <Link
          href="/telc"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Zurück zu telc / Back to telc</span>
        </Link>
      </div>
      <Suspense fallback={null}>
        <AuthGateNotice />
      </Suspense>
      <Suspense
        fallback={
          <div className="flex min-h-[420px] items-center justify-center text-sm text-slate-500">
            Loading…
          </div>
        }
      >
        <SignUp fallbackRedirectUrl="/telc" />
      </Suspense>
    </div>
  );
}
