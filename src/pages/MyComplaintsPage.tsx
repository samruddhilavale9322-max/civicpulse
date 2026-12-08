import { FilePlus2, LayoutGrid, List, RefreshCw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ComplaintCard } from '@/components/complaints/ComplaintCard';
import { ComplaintFiltersBar } from '@/components/complaints/ComplaintFiltersBar';
import { DashboardShell } from '@/components/layout/DashboardShell';
import {
  CategoryBadge,
  PriorityBadge,
  StatusBadge,
} from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  EmptyState,
  ErrorState,
  LoadingCardsSkeleton,
  LoadingTableSkeleton,
} from '@/components/ui/StateViews';
import { useCivicStore } from '@/hooks/useCivicStore';
import { useSimulatedLoad } from '@/hooks/useSimulatedLoad';
import {
  filterAndSortComplaints,
  type ComplaintFilters,
} from '@/services/mockData';
import { cn } from '@/utils/cn';
import { formatShortDate } from '@/utils/formatters';

const DEFAULT_FILTERS: ComplaintFilters = {
  query: '',
  status: 'all',
  category: 'all',
  priority: 'all',
  sortBy: 'newest',
};

export function MyComplaintsPage() {
  const { complaints, currentUser, toggleUpvote } = useCivicStore();
  const { isLoading, error, refresh } = useSimulatedLoad({ initialDelayMs: 180 });

  const [scope, setScope] = useState<'mine' | 'all'>('mine');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [filters, setFilters] = useState<ComplaintFilters>(DEFAULT_FILTERS);

  const scopedComplaints = useMemo(() => {
    const base =
      scope === 'mine'
        ? complaints.filter((c) => c.reporterId === currentUser.id)
        : complaints;
    return filterAndSortComplaints(base, filters);
  }, [complaints, currentUser.id, filters, scope]);

  return (
    <DashboardShell
      portal="citizen"
      title="My Complaints & Neighborhood Feed"
      subtitle="Search, filter, and track resolution progress across submitted issues"
      actions={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={refresh}
            disabled={isLoading}
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
          </Button>
          <Link to="/report">
            <Button variant="primary" size="sm">
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              New Report
            </Button>
          </Link>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
            <button
              type="button"
              onClick={() => setScope('mine')}
              className={cn(
                'rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                scope === 'mine'
                  ? 'bg-[#172554] text-white'
                  : 'text-slate-600 hover:text-slate-900',
              )}
            >
              My Submissions (
              {complaints.filter((c) => c.reporterId === currentUser.id).length})
            </button>
            <button
              type="button"
              onClick={() => setScope('all')}
              className={cn(
                'rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                scope === 'all'
                  ? 'bg-[#172554] text-white'
                  : 'text-slate-600 hover:text-slate-900',
              )}
            >
              All City Reports ({complaints.length})
            </button>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={cn(
                'rounded-md p-2 transition-colors cursor-pointer',
                viewMode === 'grid'
                  ? 'bg-blue-50 text-[#2563EB]'
                  : 'text-slate-500 hover:text-slate-800',
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-label="Table view"
              className={cn(
                'rounded-md p-2 transition-colors cursor-pointer',
                viewMode === 'table'
                  ? 'bg-blue-50 text-[#2563EB]'
                  : 'text-slate-500 hover:text-slate-800',
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        <ComplaintFiltersBar
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />

        {error ? (
          <ErrorState message={error} onRetry={refresh} />
        ) : isLoading ? (
          viewMode === 'grid' ? (
            <LoadingCardsSkeleton count={6} />
          ) : (
            <LoadingTableSkeleton rows={5} />
          )
        ) : scopedComplaints.length === 0 ? (
          <EmptyState
            title="No matching complaints found"
            description="Adjust your search query or clear active filters to view available records."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilters(DEFAULT_FILTERS)}
              >
                Clear All Filters
              </Button>
            }
          />
        ) : viewMode === 'grid' ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {scopedComplaints.map((item) => (
              <ComplaintCard
                key={item.id}
                complaint={item}
                onToggleUpvote={toggleUpvote}
              />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">ID</th>
                  <th className="px-5 py-3.5">Issue</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Priority</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Updated</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scopedComplaints.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50/80">
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-600">
                      {item.trackingCode}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        to={`/complaints/${item.id}`}
                        className="font-medium text-slate-900 hover:text-[#2563EB]"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-slate-500">
                        {item.location.address}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <CategoryBadge category={item.category} />
                    </td>
                    <td className="px-5 py-4">
                      <PriorityBadge priority={item.priority} />
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-5 py-4 text-xs tabular-nums text-slate-500">
                      {formatShortDate(item.updatedAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to={`/complaints/${item.id}`}
                        className="text-xs font-semibold text-[#2563EB] hover:text-blue-700"
                      >
                        Details →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
