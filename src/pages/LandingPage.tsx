import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useCivicStore } from '@/hooks/useCivicStore';
import { computeCivicMetrics } from '@/services/mockData';
import { formatShortDate } from '@/utils/formatters';

const CAPABILITIES = [
  {
    icon: MapPin,
    title: 'Pinpoint Geo-Reporting',
    description:
      'Residents drop a precise street location, attach field photos, and route issues directly to the responsible crew.',
  },
  {
    icon: Clock,
    title: 'SLA-Backed Transparency',
    description:
      'Chronological timelines show every triage handoff, field dispatch, and verification milestone in real time.',
  },
  {
    icon: BarChart3,
    title: 'Command Center Analytics',
    description:
      'Municipal teams monitor SLA risk windows, prioritize safety hazards, and balance department workloads.',
  },
  {
    icon: Users,
    title: 'Community Endorsements',
    description:
      'Neighbors upvote shared infrastructure issues so high-impact repairs surface at the top of dispatch queues.',
  },
];

export function LandingPage() {
  const { complaints } = useCivicStore();
  const metrics = computeCivicMetrics(complaints);
  const featured = complaints.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <PublicNavbar />

      {/* Crisp Navy Hero Section */}
      <section className="border-b border-white/10 bg-[#172554] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-22">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-xs font-medium text-blue-200">
              <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>CivicPulse Municipal Operations Platform</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Report local infrastructure issues. Track every repair to resolution.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-blue-100/80 sm:text-lg">
              CivicPulse gives residents a fast, transparent channel to report
              city issues while equipping municipal teams with structured triage,
              SLA tracking, and spatial visibility.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/report">
                <Button size="lg" variant="primary">
                  Report an Issue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/20 bg-white/8 text-white hover:border-white/35 hover:bg-white/15 hover:text-white"
                >
                  Citizen Portal
                </Button>
              </Link>
              <Link to="/admin">
                <Button
                  size="lg"
                  variant="ghost"
                  className="text-blue-100 hover:bg-white/10 hover:text-white"
                >
                  Admin Console
                </Button>
              </Link>
            </div>

            <div className="grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
              <div>
                <p className="text-2xl font-bold tabular-nums text-white">
                  {metrics.total}
                </p>
                <p className="text-xs text-blue-200/70">Active City Records</p>
              </div>
              <div>
                <p className="text-2xl font-bold tabular-nums text-blue-300">
                  {metrics.resolutionRate}%
                </p>
                <p className="text-xs text-blue-200/70">Resolution Rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold tabular-nums text-white">&lt; 18h</p>
                <p className="text-xs text-blue-200/70">Median Triage</p>
              </div>
            </div>
          </div>

          {/* Structured Product Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/12 bg-slate-950/55 p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-300">
                    Live Dispatch Feed
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Recent Municipal Tickets
                  </p>
                </div>
                <Link
                  to="/my-complaints"
                  className="text-xs font-medium text-blue-300 hover:text-white transition-colors"
                >
                  Explore all →
                </Link>
              </div>

              <div className="mt-4 space-y-2.5">
                {featured.map((item) => (
                  <Link
                    key={item.id}
                    to={`/complaints/${item.id}`}
                    className="block rounded-xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:border-[#2563EB] hover:bg-white/8"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-blue-200/75">
                        {item.trackingCode} · {formatShortDate(item.createdAt)}
                      </span>
                      <StatusBadge status={item.status} />
                    </div>
                    <p className="mt-2 line-clamp-1 text-sm font-medium text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-blue-200/70">
                      {item.location.ward} · {item.assignedDepartment}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Platform Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Designed for clarity across residents and city departments
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                How It Works
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-950">
                From street report to verified closure in three steps
              </h2>
            </div>
            <Link to="/report">
              <Button variant="secondary" size="sm">
                Submit a Test Report
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#172554] text-xs font-bold text-white">
                  01
                </span>
                <FileText className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Submit Location &amp; Evidence
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Pick an issue category, confirm the street address or pin, and
                attach field photos for dispatch review.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#172554] text-xs font-bold text-white">
                  02
                </span>
                <ShieldCheck className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Automated Department Triage
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Tickets route immediately to Public Works, Lighting, Water,
                Sanitation, Parks, or Mobility queues with SLA clocks.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#172554] text-xs font-bold text-white">
                  03
                </span>
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Track Crew Resolution
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Monitor every timestamped status change, leave follow-up notes,
                and confirm final completion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#172554] py-10 text-blue-100/80">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-bold text-white">CivicPulse</p>
            <p className="mt-1 text-xs text-blue-200/70">
              Enterprise Civic Issue Reporting &amp; Municipal Operations Workspace
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-medium">
            <Link to="/report" className="hover:text-white transition-colors">
              Report Issue
            </Link>
            <Link to="/dashboard" className="hover:text-white transition-colors">
              Citizen Portal
            </Link>
            <Link to="/admin" className="hover:text-white transition-colors">
              Admin Console
            </Link>
            <Link to="/admin/map" className="hover:text-white transition-colors">
              Map View
            </Link>
            <Link to="/login" className="hover:text-white transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
