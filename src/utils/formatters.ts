import {
  Construction,
  Droplets,
  Lightbulb,
  TrafficCone,
  Trash2,
  Trees,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type {
  Complaint,
  ComplaintCategory,
  ComplaintPriority,
  ComplaintStatus,
} from '@/types/complaint';

export const STATUS_META: Record<
  ComplaintStatus,
  { label: string; className: string; dotClassName: string; stepIndex: number }
> = {
  submitted: {
    label: 'Submitted',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
    dotClassName: 'bg-slate-500',
    stepIndex: 0,
  },
  in_review: {
    label: 'In Review',
    className: 'bg-blue-50 text-[#2563EB] border-blue-200',
    dotClassName: 'bg-[#2563EB]',
    stepIndex: 1,
  },
  in_progress: {
    label: 'In Progress',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClassName: 'bg-[#F59E0B]',
    stepIndex: 2,
  },
  resolved: {
    label: 'Resolved',
    className: 'bg-green-50 text-[#16A34A] border-green-200',
    dotClassName: 'bg-[#16A34A]',
    stepIndex: 3,
  },
  rejected: {
    label: 'Closed / Invalid',
    className: 'bg-red-50 text-[#DC2626] border-red-200',
    dotClassName: 'bg-[#DC2626]',
    stepIndex: 3,
  },
};

export const PRIORITY_META: Record<
  ComplaintPriority,
  { label: string; className: string }
> = {
  low: {
    label: 'Low',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  medium: {
    label: 'Medium',
    className: 'bg-blue-50 text-[#2563EB] border-blue-200',
  },
  high: {
    label: 'High',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  critical: {
    label: 'Critical',
    className: 'bg-red-50 text-[#DC2626] border-red-200',
  },
};

export const CATEGORY_META: Record<
  ComplaintCategory,
  {
    label: string;
    shortLabel: string;
    department: string;
    description: string;
    icon: LucideIcon;
  }
> = {
  roads: {
    label: 'Roads & Potholes',
    shortLabel: 'Roads',
    department: 'Public Works & Highways',
    description: 'Pavement damage, sinkholes, crosswalk wear',
    icon: Construction,
  },
  lighting: {
    label: 'Street Lighting',
    shortLabel: 'Lighting',
    department: 'Electrical & Grid Ops',
    description: 'Outages, flickering poles, dark crosswalks',
    icon: Lightbulb,
  },
  sanitation: {
    label: 'Waste & Sanitation',
    shortLabel: 'Sanitation',
    department: 'Sanitation Services',
    description: 'Missed pickups, overflowing public bins',
    icon: Trash2,
  },
  water: {
    label: 'Water & Drainage',
    shortLabel: 'Water',
    department: 'Water Utility Board',
    description: 'Pipe leaks, clogged storm grates, pooling',
    icon: Droplets,
  },
  parks: {
    label: 'Parks & Public Spaces',
    shortLabel: 'Parks',
    department: 'Parks & Recreation',
    description: 'Fallen limbs, playground safety, trails',
    icon: Trees,
  },
  traffic: {
    label: 'Traffic Signals & Signage',
    shortLabel: 'Traffic',
    department: 'Urban Mobility Dept',
    description: 'Faulty signals, downed signs, timing bugs',
    icon: TrafficCone,
  },
};

export const DEPARTMENTS = [
  'Public Works & Highways',
  'Electrical & Grid Ops',
  'Sanitation Services',
  'Water Utility Board',
  'Parks & Recreation',
  'Urban Mobility Dept',
] as const;

export const WARDS = [
  'Ward 1 — Downtown Core',
  'Ward 2 — Harborview',
  'Ward 3 — Midtown East',
  'Ward 4 — Oakridge',
  'Ward 5 — Riverside Tech Park',
  'Ward 6 — Northgate',
] as const;

export const MOCK_LOCATION_PRESETS = [
  {
    label: 'Market St & 5th Transit Bay',
    address: '512 Market St, Westbound Bay',
    ward: 'Ward 1 — Downtown Core',
    landmark: 'Central Metro Plaza',
    coordinatesLabel: '37.7897° N, 122.4014° W',
    mapX: 48,
    mapY: 42,
  },
  {
    label: 'Cedar Ave School Crossing',
    address: '1420 Cedar Ave, Crosswalk B',
    ward: 'Ward 3 — Midtown East',
    landmark: 'Midtown Elementary',
    coordinatesLabel: '37.7842° N, 122.3921° W',
    mapX: 66,
    mapY: 36,
  },
  {
    label: 'Harbor Blvd Pier Ramp',
    address: '88 Harbor Blvd & Pier St',
    ward: 'Ward 2 — Harborview',
    landmark: 'Harborview Ferry Terminal',
    coordinatesLabel: '37.7955° N, 122.4110° W',
    mapX: 25,
    mapY: 58,
  },
  {
    label: 'Innovation Pkwy Crossing',
    address: '900 Innovation Pkwy & River Rd',
    ward: 'Ward 5 — Riverside Tech Park',
    landmark: 'Riverside Biotech Campus',
    coordinatesLabel: '37.7764° N, 122.3879° W',
    mapX: 78,
    mapY: 64,
  },
] as const;

export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function formatShortDate(isoString: string): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function exportComplaintsToCsv(complaints: Complaint[]): void {
  const headers = [
    'Tracking Code',
    'Title',
    'Category',
    'Priority',
    'Status',
    'Ward',
    'Address',
    'Department',
    'Upvotes',
    'Updated At',
  ];

  const escapeCell = (value: string | number) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const rows = complaints.map((item) =>
    [
      item.trackingCode,
      item.title,
      CATEGORY_META[item.category].label,
      PRIORITY_META[item.priority].label,
      STATUS_META[item.status].label,
      item.location.ward,
      item.location.address,
      item.assignedDepartment,
      item.upvotes,
      formatDateTime(item.updatedAt),
    ]
      .map(escapeCell)
      .join(','),
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'civicpulse-complaints-export.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
