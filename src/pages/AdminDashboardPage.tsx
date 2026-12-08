import {
  AlertOctagon,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Map as MapIcon,
  RefreshCw,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CategoryBreakdown } from '@/components/dashboard/CategoryBreakdown';
import { ResolutionTrendChart } from '@/components/dashboard/ResolutionTrendChart';
import { StatCard } from '@/components/dashboard/StatCard';
import { DashboardShell } from '@/components/layout/DashboardShell';
import {
  CategoryBadge,
  PriorityBadge,
  StatusBadge,
} from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { LoadingTableSkeleton } from '@/components/ui/StateViews';
import { useCivicStore } from '@/hooks/useCivicStore';
import { useSimulatedLoad } from '@/hooks/useSimulatedLoad';
import { computeCivicMetrics, WEEKLY_TREND_DATA } from '@/services/mockData';
import { formatShortDate } from '@/utils/formatters';

export function AdminDashboardPage() {
  const { complaints } = useCivicStore();
  const { isLoading, refresh } = useSimulatedLoad({ initialDelayMs: 200 });
  const metrics = computeCivicMetrics(complaints);

  const recentComplaints = [...complaints]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 6);

  return (
    <DashboardShell
      portal="admin"
      title="Municipal Operations Command"
      subtitle="Citywide SLA monitoring, analytics charts, and recent dispatch queue"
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
            <span className="hidden sm:inline">Sync</span>
          </Button>
          <Link to="/admin/complaints">
            <Button variant="outline" size="sm">
              Queue
            </Button>
          </Link>
          <Link to="/admin/map">
            <Button variant="primary" size="sm">
              <MapIcon className="h-4 w-4" aria-hidden="true" />
              Live Map
            </Button>
          </Link>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Summary KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Open Dispatch Queue"
            value={metrics.open}
            trend={`${metrics.total} total logged records`}
            icon={ClipboardList}
            accent="navy"
          />
          <StatCard
            label="Critical Open Hazards"
            value={metrics.criticalOpen}
            trend="Immediate safety triage required"
            trendTone="warning"
            icon={AlertOctagon}
            accent="amber"
          />
          <StatCard
            label="SLA At Risk (≤12h)"
            value={metrics.slaAtRisk}
            trend="Tickets nearing response deadline"
            trendTone="warning"
            icon={Clock}
            accent="blue"
          />
          <StatCard
            label="Resolution Rate"
            value={`${metrics.resolutionRate}%`}
            trend={`${metrics.resolved} verified closures`}
            trendTone="positive"
            icon={CheckCircle2}
            accent="emerald"
          />
        </div>

        {/* Analytics Charts Row */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ResolutionTrendChart data={WEEKLY_TREND_DATA} />
          </div>
          <div className="lg:col-span-5">
            <CategoryBreakdown data={metrics.byCategory} total={metrics.total} />
          </div>
        </div>

        {/* Recent Complaints Table */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent Complaints Table</CardTitle>
              <CardDescription>
                Latest municipal submissions with SLA countdown and priority status
              </CardDescription>
            </div>
            <Link
              to="/admin/complaints"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-blue-700"
            >
              Manage all
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-5">
                <LoadingTableSkeleton rows={5} />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Code</th>
                      <th className="px-5 py-3">Complaint</th>
                      <th className="px-5 py-3">Category</th>
                      <th className="px-5 py-3">Priority</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3">SLA / Date</th>
                      <th className="px-5 py-3 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentComplaints.map((item) => (
                      <tr
                        key={item.id}
                        className="transition-colors hover:bg-slate-50/80"
                      >
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-600">
                          {item.trackingCode}
                        </td>
                        <td className="px-5 py-3.5 max-w-xs">
                          <Link
                            to={`/complaints/${item.id}`}
                            className="block truncate font-medium text-slate-900 hover:text-[#2563EB]"
                          >
                            {item.title}
                          </Link>
                          <p className="truncate text-xs text-slate-500">
                            {item.location.ward} · {item.assignedDepartment}
                          </p>
                        </td>
                        <td className="px-5 py-3.5">
                          <CategoryBadge category={item.category} />
                        </td>
                        <td className="px-5 py-3.5">
                          <PriorityBadge priority={item.priority} />
                        </td>
                        <td className="px-5 py-3.5">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="px-5 py-3.5 text-xs tabular-nums">
                          {item.slaHoursRemaining > 0 ? (
                            <span className="font-semibold text-[#F59E0B]">
                              {item.slaHoursRemaining}h SLA
                            </span>
                          ) : (
                            <span className="text-slate-400">
                              {formatShortDate(item.updatedAt)}
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link
                            to={`/complaints/${item.id}`}
                            className="text-xs font-semibold text-[#2563EB] hover:text-blue-700"
                          >
                            Inspect →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
