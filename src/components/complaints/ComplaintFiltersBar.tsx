import { RotateCcw, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { ComplaintFilters } from '@/services/mockData';
import type {
  ComplaintCategory,
  ComplaintPriority,
  ComplaintStatus,
} from '@/types/complaint';
import { CATEGORY_META, PRIORITY_META, STATUS_META } from '@/utils/formatters';

interface ComplaintFiltersBarProps {
  filters: ComplaintFilters;
  onChange: (next: ComplaintFilters) => void;
  onReset: () => void;
}

export function ComplaintFiltersBar({
  filters,
  onChange,
  onReset,
}: ComplaintFiltersBarProps) {
  const hasActiveFilters =
    filters.query !== '' ||
    filters.status !== 'all' ||
    filters.category !== 'all' ||
    filters.priority !== 'all' ||
    filters.sortBy !== 'newest';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="Search ID, street, ward, or issue..."
            aria-label="Search complaints"
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={filters.status}
          onChange={(e) =>
            onChange({
              ...filters,
              status: e.target.value as ComplaintStatus | 'all',
            })
          }
          className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
        >
          <option value="all">All Statuses</option>
          {(Object.keys(STATUS_META) as ComplaintStatus[]).map((status) => (
            <option key={status} value={status}>
              {STATUS_META[status].label}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by category"
          value={filters.category}
          onChange={(e) =>
            onChange({
              ...filters,
              category: e.target.value as ComplaintCategory | 'all',
            })
          }
          className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
        >
          <option value="all">All Categories</option>
          {(Object.keys(CATEGORY_META) as ComplaintCategory[]).map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_META[cat].label}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by priority"
          value={filters.priority}
          onChange={(e) =>
            onChange({
              ...filters,
              priority: e.target.value as ComplaintPriority | 'all',
            })
          }
          className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
        >
          <option value="all">All Priorities</option>
          {(Object.keys(PRIORITY_META) as ComplaintPriority[]).map((prio) => (
            <option key={prio} value={prio}>
              {PRIORITY_META[prio].label}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <select
            aria-label="Sort complaints"
            value={filters.sortBy}
            onChange={(e) =>
              onChange({
                ...filters,
                sortBy: e.target.value as ComplaintFilters['sortBy'],
              })
            }
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          >
            <option value="newest">Sort: Newest</option>
            <option value="priority">Sort: Priority</option>
            <option value="upvotes">Sort: Most Upvoted</option>
          </select>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              title="Reset filters"
              className="h-10 shrink-0 px-2.5"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
