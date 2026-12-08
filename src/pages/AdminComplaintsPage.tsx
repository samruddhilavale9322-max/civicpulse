import {
  AlertTriangle,
  CheckCircle2,
  Download,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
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
  LoadingTableSkeleton,
} from '@/components/ui/StateViews';
import { useCivicStore } from '@/hooks/useCivicStore';
import { useSimulatedLoad } from '@/hooks/useSimulatedLoad';
import {
  filterAndSortComplaints,
  type ComplaintFilters,
} from '@/services/mockData';
import type { ComplaintStatus } from '@/types/complaint';
import {
  DEPARTMENTS,
  exportComplaintsToCsv,
  STATUS_META,
} from '@/utils/formatters';

const DEFAULT_FILTERS: ComplaintFilters = {
  query: '',
  status: 'all',
  category: 'all',
  priority: 'all',
  sortBy: 'priority',
};

export function AdminComplaintsPage() {
  const { complaints, updateComplaintStatus, assignDepartment } = useCivicStore();
  const { isLoading, error, refresh, simulateError } = useSimulatedLoad({
    initialDelayMs: 180,
  });

  const [filters, setFilters] = useState<ComplaintFilters>(DEFAULT_FILTERS);

  const filtered = useMemo(
    () => filterAndSortComplaints(complaints, filters),
    [complaints, filters],
  );

  return (
    <DashboardShell
      portal="admin"
      title="Manage Civic Complaints"
      subtitle="Search, triage, reassign departments, and resolve active municipal tickets"
      actions={
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={simulateError}
            title="Test error state recovery"
          >
            <AlertTriangle className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
            <span className="hidden md:inline">Test Error</span>
          </Button>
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
          <Button
            variant="primary"
            size="sm"
            onClick={() => exportComplaintsToCsv(filtered)}
            disabled={filtered.length === 0}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Export CSV</span>
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        <ComplaintFiltersBar
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />

        {error ? (
          <ErrorState
            title="Dispatch Sync Interrupted"
            message={error}
            onRetry={refresh}
          />
        ) : isLoading ? (
          <LoadingTableSkeleton rows={6} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No complaints match current filters"
            description="Reset your search or status filters to view the municipal queue."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilters(DEFAULT_FILTERS)}
              >
                Reset Queue Filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3.5">Code</th>
                  <th className="px-4 py-3.5">Issue &amp; Location</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Priority</th>
                  <th className="px-4 py-3.5">Department</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50/80">
                    <td className="px-4 py-4 font-mono text-xs font-semibold text-slate-600">
                      {item.trackingCode}
                    </td>
                    <td className="px-4 py-4 max-w-xs">
                      <Link
                        to={`/complaints/${item.id}`}
                        className="block truncate font-semibold text-slate-900 hover:text-[#2563EB]"
                      >
                        {item.title}
                      </Link>
                      <p className="truncate text-xs text-slate-500">
                        {item.location.address} · {item.location.ward}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <CategoryBadge category={item.category} />
                    </td>
                    <td className="px-4 py-4">
                      <PriorityBadge priority={item.priority} />
                    </td>
                    <td className="px-4 py-4">
                      <select
                        aria-label={`Assign department for ${item.trackingCode}`}
                        value={item.assignedDepartment}
                        onChange={(e) => assignDepartment(item.id, e.target.value)}
                        className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-700 focus:border-[#2563EB] focus:outline-none"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={item.status} />
                        <select
                          aria-label={`Change status for ${item.trackingCode}`}
                          value={item.status}
                          onChange={(e) =>
                            updateComplaintStatus(
                              item.id,
                              e.target.value as ComplaintStatus,
                            )
                          }
                          className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-700 focus:border-[#2563EB] focus:outline-none"
                        >
                          {(Object.keys(STATUS_META) as ComplaintStatus[]).map(
                            (st) => (
                              <option key={st} value={st}>
                                {STATUS_META[st].label}
                              </option>
                            ),
                          )}
                        </select>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {item.status !== 'resolved' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              updateComplaintStatus(
                                item.id,
                                'resolved',
                                'Marked resolved from Admin Queue.',
                              )
                            }
                            title="Mark resolved"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                            Resolve
                          </Button>
                        )}
                        <Link to={`/complaints/${item.id}`}>
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="h-3.5 w-3.5" />
                            Details
                          </Button>
                        </Link>
                      </div>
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
