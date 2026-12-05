import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { LoginClient } from '@/components/LoginClient';

async function LoginLoader({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ next?: string; auth?: string }>;
}) {
  const [user, searchParams] = await Promise.all([
    getCurrentUser(),
    searchParamsPromise,
  ]);
  const nextUrl =
    searchParams.next &&
    searchParams.next.startsWith('/') &&
    !searchParams.next.startsWith('//')
      ? searchParams.next
      : '/telc';

  if (user) {
    redirect(nextUrl);
  }

  return (
    <LoginClient
      nextUrl={nextUrl}
      authRequired={searchParams.auth === 'required'}
    />
  );
}

export default function LoginPage(props: {
  searchParams: Promise<{ next?: string; auth?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#FAFAFB] text-sm text-slate-500">
          Loading…
        </div>
      }
    >
      <LoginLoader searchParamsPromise={props.searchParams} />
    </Suspense>
  );
}
