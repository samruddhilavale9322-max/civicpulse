import { CheckCircle2, Clock } from 'lucide-react';
import type { TimelineEvent } from '@/types/complaint';
import { cn } from '@/utils/cn';
import { formatDateTime, STATUS_META } from '@/utils/formatters';

interface ComplaintTimelineProps {
  events: TimelineEvent[];
}

export function ComplaintTimeline({ events }: ComplaintTimelineProps) {
  return (
    <ol className="relative space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
      {events.map((event, idx) => {
        const isLatest = idx === events.length - 1;
        const meta = STATUS_META[event.status];

        return (
          <li key={event.id} className="relative pl-9">
            <span
              className={cn(
                'absolute left-0 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-2xs',
                isLatest ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600',
              )}
            >
              {event.status === 'resolved' ? (
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Clock className="h-3 w-3" aria-hidden="true" />
              )}
            </span>

            <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-900">
                  {event.title}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {formatDateTime(event.timestamp)}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {event.description}
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                <span>Actor: {event.actor}</span>
                <span className="font-semibold text-slate-700">
                  {meta.label}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
