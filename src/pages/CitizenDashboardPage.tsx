import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FilePlus2,
  Flame,
  ListChecks,
  RefreshCw,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ComplaintCard } from '@/components/complaints/ComplaintCard';
import { StatCard } from '@/components/dashboard/StatCard';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { Button } from '@/components/ui/Button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import {
  EmptyState,
  ErrorState,
  LoadingCardsSkeleton,
} from '@/components/ui/StateViews';
import { useCivicStore } from '@/hooks/useCivicStore';
import { useSimulatedLoad } from '@/hooks/useSimulatedLoad';
import { computeCivicMetrics } from '@/services/mockData';

export function CitizenDashboardPage() {
  const { complaints, currentUser, toggleUpvote } = useCivicStore();
  const { isLoading, error, refresh } = useSimulatedLoad({ initialDelayMs: 200 });

  const myComplaints = complaints.filter(
    (c) => c.reporterId === currentUser.id,
  );
  const myMetrics = computeCivicMetrics(myComplaints);
  const communityTrending = [...complaints]
    .sort((a, b) => b.upvotes - a.upvotes)
    .slice(0, 3);

  return (
    <DashboardShell
      portal="citizen"
      title={`Welcome back, ${currentUser.name.split(' ')[0]}`}
      subtitle={`${currentUser.ward} · Resident Issue Tracking Portal`}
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
            <span className="hidden sm:inline">Refresh</span>
          </Button>
          <Link to="/report">
            <Button variant="primary" size="sm">
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              Report Issue
            </Button>
          </Link>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Clean Welcome Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Neighborhood Status · {currentUser.ward}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-slate-950">
              You have {myMetrics.open} active report{myMetrics.open === 1 ? '' : 's'} in municipal triage
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Submit a new street hazard or inspect live crew updates on your submitted tickets.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2.5">
            <Link to="/my-complaints">
              <Button variant="outline" size="sm">
                View My Complaints
              </Button>
            </Link>
            <Link to="/report">
              <Button variant="primary" size="sm">
                Quick Report
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="My Submitted Issues"
            value={myMetrics.total}
            trend="Across all municipal categories"
            icon={ListChecks}
            accent="navy"
          />
          <StatCard
            label="Active In Progress"
            value={myMetrics.open}
            trend="Currently tracked by dispatch"
            trendTone="warning"
            icon={Clock}
            accent="amber"
          />
          <StatCard
            label="Resolved Issues"
            value={myMetrics.resolved}
            trend={`${myMetrics.resolutionRate}% completion rate`}
            trendTone="positive"
            icon={CheckCircle2}
            accent="emerald"
          />
          <StatCard
            label="Citywide High-Impact"
            value={complaints.filter((c) => c.upvotes >= 30).length}
            trend="Community-endorsed reports"
            icon={Flame}
            accent="blue"
          />
        </div>

        {/* My Recent Reports */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent Complaints</CardTitle>
              <CardDescription>
                Live status indicators for complaints submitted under your account
              </CardDescription>
            </div>
            <Link
              to="/my-complaints"
              className="text-xs font-semibold text-[#2563EB] hover:text-blue-700"
            >
              View all →
            </Link>
          </CardHeader>
          <CardContent>
            {error ? (
              <ErrorState message={error} onRetry={refresh} />
            ) : isLoading ? (
              <LoadingCardsSkeleton count={3} />
            ) : myComplaints.length === 0 ? (
              <EmptyState
                title="No complaints submitted yet"
                description="Spot a pothole, streetlight outage, or drainage blockage? Report it in under a minute."
                action={
                  <Link to="/report">
                    <Button variant="primary" size="sm">
                      Report Your First Issue
                    </Button>
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {myComplaints.slice(0, 3).map((item) => (
                  <ComplaintCard
                    key={item.id}
                    complaint={item}
                    onToggleUpvote={toggleUpvote}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Community Trending Issues */}
        <Card>
          <CardHeader>
            <CardTitle>Top Endorsed Neighborhood Issues</CardTitle>
            <CardDescription>
              Upvote shared issues across the city to help dispatchers prioritize repairs
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <LoadingCardsSkeleton count={3} />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {communityTrending.map((item) => (
                  <ComplaintCard
                    key={item.id}
                    complaint={item}
                    onToggleUpvote={toggleUpvote}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
