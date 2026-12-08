import type { HTMLAttributes } from 'react';
import type {
  ComplaintCategory,
  ComplaintPriority,
  ComplaintStatus,
} from '@/types/complaint';
import { cn } from '@/utils/cn';
import {
  CATEGORY_META,
  PRIORITY_META,
  STATUS_META,
} from '@/utils/formatters';

export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight',
        className,
      )}
      {...props}
    />
  );
}

export function StatusBadge({ status }: { status: ComplaintStatus }) {
  const meta = STATUS_META[status];
  return (
    <Badge className={meta.className}>
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dotClassName)} />
      {meta.label}
    </Badge>
  );
}

export function PriorityBadge({ priority }: { priority: ComplaintPriority }) {
  const meta = PRIORITY_META[priority];
  return <Badge className={meta.className}>{meta.label}</Badge>;
}

export function CategoryBadge({ category }: { category: ComplaintCategory }) {
  const meta = CATEGORY_META[category];
  const Icon = meta.icon;
  return (
    <Badge className="border-slate-200 bg-slate-50 text-slate-700">
      <Icon className="h-3 w-3 text-slate-500" aria-hidden="true" />
      {meta.shortLabel}
    </Badge>
  );
}
