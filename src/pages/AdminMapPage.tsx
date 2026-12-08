import { ArrowUpRight, Layers, MapPin } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { InteractiveCityMap } from '@/components/complaints/InteractiveCityMap';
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
import { Select } from '@/components/ui/FormControls';
import { EmptyState } from '@/components/ui/StateViews';
import { useCivicStore } from '@/hooks/useCivicStore';
import type { ComplaintStatus } from '@/types/complaint';
import { cn } from '@/utils/cn';
import { STATUS_META } from '@/utils/formatters';

type MapLayer = 'all' | 'active' | 'critical' | 'resolved';

export function AdminMapPage() {
  const { complaints, updateComplaintStatus } = useCivicStore();
  const [layer, setLayer] = useState<MapLayer>('all');
  const [selectedId, setSelectedId] = useState<string | null>(
    complaints[0]?.id ?? null,
  );

  const visibleComplaints = useMemo(() => {
    if (layer === 'active') {
      return complaints.filter(
        (c) => c.status !== 'resolved' && c.status !== 'rejected',
      );
    }
    if (layer === 'critical') {
      return complaints.filter(
        (c) => c.priority === 'critical' && c.status !== 'resolved',
      );
    }
    if (layer === 'resolved') {
      return complaints.filter((c) => c.status === 'resolved');
    }
    return complaints;
  }, [complaints, layer]);

  const selectedComplaint =
    visibleComplaints.find((c) => c.id === selectedId) ??
    visibleComplaints[0] ??
    null;

  return (
    <DashboardShell
      portal="admin"
      title="Citywide Complaint Map View"
      subtitle="Temporary spatial map layout — ready for Google Maps JavaScript API in Phase 4"
      actions={
        <Link to="/admin/complaints">
          <Button variant="outline" size="sm">
            Table Queue
          </Button>
        </Link>
      }
    >
      <div className="space-y-5">
        {/* Layer Controls & Map Notice */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 text-xs font-semibold text-slate-500">
              <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
              Layers:
            </span>
            {(
              [
                { key: 'all', label: `All Pins (${complaints.length})` },
                {
                  key: 'active',
                  label: `Active (${
                    complaints.filter(
                      (c) => c.status !== 'resolved' && c.status !== 'rejected',
                    ).length
                  })`,
                },
                {
                  key: 'critical',
                  label: `Critical (${
                    complaints.filter(
                      (c) => c.priority === 'critical' && c.status !== 'resolved',
                    ).length
                  })`,
                },
                {
                  key: 'resolved',
                  label: `Resolved (${
                    complaints.filter((c) => c.status === 'resolved').length
                  })`,
                },
              ] as Array<{ key: MapLayer; label: string }>
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setLayer(item.key)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer',
                  layer === item.key
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <span className="rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-[#172554]">
            Placeholder Spatial Canvas · Phase 4 Maps Target
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <InteractiveCityMap
              complaints={visibleComplaints}
              selectedId={selectedComplaint?.id ?? null}
              onSelectComplaint={(id) => setSelectedId(id)}
            />
          </div>

          <div className="lg:col-span-4">
            {selectedComplaint ? (
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#2563EB]">
                      {selectedComplaint.trackingCode}
                    </span>
                    <PriorityBadge priority={selectedComplaint.priority} />
                  </div>
                  <CardTitle className="mt-1">
                    {selectedComplaint.title}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{selectedComplaint.location.address}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={selectedComplaint.status} />
                    <CategoryBadge category={selectedComplaint.category} />
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {selectedComplaint.description}
                  </p>

                  <div className="space-y-1.5 rounded-lg bg-[#F8FAFC] p-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Ward</span>
                      <span className="font-medium text-slate-900">
                        {selectedComplaint.location.ward}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Coordinates</span>
                      <span className="font-mono text-slate-700">
                        {selectedComplaint.location.coordinatesLabel}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Department</span>
                      <span className="font-medium text-slate-900">
                        {selectedComplaint.assignedDepartment}
                      </span>
                    </div>
                  </div>

                  <Select
                    id="map-status-select"
                    label="Quick Status Update"
                    value={selectedComplaint.status}
                    onChange={(e) =>
                      updateComplaintStatus(
                        selectedComplaint.id,
                        e.target.value as ComplaintStatus,
                      )
                    }
                  >
                    {(Object.keys(STATUS_META) as ComplaintStatus[]).map((st) => (
                      <option key={st} value={st}>
                        {STATUS_META[st].label}
                      </option>
                    ))}
                  </Select>

                  <Link
                    to={`/complaints/${selectedComplaint.id}`}
                    className="block"
                  >
                    <Button variant="primary" className="w-full">
                      Open Full Tracking Details
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <EmptyState
                title="No pins in selected layer"
                description="Switch map layers above to inspect civic issues."
                action={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setLayer('all')}
                  >
                    Show All Pins
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
