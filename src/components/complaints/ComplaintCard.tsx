import { ArrowUpRight, MapPin, Paperclip, ThumbsUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CategoryBadge,
  PriorityBadge,
  StatusBadge,
} from '@/components/ui/Badge';
import type { Complaint } from '@/types/complaint';
import { cn } from '@/utils/cn';
import { formatShortDate, STATUS_META } from '@/utils/formatters';

interface ComplaintCardProps {
  complaint: Complaint;
  onToggleUpvote: (id: string) => void;
}

export function ComplaintCard({
  complaint,
  onToggleUpvote,
}: ComplaintCardProps) {
  const stepProgress = ((STATUS_META[complaint.status].stepIndex + 1) / 4) * 100;

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-slate-500">
            {complaint.trackingCode}
          </span>
          <div className="flex items-center gap-1.5">
            <PriorityBadge priority={complaint.priority} />
            <StatusBadge status={complaint.status} />
          </div>
        </div>

        <Link
          to={`/complaints/${complaint.id}`}
          className="mt-3 block text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-[#2563EB]"
        >
          {complaint.title}
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {complaint.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <CategoryBadge category={complaint.category} />
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {complaint.location.ward}
          </span>
          {complaint.attachments.length > 0 && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              <Paperclip className="h-3 w-3" aria-hidden="true" />
              {complaint.attachments.length}
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-3 border-t border-slate-100 pt-3.5">
        <div className="h-1 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={cn(
              'h-full rounded-full transition-all',
              complaint.status === 'resolved'
                ? 'bg-[#16A34A]'
                : complaint.status === 'rejected'
                  ? 'bg-[#DC2626]'
                  : 'bg-[#2563EB]',
            )}
            style={{ width: `${stepProgress}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleUpvote(complaint.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium tabular-nums transition-colors cursor-pointer',
                complaint.upvotedByCurrentUser
                  ? 'border-blue-200 bg-blue-50 text-[#2563EB]'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
              )}
            >
              <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{complaint.upvotes}</span>
            </button>
            <span className="text-xs text-slate-400">
              {formatShortDate(complaint.updatedAt)}
            </span>
          </div>

          <Link
            to={`/complaints/${complaint.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-blue-700"
          >
            Track
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
