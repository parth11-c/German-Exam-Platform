'use client';

import { useUser } from '@clerk/nextjs';
import { useMemo } from 'react';
import type { SafeUser } from '@/types/exam';

export type ClerkUserResource = NonNullable<ReturnType<typeof useUser>['user']>;

export interface ClerkAppUserState {
  isLoaded: boolean;
  isSignedIn: boolean;
  user: SafeUser | null;
  clerkUser: ClerkUserResource | null;
}

export function mapClerkUserToSafeUser(clerkUser: ClerkUserResource): SafeUser {
  const email =
    clerkUser.primaryEmailAddress?.emailAddress ??
    clerkUser.emailAddresses[0]?.emailAddress ??
    '';
  const fullName =
    clerkUser.fullName?.trim() ||
    [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(' ').trim() ||
    clerkUser.username ||
    email.split('@')[0] ||
    'Candidate';

  const pubMeta = clerkUser.publicMetadata as Record<string, unknown> | undefined;
  const unsafeMeta = clerkUser.unsafeMetadata as Record<string, unknown> | undefined;
  const candidateNumber =
    (typeof pubMeta?.candidateNumber === 'string' && pubMeta.candidateNumber) ||
    (typeof unsafeMeta?.candidateNumber === 'string' && unsafeMeta.candidateNumber) ||
    `DE-B1-${clerkUser.id.slice(-6).toUpperCase()}`;
  const role = pubMeta?.role === 'admin' ? 'admin' : 'candidate';

  return {
    id: clerkUser.id,
    email,
    name: fullName,
    candidateNumber,
    role,
  };
}

export function useClerkAppUser(): ClerkAppUserState {
  const { isLoaded, isSignedIn, user: clerkUser } = useUser();

  const user = useMemo(
    () =>
      isLoaded && isSignedIn && clerkUser
        ? mapClerkUserToSafeUser(clerkUser)
        : null,
    [clerkUser, isLoaded, isSignedIn]
  );

  return {
    isLoaded,
    isSignedIn: Boolean(isLoaded && isSignedIn),
    user,
    clerkUser: clerkUser ?? null,
  };
}
