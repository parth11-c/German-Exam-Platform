'use client';

import { useEffect, useRef } from 'react';
import { useClerkAppUser } from '@/lib/clerk-user';
import { migrateAndSyncLocalMarksForClerkUser } from '@/lib/clerk-marks-sync';

/**
 * Syncs pre-Clerk local device attempts (matched by email) and unsynced marks
 * once per signed-in Clerk session.
 */
export function ClerkMarksBootSync() {
  const { isLoaded, isSignedIn, clerkUser } = useClerkAppUser();
  const syncedUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !clerkUser) {
      syncedUserIdRef.current = null;
      return;
    }
    if (syncedUserIdRef.current === clerkUser.id) return;
    syncedUserIdRef.current = clerkUser.id;
    void migrateAndSyncLocalMarksForClerkUser(clerkUser);
  }, [clerkUser, isLoaded, isSignedIn]);

  return null;
}
