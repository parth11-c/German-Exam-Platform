import React from 'react';

interface TestProgressBarProps {
  completed: number;
  total: number;
  percentage: number;
  ariaLabel: string;
  className?: string;
}

/**
 * Slim progress bar showing completed tests out of total tests in a track.
 */
export function TestProgressBar({
  completed,
  total,
  percentage,
  ariaLabel,
  className = 'h-1.5 w-full',
}: TestProgressBarProps) {
  const isComplete = total > 0 && completed >= total;

  return (
    <div
      className={`overflow-hidden rounded-full bg-slate-200/80 ${className}`}
      role="progressbar"
      aria-valuenow={completed}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-label={ariaLabel}
    >
      <div
        className={`h-full rounded-full transition-all ${
          isComplete ? 'bg-emerald-600' : 'bg-[#CE1329]'
        }`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
