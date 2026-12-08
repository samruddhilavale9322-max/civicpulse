import type {
  Complaint,
  ComplaintCategory,
  ComplaintPriority,
  ComplaintStatus,
  DemoUser,
  NotificationItem,
  WeeklyTrendPoint,
} from '@/types/complaint';
import { createMockEvidencePreview } from '@/utils/previewImage';

export const DEMO_CITIZEN_USER: DemoUser = {
  id: 'citizen-101',
  name: 'Elena Rostova',
  email: 'elena.rostova@civicmail.org',
  role: 'citizen',
  ward: 'Ward 3 — Midtown East',
};

export const DEMO_ADMIN_USER: DemoUser = {
  id: 'admin-01',
  name: 'Marcus Vance',
  email: 'm.vance@cityops.gov',
  role: 'admin',
  ward: 'Citywide Operations',
  department: 'Municipal Command Center',
};

export const WEEKLY_TREND_DATA: WeeklyTrendPoint[] = [
  { day: 'Mon', submitted: 14, resolved: 11 },
  { day: 'Tue', submitted: 18, resolved: 15 },
  { day: 'Wed', submitted: 12, resolved: 16 },
  { day: 'Thu', submitted: 21, resolved: 17 },
  { day: 'Fri', submitted: 16, resolved: 19 },
  { day: 'Sat', submitted: 9, resolved: 12 },
  { day: 'Sun', submitted: 8, resolved: 10 },
];

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'cp-2026-1042',
    trackingCode: 'CP-1042',
    title: 'Deep arterial pothole damaging morning bus lane',
    description:
      'A 1.2-meter crater has opened near the westbound transit shelter on Market & 5th. Multiple buses and cyclists are swerving into adjacent lanes to avoid axle damage.',
    category: 'roads',
    priority: 'critical',
    status: 'in_progress',
    location: {
      address: '512 Market St, near Westbound Transit Bay',
      ward: 'Ward 1 — Downtown Core',
      landmark: 'Central Metro Plaza',
      coordinatesLabel: '37.7897° N, 122.4014° W',
      mapX: 48,
      mapY: 42,
    },
    reporterId: 'citizen-101',
    reporterName: 'Elena Rostova',
    assignedDepartment: 'Public Works & Highways',
    upvotes: 64,
    upvotedByCurrentUser: true,
    slaHoursRemaining: 6,
    attachments: [
      {
        id: 'att-1',
        name: 'market-st-pothole-wide.jpg',
        caption: 'Westbound bus lane depression (approx. 1.2m width)',
        previewUrl: createMockEvidencePreview(
          'Market St & 5th — Pothole Crater',
          'Captured Dec 6 · Ward 1 Downtown Core',
          '#DC2626',
        ),
      },
      {
        id: 'att-2',
        name: 'transit-lane-damage.jpg',
        caption: 'Edge spalling adjacent to metro shelter curb',
        previewUrl: createMockEvidencePreview(
          'Transit Bay Edge Spalling',
          'Captured Dec 6 · Safety Cone Perimeter',
          '#F59E0B',
        ),
      },
    ],
    createdAt: '2026-12-06T08:15:00Z',
    updatedAt: '2026-12-08T07:45:00Z',
    timeline: [
      {
        id: 'tl-1',
        status: 'submitted',
        title: 'Issue submitted by resident',
        description: 'Logged with 2 photographic attachments and geo-pin.',
        actor: 'Elena Rostova',
        timestamp: '2026-12-06T08:15:00Z',
      },
      {
        id: 'tl-2',
        status: 'in_review',
        title: 'Triaged as Critical Priority',
        description: 'Flagged for transit corridor disruption; routed to Public Works.',
        actor: 'Dispatcher K. Patel',
        timestamp: '2026-12-06T09:10:00Z',
      },
      {
        id: 'tl-3',
        status: 'in_progress',
        title: 'Asphalt crew dispatched',
        description: 'Road crew #14 placed safety cones and scheduled hot-mix resurfacing.',
        actor: 'Public Works & Highways',
        timestamp: '2026-12-08T07:45:00Z',
      },
    ],
    comments: [
      {
        id: 'cm-1',
        author: 'Public Works & Highways',
        role: 'admin',
        message: 'Temporary steel plate installed overnight; permanent hot-mix patch scheduled for 14:00 today.',
        timestamp: '2026-12-08T07:50:00Z',
      },
    ],
  },
  {
    id: 'cp-2026-1041',
    trackingCode: 'CP-1041',
    title: 'Four consecutive LED streetlights out along Cedar Ave',
    description:
      'Streetlamps #44 through #47 along the pedestrian school crossing have been completely dark for three nights, creating low visibility after 17:30.',
    category: 'lighting',
    priority: 'high',
    status: 'in_review',
    location: {
      address: '1420 Cedar Ave, Crosswalk B',
      ward: 'Ward 3 — Midtown East',
      landmark: 'Midtown Elementary School',
      coordinatesLabel: '37.7842° N, 122.3921° W',
      mapX: 66,
      mapY: 36,
    },
    reporterId: 'citizen-101',
    reporterName: 'Elena Rostova',
    assignedDepartment: 'Electrical & Grid Ops',
    upvotes: 39,
    upvotedByCurrentUser: false,
    slaHoursRemaining: 14,
    attachments: [
      {
        id: 'att-3',
        name: 'cedar-ave-night-view.jpg',
        caption: 'Unlit school crosswalk facing eastbound traffic',
        previewUrl: createMockEvidencePreview(
          'Cedar Ave Streetlamp Outage',
          'Captured Dec 6 · Poles #44–#47 Offline',
          '#F59E0B',
        ),
      },
    ],
    createdAt: '2026-12-06T19:20:00Z',
    updatedAt: '2026-12-07T11:30:00Z',
    timeline: [
      {
        id: 'tl-4',
        status: 'submitted',
        title: 'Issue submitted by resident',
        description: 'Reported dark pedestrian crossing near Midtown Elementary.',
        actor: 'Elena Rostova',
        timestamp: '2026-12-06T19:20:00Z',
      },
      {
        id: 'tl-5',
        status: 'in_review',
        title: 'Assigned to Electrical & Grid Ops',
        description: 'Feeder circuit diagnostic queued for evening bucket truck.',
        actor: 'Dispatcher M. Vance',
        timestamp: '2026-12-07T11:30:00Z',
      },
    ],
    comments: [],
  },
  {
    id: 'cp-2026-1040',
    trackingCode: 'CP-1040',
    title: 'Storm drain blockage causing curb flooding',
    description:
      'Leaves and construction silt have sealed the corner storm grate, leaving standing water across the wheelchair ramp after light rain.',
    category: 'water',
    priority: 'high',
    status: 'submitted',
    location: {
      address: '88 Harbor Blvd & Pier St',
      ward: 'Ward 2 — Harborview',
      landmark: 'Harborview Ferry Terminal',
      coordinatesLabel: '37.7955° N, 122.4110° W',
      mapX: 25,
      mapY: 58,
    },
    reporterId: 'citizen-204',
    reporterName: 'David Kim',
    assignedDepartment: 'Water Utility Board',
    upvotes: 28,
    upvotedByCurrentUser: false,
    slaHoursRemaining: 18,
    attachments: [
      {
        id: 'att-4',
        name: 'storm-drain-pooling.jpg',
        caption: 'Curbside pooling over ADA ramp',
        previewUrl: createMockEvidencePreview(
          'Harbor Blvd Storm Grate',
          'Captured Dec 7 · Ward 2 Harborview',
          '#2563EB',
        ),
      },
    ],
    createdAt: '2026-12-07T14:05:00Z',
    updatedAt: '2026-12-07T14:05:00Z',
    timeline: [
      {
        id: 'tl-6',
        status: 'submitted',
        title: 'Issue submitted by resident',
        description: 'Flooded ADA curb ramp logged by resident.',
        actor: 'David Kim',
        timestamp: '2026-12-07T14:05:00Z',
      },
    ],
    comments: [],
  },
  {
    id: 'cp-2026-1039',
    trackingCode: 'CP-1039',
    title: 'Overflowing commercial recycling cluster behind Civic Market',
    description:
      'Missed Tuesday pickup has caused overflowing bins and wind-blown litter along the alley entrance.',
    category: 'sanitation',
    priority: 'medium',
    status: 'resolved',
    location: {
      address: '214 Oakridge Way, Alley North',
      ward: 'Ward 4 — Oakridge',
      landmark: 'Civic Farmers Market',
      coordinatesLabel: '37.7811° N, 122.4048° W',
      mapX: 34,
      mapY: 28,
    },
    reporterId: 'citizen-101',
    reporterName: 'Elena Rostova',
    assignedDepartment: 'Sanitation Services',
    upvotes: 17,
    upvotedByCurrentUser: true,
    slaHoursRemaining: 0,
    attachments: [
      {
        id: 'att-5',
        name: 'alley-bins-resolved.jpg',
        caption: 'Cleared alley entrance after pressure wash',
        previewUrl: createMockEvidencePreview(
          'Oakridge Market Alley',
          'Resolved Dec 5 · Sanitation Crew #07',
          '#16A34A',
        ),
      },
    ],
    createdAt: '2026-12-03T10:12:00Z',
    updatedAt: '2026-12-05T16:40:00Z',
    timeline: [
      {
        id: 'tl-7',
        status: 'submitted',
        title: 'Issue submitted by resident',
        description: 'Reported missed municipal collection.',
        actor: 'Elena Rostova',
        timestamp: '2026-12-03T10:12:00Z',
      },
      {
        id: 'tl-8',
        status: 'in_progress',
        title: 'Special sweep vehicle dispatched',
        description: 'Route supervisor added emergency pickup stop.',
        actor: 'Sanitation Services',
        timestamp: '2026-12-04T08:00:00Z',
      },
      {
        id: 'tl-9',
        status: 'resolved',
        title: 'Area cleared and sanitized',
        description: 'All 6 bins emptied and alley pressure-washed.',
        actor: 'Sanitation Crew #07',
        timestamp: '2026-12-05T16:40:00Z',
      },
    ],
    comments: [
      {
        id: 'cm-2',
        author: 'Elena Rostova',
        role: 'citizen',
        message: 'Thank you for the fast cleanup before the weekend market!',
        timestamp: '2026-12-05T18:10:00Z',
      },
    ],
  },
  {
    id: 'cp-2026-1038',
    trackingCode: 'CP-1038',
    title: 'Malfunctioning pedestrian signal timing at Tech Park Crossing',
    description:
      'Walk signal remains red for over 4 minutes during evening rush hour, prompting pedestrians to cross against turning traffic.',
    category: 'traffic',
    priority: 'critical',
    status: 'in_progress',
    location: {
      address: '900 Innovation Pkwy & River Rd',
      ward: 'Ward 5 — Riverside Tech Park',
      landmark: 'Riverside Biotech Campus',
      coordinatesLabel: '37.7764° N, 122.3879° W',
      mapX: 78,
      mapY: 64,
    },
    reporterId: 'citizen-312',
    reporterName: 'Priya Nair',
    assignedDepartment: 'Urban Mobility Dept',
    upvotes: 82,
    upvotedByCurrentUser: false,
    slaHoursRemaining: 4,
    attachments: [
      {
        id: 'att-6',
        name: 'signal-controller-panel.jpg',
        caption: 'Intersection controller cabinet & crosswalk phase',
        previewUrl: createMockEvidencePreview(
          'Tech Park Signal Timing',
          'Captured Dec 7 · Ward 5 Riverside',
          '#DC2626',
        ),
      },
    ],
    createdAt: '2026-12-07T07:55:00Z',
    updatedAt: '2026-12-08T06:20:00Z',
    timeline: [
      {
        id: 'tl-10',
        status: 'submitted',
        title: 'Issue submitted by resident',
        description: 'Signal cycle anomaly reported during commute.',
        actor: 'Priya Nair',
        timestamp: '2026-12-07T07:55:00Z',
      },
      {
        id: 'tl-11',
        status: 'in_progress',
        title: 'Traffic engineer inspecting controller',
        description: 'Loop detector fault identified; timing override applied.',
        actor: 'Urban Mobility Dept',
        timestamp: '2026-12-08T06:20:00Z',
      },
    ],
    comments: [],
  },
  {
    id: 'cp-2026-1037',
    trackingCode: 'CP-1037',
    title: 'Damaged playground fence latch at Northgate Commons',
    description:
      'Self-closing safety gate facing the parking lot no longer latches, posing a hazard for toddlers.',
    category: 'parks',
    priority: 'medium',
    status: 'in_review',
    location: {
      address: '305 Northgate Commons Dr',
      ward: 'Ward 6 — Northgate',
      landmark: 'Northgate Community Park',
      coordinatesLabel: '37.8012° N, 122.3990° W',
      mapX: 54,
      mapY: 18,
    },
    reporterId: 'citizen-101',
    reporterName: 'Elena Rostova',
    assignedDepartment: 'Parks & Recreation',
    upvotes: 21,
    upvotedByCurrentUser: false,
    slaHoursRemaining: 28,
    attachments: [
      {
        id: 'att-7',
        name: 'fence-latch-broken.jpg',
        caption: 'North parking perimeter gate hinge & latch',
        previewUrl: createMockEvidencePreview(
          'Northgate Park Perimeter Gate',
          'Captured Dec 5 · Ward 6 Northgate',
          '#2563EB',
        ),
      },
    ],
    createdAt: '2026-12-05T15:40:00Z',
    updatedAt: '2026-12-06T12:15:00Z',
    timeline: [
      {
        id: 'tl-12',
        status: 'submitted',
        title: 'Issue submitted by resident',
        description: 'Playground perimeter latch issue reported.',
        actor: 'Elena Rostova',
        timestamp: '2026-12-05T15:40:00Z',
      },
      {
        id: 'tl-13',
        status: 'in_review',
        title: 'Maintenance work order created',
        description: 'Hardware replacement assigned to Parks Carpentry.',
        actor: 'Parks & Recreation',
        timestamp: '2026-12-06T12:15:00Z',
      },
    ],
    comments: [],
  },
  {
    id: 'cp-2026-1036',
    trackingCode: 'CP-1036',
    title: 'Suspected pressurized water main leak near Elm & 9th',
    description:
      'Clear water steadily bubbling up through sidewalk seam even during dry weather.',
    category: 'water',
    priority: 'high',
    status: 'in_progress',
    location: {
      address: '910 Elm St',
      ward: 'Ward 3 — Midtown East',
      landmark: 'Midtown Branch Library',
      coordinatesLabel: '37.7834° N, 122.3944° W',
      mapX: 61,
      mapY: 48,
    },
    reporterId: 'citizen-405',
    reporterName: 'Omar Farooq',
    assignedDepartment: 'Water Utility Board',
    upvotes: 45,
    upvotedByCurrentUser: true,
    slaHoursRemaining: 9,
    attachments: [],
    createdAt: '2026-12-06T11:00:00Z',
    updatedAt: '2026-12-07T17:10:00Z',
    timeline: [
      {
        id: 'tl-14',
        status: 'submitted',
        title: 'Issue submitted by resident',
        description: 'Continuous sidewalk water leak reported.',
        actor: 'Omar Farooq',
        timestamp: '2026-12-06T11:00:00Z',
      },
      {
        id: 'tl-15',
        status: 'in_progress',
        title: 'Acoustic leak detection underway',
        description: 'Utility crew isolating lateral valve.',
        actor: 'Water Utility Board',
        timestamp: '2026-12-07T17:10:00Z',
      },
    ],
    comments: [],
  },
  {
    id: 'cp-2026-1035',
    trackingCode: 'CP-1035',
    title: 'Faded crosswalk striping outside Harbor Medical Clinic',
    description:
      'High-visibility zebra markings have worn away completely on the north approach.',
    category: 'roads',
    priority: 'low',
    status: 'resolved',
    location: {
      address: '410 Bayside Ave',
      ward: 'Ward 2 — Harborview',
      landmark: 'Harbor Medical Clinic',
      coordinatesLabel: '37.7921° N, 122.4148° W',
      mapX: 19,
      mapY: 46,
    },
    reporterId: 'citizen-204',
    reporterName: 'David Kim',
    assignedDepartment: 'Public Works & Highways',
    upvotes: 14,
    upvotedByCurrentUser: false,
    slaHoursRemaining: 0,
    attachments: [],
    createdAt: '2026-12-01T09:30:00Z',
    updatedAt: '2026-12-04T15:00:00Z',
    timeline: [
      {
        id: 'tl-16',
        status: 'submitted',
        title: 'Issue submitted by resident',
        description: 'Requested thermoplastic repainting.',
        actor: 'David Kim',
        timestamp: '2026-12-01T09:30:00Z',
      },
      {
        id: 'tl-17',
        status: 'resolved',
        title: 'Thermoplastic crosswalk repainted',
        description: 'High-reflectivity markings completed.',
        actor: 'Public Works & Highways',
        timestamp: '2026-12-04T15:00:00Z',
      },
    ],
    comments: [],
  },
  {
    id: 'cp-2026-1034',
    trackingCode: 'CP-1034',
    title: 'Fallen oak branch obstructing bike trail',
    description:
      'Large limb from yesterday’s gusty winds blocks 70% of the paved greenway path.',
    category: 'parks',
    priority: 'medium',
    status: 'submitted',
    location: {
      address: 'Riverside Greenway Mile 2.4',
      ward: 'Ward 5 — Riverside Tech Park',
      landmark: 'South Footbridge',
      coordinatesLabel: '37.7731° N, 122.3852° W',
      mapX: 82,
      mapY: 74,
    },
    reporterId: 'citizen-518',
    reporterName: 'Hannah Brooks',
    assignedDepartment: 'Parks & Recreation',
    upvotes: 19,
    upvotedByCurrentUser: false,
    slaHoursRemaining: 22,
    attachments: [],
    createdAt: '2026-12-07T16:45:00Z',
    updatedAt: '2026-12-07T16:45:00Z',
    timeline: [
      {
        id: 'tl-18',
        status: 'submitted',
        title: 'Issue submitted by resident',
        description: 'Bike lane obstruction logged.',
        actor: 'Hannah Brooks',
        timestamp: '2026-12-07T16:45:00Z',
      },
    ],
    comments: [],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Crew Dispatched — CP-1042',
    message: 'Public Works & Highways began asphalt prep on Market St.',
    timestamp: '2026-12-08T07:45:00Z',
    read: false,
    complaintId: 'cp-2026-1042',
  },
  {
    id: 'notif-2',
    title: 'SLA Alert — CP-1038',
    message: 'Traffic signal outage at Riverside Tech Park has 4h SLA remaining.',
    timestamp: '2026-12-08T06:20:00Z',
    read: false,
    complaintId: 'cp-2026-1038',
  },
  {
    id: 'notif-3',
    title: 'Issue Resolved — CP-1039',
    message: 'Sanitation Services cleared Oakridge Way recycling cluster.',
    timestamp: '2026-12-05T16:40:00Z',
    read: true,
    complaintId: 'cp-2026-1039',
  },
];

