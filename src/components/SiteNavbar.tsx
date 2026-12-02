'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Globe, GraduationCap, LogIn, LogOut, Settings } from 'lucide-react';
import type { SafeUser } from '@/types/exam';
import { useSiteLocale } from './SiteLanguageContext';

interface SiteNavbarProps {
  user: SafeUser | null;
  onUserChange?: (user: SafeUser | null) => void;
}

export function SiteNavbar({ user, onUserChange }: SiteNavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, toggleLocale } = useSiteLocale();
  const isEn = locale === 'en';

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    onUserChange?.(null);
    router.refresh();
  };

  const navLinks = [
    { href: '/', label: isEn ? 'Home' : 'Startseite' },
    { href: '/telc', label: 'telc' },
    { href: '/goethe', label: 'Goethe' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-slate-950 no-underline"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold tracking-tight text-slate-950">
              DeutschPrüfung
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              {isEn ? 'Digital Exam Simulation' : 'Digitale Prüfungssimulation'}
            </span>
          </span>
        </Link>

        <nav
          aria-label={isEn ? 'Main navigation' : 'Hauptnavigation'}
          className="flex items-center gap-1 sm:gap-2"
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
                className={`rounded-md px-3 py-1.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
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
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              isEn
                ? 'border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-950'
            }`}
          >
            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{isEn ? 'Deutsch' : 'English'}</span>
            <span
              className={`rounded px-1 py-0.5 text-[10px] font-bold uppercase ${
                isEn
                  ? 'bg-indigo-200/70 text-indigo-950'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {isEn ? 'DE' : 'EN'}
            </span>
          </button>

          {user ? (
            <>
              <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs sm:inline-flex">
                <span className="font-semibold text-slate-900">{user.name}</span>
                <span className="text-slate-300">·</span>
                <span className="font-mono text-slate-600">
                  {user.candidateNumber}
                </span>
              </div>
              {user.role === 'admin' && (
                <Link
                  href="/admin"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Studio' : 'Studio'}</span>
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isEn ? 'Sign out' : 'Abmelden'}</span>
              </button>
            </>
          ) : (
            <Link
              href="/telc#auth"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-slate-800"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Sign in' : 'Anmelden'}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
