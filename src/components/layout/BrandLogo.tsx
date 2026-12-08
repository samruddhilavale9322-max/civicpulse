import { Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  to?: string;
  theme?: 'light' | 'dark';
  subtitle?: string;
}

export function BrandLogo({
  to = '/',
  theme = 'light',
  subtitle,
}: BrandLogoProps) {
  const isDark = theme === 'dark';

  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group">
      <div
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors',
          isDark
            ? 'bg-[#2563EB] text-white'
            : 'bg-[#172554] text-white',
        )}
      >
        <Shield className="h-4.5 w-4.5" aria-hidden="true" />
      </div>
      <div className="leading-tight">
        <span
          className={cn(
            'block text-base font-bold tracking-tight',
            isDark ? 'text-white' : 'text-[#172554]',
          )}
        >
          Civic<span className="text-[#2563EB]">Pulse</span>
        </span>
        {subtitle && (
          <span
            className={cn(
              'block text-[11px] font-medium',
              isDark ? 'text-blue-200/70' : 'text-slate-500',
            )}
          >
            {subtitle}
          </span>
        )}
      </div>
    </Link>
  );
}
