import { Suspense } from 'react';
import { redirect } from 'next/navigation';

async function LoginRedirectLoader({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ next?: string }>;
}): Promise<React.ReactNode> {
  const searchParams = await searchParamsPromise;
  const nextUrl =
    searchParams.next &&
    searchParams.next.startsWith('/') &&
    !searchParams.next.startsWith('//')
      ? searchParams.next
      : '/telc';

  redirect(`/sign-in?redirect_url=${encodeURIComponent(nextUrl)}`);
}

export default function LoginPage(props: {
  searchParams: Promise<{ next?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#FAFAFB] text-sm text-slate-500">
          Loading…
        </div>
      }
    >
      <LoginRedirectLoader searchParamsPromise={props.searchParams} />
    </Suspense>
  );
}
