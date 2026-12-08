import { createContext } from 'react';
import type {
  Complaint,
  ComplaintStatus,
  CreateComplaintInput,
  DemoUser,
  NotificationItem,
  UserRole,
} from '@/types/complaint';

export interface CivicStoreContextValue {
  complaints: Complaint[];
  currentUser: DemoUser;
  notifications: NotificationItem[];
  unreadCount: number;
  createComplaint: (input: CreateComplaintInput) => Promise<Complaint>;
  updateComplaintStatus: (
    complaintId: string,
    status: ComplaintStatus,
    note?: string,
  ) => void;
  assignDepartment: (complaintId: string, department: string) => void;
  toggleUpvote: (complaintId: string) => void;
  addComment: (complaintId: string, message: string) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  switchDemoRole: (role: UserRole) => void;
  loginDemoUser: (email: string, role: UserRole) => void;
  registerDemoUser: (name: string, email: string, ward: string) => void;
}

export const CivicStoreContext = createContext<CivicStoreContextValue | null>(null);
