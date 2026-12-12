import React from 'react';
import { Check, CheckCircle2, XCircle } from 'lucide-react';
import type { ScoreTier, ScoreTierResult } from '@/lib/scoring';

interface ScoreMarksBadgeProps {
  points: number;
  maxPoints: number;
  tierInfo: ScoreTierResult;
  locale: 'de' | 'en';
  showTierLabel?: boolean;
  interactive?: boolean;
}

const TIER_STYLES: Record<
  ScoreTier,
  {
    base: string;
    interactiveHover: string;
    iconColor: string;
    Icon: typeof XCircle;
  }
> = {
  low: {
    base: 'border-red-300 bg-red-100/75 text-red-800',
    interactiveHover: 'hover:border-red-400 hover:bg-red-100',
    iconColor: 'text-red-600',
    Icon: XCircle,
  },
  enough: {
    base: 'border-amber-400 bg-amber-100/85 text-amber-900',
    interactiveHover: 'hover:border-amber-500 hover:bg-amber-100',
    iconColor: 'text-amber-600',
    Icon: Check,
  },
  good: {
    base: 'border-emerald-300 bg-emerald-100/75 text-emerald-800',
    interactiveHover: 'hover:border-emerald-400 hover:bg-emerald-100',
    iconColor: 'text-emerald-600',
    Icon: CheckCircle2,
  },
};

/**
 * Displays test marks with semantic red / yellowish-orange / green styling
 * paired with distinct icons and labels for non-color accessibility.
 */
export function ScoreMarksBadge({
  points,
  maxPoints,
  tierInfo,
  locale,
  showTierLabel = true,
  interactive = false,
}: ScoreMarksBadgeProps) {
  const style = TIER_STYLES[tierInfo.tier];
  const Icon = style.Icon;
  const tierLabel = locale === 'en' ? tierInfo.labelEn : tierInfo.labelDe;
  const unitLabel = locale === 'en' ? 'pts' : 'Pkt.';

  return (
    <span
      className={`inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold whitespace-nowrap tabular-nums transition-colors ${style.base} ${
        interactive ? style.interactiveHover : ''
      }`}
    >
      <Icon className={`h-3.5 w-3.5 shrink-0 ${style.iconColor}`} aria-hidden="true" />
      <span>
        {points} / {maxPoints} {unitLabel}
      </span>
      {showTierLabel && (
        <span className="font-sans text-[11px] font-medium opacity-85">
          · {tierLabel}
        </span>
      )}
    </span>
  );
}