export interface ComplaintFilters {
  query: string;
  status: ComplaintStatus | 'all';
  category: ComplaintCategory | 'all';
  priority: ComplaintPriority | 'all';
  sortBy: 'newest' | 'upvotes' | 'priority';
}

const PRIORITY_WEIGHT: Record<ComplaintPriority, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

export function filterAndSortComplaints(
  items: Complaint[],
  filters: ComplaintFilters,
): Complaint[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (filters.status !== 'all' && item.status !== filters.status) {
      return false;
    }
    if (filters.category !== 'all' && item.category !== filters.category) {
      return false;
    }
    if (filters.priority !== 'all' && item.priority !== filters.priority) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.trackingCode.toLowerCase().includes(normalizedQuery) ||
      item.location.address.toLowerCase().includes(normalizedQuery) ||
      item.location.ward.toLowerCase().includes(normalizedQuery) ||
      item.assignedDepartment.toLowerCase().includes(normalizedQuery)
    );
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === 'upvotes') {
      return b.upvotes - a.upvotes;
    }
    if (filters.sortBy === 'priority') {
      const diff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      if (diff !== 0) return diff;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export function computeCivicMetrics(complaints: Complaint[]) {
  const total = complaints.length;
  const open = complaints.filter(
    (c) => c.status === 'submitted' || c.status === 'in_review' || c.status === 'in_progress',
  ).length;
  const resolved = complaints.filter((c) => c.status === 'resolved').length;
  const criticalOpen = complaints.filter(
    (c) => c.priority === 'critical' && c.status !== 'resolved' && c.status !== 'rejected',
  ).length;
  const slaAtRisk = complaints.filter(
    (c) =>
      c.status !== 'resolved' &&
      c.status !== 'rejected' &&
      c.slaHoursRemaining > 0 &&
      c.slaHoursRemaining <= 12,
  ).length;

  const byCategory = (
    ['roads', 'lighting', 'sanitation', 'water', 'parks', 'traffic'] as ComplaintCategory[]
  ).map((category) => ({
    category,
    count: complaints.filter((c) => c.category === category).length,
  }));

  return {
    total,
    open,
    resolved,
    criticalOpen,
    slaAtRisk,
    resolutionRate: total > 0 ? Math.round((resolved / total) * 100) : 0,
    byCategory,
  };
}
