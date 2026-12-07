'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from '@clerk/nextjs';
import {
  Globe,
  GraduationCap,
  LogIn,
  Settings,
  UserPlus,
  WifiOff,
} from 'lucide-react';
import type { SafeUser } from '@/types/exam';
import { useClerkAppUser } from '@/lib/clerk-user';
import { useSiteLocale } from './SiteLanguageContext';

interface SiteNavbarProps {
  user?: SafeUser | null;
}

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

export function SiteNavbar({ user }: SiteNavbarProps) {
  const pathname = usePathname();
  const { locale, toggleLocale } = useSiteLocale();
  const isEn = locale === 'en';
  const { isSignedIn, user: clerkAppUser } = useClerkAppUser();
  const activeUser = user !== undefined ? user : clerkAppUser;
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    getOnlineSnapshot,
    getServerOnlineSnapshot
  );

  const navLinks = [
    { href: '/', label: isEn ? 'Home' : 'Start' },
    { href: '/telc', label: 'telc' },
    { href: '/goethe', label: 'Goethe' },
    ...(isSignedIn
      ? [{ href: '/history', label: isEn ? 'Results' : 'Ergebnisse' }]
      : []),
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-900/[0.06] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex min-h-14 max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-slate-950 no-underline"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white shadow-xs">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-950">
            DeutschPrüfung
          </span>
        </Link>

        <nav
          aria-label={isEn ? 'Main navigation' : 'Hauptnavigation'}
          className="flex items-center gap-1 rounded-full border border-slate-900/[0.06] bg-slate-100/70 p-1"
        >
          {navLinks.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {!isOnline && (
            <span
              role="status"
              className="inline-flex min-h-8 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-amber-600/15"
            >
              <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Offline</span>
            </span>
          )}

          {/* English / German Translation Button */}
          <button
            type="button"
            onClick={toggleLocale}
            aria-pressed={isEn}
            aria-label={
              isEn
                ? 'Switch website language to German'
                : 'Translate website to English'
            }
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:text-slate-950"
          >
            <Globe
              className="h-3.5 w-3.5 shrink-0 text-slate-400"
              aria-hidden="true"
            />
            <span>{isEn ? 'Deutsch' : 'English'}</span>
          </button>

          <Show when="signed-out">
            <SignInButton fallbackRedirectUrl="/telc">
              <button
                type="button"
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-white px-3.5 py-1 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:text-slate-950"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isEn ? 'Sign in' : 'Anmelden'}</span>
              </button>
            </SignInButton>
            <SignUpButton fallbackRedirectUrl="/telc">
              <button
                type="button"
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-1 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#CE1329]"
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {isEn ? 'Sign up' : 'Registrieren'}
                </span>
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            {activeUser && (
              <span className="hidden text-xs font-medium text-slate-500 sm:inline">
                {activeUser.name}
              </span>
            )}
            {activeUser?.role === 'admin' && (
              <Link
                href="/admin"
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                <Settings
                  className="h-3.5 w-3.5 text-slate-400"
                  aria-hidden="true"
                />
                <span>Studio</span>
              </Link>
            )}
            <UserButton />
          </Show>
        </div>
      </div>
    </header>
  );
}
