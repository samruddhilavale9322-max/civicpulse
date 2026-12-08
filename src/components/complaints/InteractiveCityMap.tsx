import { LocateFixed, MapPin, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import type { Complaint } from '@/types/complaint';
import { cn } from '@/utils/cn';
import { CATEGORY_META, STATUS_META } from '@/utils/formatters';

interface InteractiveCityMapProps {
  complaints: Complaint[];
  selectedId: string | null;
  onSelectComplaint: (id: string) => void;
}

export function InteractiveCityMap({
  complaints,
  selectedId,
  onSelectComplaint,
}: InteractiveCityMapProps) {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="relative h-[480px] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#172554] select-none shadow-2xs">
      {/* Clearly labelled temporary map placeholder banner */}
      <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-lg border border-white/15 bg-[#172554]/90 px-3 py-1.5 text-xs text-blue-100 backdrop-blur-xs">
        <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
        <span className="font-medium">
          Temporary Map Placeholder — Google Maps API integrates in Phase 4
        </span>
      </div>

      {/* Zoom Controls */}
      <div className="absolute right-4 top-4 z-20 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#172554]/90 text-white transition-colors hover:bg-[#2563EB] cursor-pointer"
          aria-label="Zoom in map"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#172554]/90 text-white transition-colors hover:bg-[#2563EB] cursor-pointer"
          aria-label="Zoom out map"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom(1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#172554]/90 text-white transition-colors hover:bg-[#2563EB] cursor-pointer"
          aria-label="Reset map zoom"
        >
          <LocateFixed className="h-4 w-4" />
        </button>
      </div>

      {/* Scalable District Grid & Issue Pins */}
      <div
        className="relative h-full w-full transition-transform duration-200 ease-out"
        style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="cityGrid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="#1e3a8a"
                strokeWidth="0.3"
                opacity="0.5"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="#0f172a" />
          <rect width="100" height="100" fill="url(#cityGrid)" />

          <path
            d="M 0 78 Q 30 66 56 76 T 100 62 L 100 84 Q 65 94 35 84 T 0 92 Z"
            fill="#172554"
            opacity="0.85"
          />
          <rect x="44" y="10" width="18" height="14" rx="2" fill="#14532d" opacity="0.45" />

          <path d="M 0 42 L 100 42" stroke="#1e3a8a" strokeWidth="1.1" />
          <path d="M 48 0 L 48 100" stroke="#1e3a8a" strokeWidth="1.1" />
          <path d="M 16 14 L 86 78" stroke="#1e3a8a" strokeWidth="0.7" strokeDasharray="1.5 1" />
        </svg>

        <span className="pointer-events-none absolute left-[12%] top-[44%] text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Harborview
        </span>
        <span className="pointer-events-none absolute left-[45%] top-[36%] text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Downtown
        </span>
        <span className="pointer-events-none absolute left-[63%] top-[30%] text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Midtown East
        </span>
        <span className="pointer-events-none absolute left-[72%] top-[68%] text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Tech Park
        </span>

        {complaints.map((complaint) => {
          const isSelected = complaint.id === selectedId;
          const isCritical =
            complaint.priority === 'critical' && complaint.status !== 'resolved';
          const isResolved = complaint.status === 'resolved';

          return (
            <button
              key={complaint.id}
              type="button"
              onClick={() => onSelectComplaint(complaint.id)}
              style={{
                left: `${complaint.location.mapX}%`,
                top: `${complaint.location.mapY}%`,
              }}
              aria-label={`${complaint.trackingCode}: ${complaint.title}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
            >
              <span
                className={cn(
                  'relative flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-bold shadow-md transition-transform duration-150 group-hover:scale-110',
                  isSelected && 'scale-125 ring-4 ring-[#2563EB]/45',
                  isResolved
                    ? 'border-green-200 bg-[#16A34A] text-white'
                    : isCritical
                      ? 'border-red-200 bg-[#DC2626] text-white'
                      : 'border-white bg-[#2563EB] text-white',
                )}
              >
                {complaint.trackingCode.replace('CP-', '')}
              </span>
              <span className="pointer-events-none absolute left-1/2 top-8 z-30 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#172554] px-2.5 py-1 text-[11px] font-medium text-white shadow-lg group-hover:block">
                {complaint.trackingCode} · {CATEGORY_META[complaint.category].shortLabel} (
                {STATUS_META[complaint.status].label})
              </span>
            </button>
          );
        })}
      </div>

      <div className="absolute bottom-3 left-4 z-20 flex flex-wrap items-center gap-3 rounded-lg border border-white/15 bg-[#172554]/90 px-3 py-1.5 text-[11px] text-blue-100 backdrop-blur-xs">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
          Critical
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
          Active
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
          Resolved
        </span>
      </div>
    </div>
  );
}
