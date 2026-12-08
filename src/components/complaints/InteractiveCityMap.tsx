
import { useState } from 'react';
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  ZoomControl,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import type { Complaint } from '@/types/complaint';
import { CATEGORY_META, STATUS_META } from '@/utils/formatters';

interface InteractiveCityMapProps {
  complaints: Complaint[];
  selectedId: string | null;
  onSelectComplaint: (id: string) => void;
}

const DEFAULT_CENTER: [number, number] = [18.5204, 73.8567];

export function InteractiveCityMap({
  complaints,
  selectedId,
  onSelectComplaint,
}: InteractiveCityMapProps) {
  const [showInfo, setShowInfo] = useState(true);

  return (
    <div className="relative h-[480px] w-full overflow-hidden rounded-xl border border-slate-200 shadow-sm">
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={12}
        scrollWheelZoom
        zoomControl={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ZoomControl position="topright" />

        {/*
          Existing mapX/mapY values are only drawing positions.
          They are not latitude/longitude, so we do not plot them
          as real geographical complaint locations.
        */}

        {complaints.map((complaint) => {
          const isSelected = complaint.id === selectedId;

          return (
            <CircleMarker
              key={complaint.id}
              center={DEFAULT_CENTER}
              radius={isSelected ? 10 : 7}
              pathOptions={{
                color: '#ffffff',
                weight: 2,
                fillColor:
                  complaint.status === 'resolved'
                    ? '#16A34A'
                    : complaint.priority === 'critical'
                      ? '#DC2626'
                      : '#2563EB',
                fillOpacity: 0.9,
              }}
              eventHandlers={{
                click: () => onSelectComplaint(complaint.id),
              }}
            >
              <Popup>
                <div className="min-w-[180px]">
                  <strong>{complaint.trackingCode}</strong>
                  <p className="mt-1 font-medium">{complaint.title}</p>
                  <p className="text-sm">
                    {CATEGORY_META[complaint.category].shortLabel}
                  </p>
                  <p className="text-sm">
                    {STATUS_META[complaint.status].label}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {complaint.location.address}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectComplaint(complaint.id)}
                    className="mt-2 rounded bg-blue-600 px-3 py-1 text-white"
                  >
                    View complaint
                  </button>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {showInfo && (
        <div className="absolute bottom-4 left-4 z-[1000] max-w-[260px] rounded-lg border border-slate-200 bg-white/95 p-3 text-xs shadow-md">
          <div className="flex items-center justify-between gap-3">
            <strong className="text-slate-800">CivicPulse Live Map</strong>
            <button
              type="button"
              onClick={() => setShowInfo(false)}
              className="text-slate-500 hover:text-slate-900"
              aria-label="Close map information"
            >
              ×
            </button>
          </div>
          <p className="mt-1 text-slate-600">
            OpenStreetMap view centered on Pune. Exact complaint pins will
            appear once geographical coordinates are collected.
          </p>
        </div>
      )}
    </div>
  );
}
