import type {
  ComplaintCategory,
  ComplaintPriority,
  ComplaintStatus,
  UserRole,
} from '@/types/complaint';

export type { ComplaintStatus, ComplaintCategory, ComplaintPriority, UserRole };

export const FIRESTORE_COLLECTIONS = {
  USERS: 'users',
  COMPLAINTS: 'complaints',
  STATUS_HISTORY: 'statusHistory',
} as const;

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  ward: string;
  department?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ComplaintGeoLocation {
  address: string;
  ward: string;
  landmark?: string;
  lat?: number;
  lng?: number;
}

export interface Complaint {
  id: string;
  trackingCode: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  location: ComplaintGeoLocation;
  reporterId: string;
  reporterName: string;
  assignedDepartment: string;
  imageUrls: string[];
  upvotes: number;
  upvotedBy: string[];
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

export interface StatusHistory {
  id: string;
  complaintId: string;
  previousStatus?: ComplaintStatus;
  newStatus: ComplaintStatus;
  note: string;
  updatedByUid: string;
  updatedByName: string;
  updatedByRole: UserRole;
  createdAt: string;
}

export type CreateUserInput = Omit<User, 'createdAt' | 'updatedAt'>;

export type CreateComplaintRecordInput = Omit<
  Complaint,
  'id' | 'createdAt' | 'updatedAt' | 'upvotes' | 'upvotedBy' | 'status'
>;

export type CreateStatusHistoryInput = Omit<StatusHistory, 'id' | 'createdAt'>;
