import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: string;
  trendTone?: 'positive' | 'warning' | 'neutral';
  icon: LucideIcon;
  accent?: 'blue' | 'navy' | 'emerald' | 'amber';
}

const ACCENT_MAP = {
  blue: 'bg-blue-50 text-blue-600',
  navy: 'bg-slate-900 text-white',
  emerald: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
};

const TREND_MAP = {
  positive: 'text-emerald-600',
  warning: 'text-amber-600',
  neutral: 'text-slate-500',
};

export function StatCard({
  label,
  value,
  trend,
  trendTone = 'neutral',
  icon: Icon,
  accent = 'blue',
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            {value}
          </p>
        </div>
        <div
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
            ACCENT_MAP[accent],
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      {trend && (
        <p className={cn('mt-3 text-xs font-medium', TREND_MAP[trendTone])}>
          {trend}
        </p>
      )}
    </div>
  );
}
