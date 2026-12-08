export type ComplaintStatus =
  | 'submitted'
  | 'in_review'
  | 'in_progress'
  | 'resolved'
  | 'rejected';

export type ComplaintPriority = 'low' | 'medium' | 'high' | 'critical';

export type ComplaintCategory =
  | 'roads'
  | 'lighting'
  | 'sanitation'
  | 'water'
  | 'parks'
  | 'traffic';

export type UserRole = 'citizen' | 'admin';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  ward: string;
  department?: string;
}

export interface ComplaintLocation {
  address: string;
  ward: string;
  landmark?: string;
  coordinatesLabel: string;
  /** Normalized 0-100 coordinates used by the temporary Phase 3 interactive map */
  mapX: number;
  mapY: number;
}

export interface ComplaintAttachment {
  id: string;
  name: string;
  previewUrl: string;
  caption?: string;
}

export interface TimelineEvent {
  id: string;
  status: ComplaintStatus;
  title: string;
  description: string;
  actor: string;
  timestamp: string;
}

export interface ComplaintComment {
  id: string;
  author: string;
  role: UserRole;
  message: string;
  timestamp: string;
}

export interface Complaint {
  id: string;
  trackingCode: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  location: ComplaintLocation;
  reporterId: string;
  reporterName: string;
  assignedDepartment: string;
  upvotes: number;
  upvotedByCurrentUser?: boolean;
  slaHoursRemaining: number;
  attachments: ComplaintAttachment[];
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEvent[];
  comments: ComplaintComment[];
}

export interface CreateComplaintInput {
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  address: string;
  ward: string;
  landmark?: string;
  coordinatesLabel: string;
  mapX: number;
  mapY: number;
  attachments: ComplaintAttachment[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  complaintId?: string;
}

export interface WeeklyTrendPoint {
  day: string;
  submitted: number;
  resolved: number;
}
