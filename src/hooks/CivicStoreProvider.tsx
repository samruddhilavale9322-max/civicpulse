import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { CivicStoreContext } from '@/hooks/civicContext';
import { firebaseAuthService } from '@/services/firebase/authService';
import { firestoreService } from '@/services/firebase/firestoreService';
import {
  DEMO_ADMIN_USER,
  DEMO_CITIZEN_USER,
  INITIAL_COMPLAINTS,
  INITIAL_NOTIFICATIONS,
} from '@/services/mockData';
import type {
  Complaint,
  ComplaintStatus,
  CreateComplaintInput,
  DemoUser,
  NotificationItem,
  UserRole,
} from '@/types/complaint';
import { CATEGORY_META, STATUS_META } from '@/utils/formatters';

interface CivicStoreProviderProps {
  children: ReactNode;
}

/**
 * In-memory reactive store powering Phase 3 interactive workflows before Firebase integration.
 */
export function CivicStoreProvider({ children }: CivicStoreProviderProps) {
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [currentUser, setCurrentUser] = useState<DemoUser>(DEMO_CITIZEN_USER);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );

  const createComplaint: (
  input: CreateComplaintInput,
) => Promise<Complaint> = useCallback(
  async (input: CreateComplaintInput): Promise<Complaint> =>  {
    const authUser = firebaseAuthService.getCurrentAuthUser();

    if (!authUser) {
      throw new Error('Please log in before submitting a complaint.');
    }

    const now = new Date().toISOString();
    const nextNum = 1043 + complaints.length - INITIAL_COMPLAINTS.length;
    const trackingCode = `CP-${nextNum}`;
    const reporterName = authUser.displayName || currentUser.name;

    // Save the complaint permanently in Firestore.
    // Photo previews remain local because Firebase Storage is not enabled.
    const complaintId = await firestoreService.createComplaint(
      {
        trackingCode,
        title: input.title.trim(),
        description: input.description.trim(),
        category: input.category,
        priority: input.priority,
        location: {
          address: input.address.trim(),
          ward: input.ward,
          landmark: input.landmark?.trim() || undefined,
        },
        reporterId: authUser.uid,
        reporterName,
        assignedDepartment: CATEGORY_META[input.category].department,
        imageUrls: [],
      },
      reporterName,
    );

    const newComplaint: Complaint = {
      id: complaintId,
      trackingCode,
      title: input.title.trim(),
      description: input.description.trim(),
      category: input.category,
      priority: input.priority,
      status: 'submitted',
      location: {
        address: input.address.trim(),
        ward: input.ward,
        landmark: input.landmark?.trim() || undefined,
        coordinatesLabel: input.coordinatesLabel,
        mapX: input.mapX,
        mapY: input.mapY,
      },
      reporterId: authUser.uid,
      reporterName,
      assignedDepartment: CATEGORY_META[input.category].department,
      upvotes: 1,
      upvotedByCurrentUser: true,
      slaHoursRemaining: input.priority === 'critical' ? 8 : 24,
      attachments: input.attachments,
      createdAt: now,
      updatedAt: now,
      timeline: [
        {
          id: `tl-${Date.now()}`,
          status: 'submitted',
          title: 'Issue submitted by resident',
          description: `Assigned automatically to ${CATEGORY_META[input.category].department} triage queue.`,
          actor: reporterName,
          timestamp: now,
        },
      ],
      comments: [],
    };

    setComplaints((prev) => [newComplaint, ...prev]);

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Report Logged — ${trackingCode}`,
        message: `${newComplaint.title} has entered triage.`,
        timestamp: now,
        read: false,
        complaintId,
      },
      ...prev,
    ]);

    return newComplaint;
  },
  [complaints.length, currentUser.name],
);

  const updateComplaintStatus = useCallback(
    (complaintId: string, status: ComplaintStatus, note?: string) => {
      const now = new Date().toISOString();
      setComplaints((prev) =>
        prev.map((item) => {
          if (item.id !== complaintId) return item;
          const statusLabel = STATUS_META[status].label;
          return {
            ...item,
            status,
            slaHoursRemaining:
              status === 'resolved' || status === 'rejected'
                ? 0
                : item.slaHoursRemaining,
            updatedAt: now,
            timeline: [
              ...item.timeline,
              {
                id: `tl-${Date.now()}`,
                status,
                title: `Status updated to ${statusLabel}`,
                description:
                  note?.trim() ||
                  `Workflow status changed to ${statusLabel} by ${currentUser.name}.`,
                actor: currentUser.name,
                timestamp: now,
              },
            ],
          };
        }),
      );
    },
    [currentUser.name],
  );

  const assignDepartment = useCallback(
    (complaintId: string, department: string) => {
      const now = new Date().toISOString();
      setComplaints((prev) =>
        prev.map((item) => {
          if (item.id !== complaintId || item.assignedDepartment === department) {
            return item;
          }
          return {
            ...item,
            assignedDepartment: department,
            updatedAt: now,
            timeline: [
              ...item.timeline,
              {
                id: `tl-${Date.now()}`,
                status: item.status,
                title: `Reassigned to ${department}`,
                description: `Dispatch ownership transferred by ${currentUser.name}.`,
                actor: currentUser.name,
                timestamp: now,
              },
            ],
          };
        }),
      );
    },
    [currentUser.name],
  );

  const toggleUpvote = useCallback((complaintId: string) => {
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== complaintId) return item;
        const alreadyUpvoted = Boolean(item.upvotedByCurrentUser);
        return {
          ...item,
          upvotedByCurrentUser: !alreadyUpvoted,
          upvotes: alreadyUpvoted ? Math.max(0, item.upvotes - 1) : item.upvotes + 1,
        };
      }),
    );
  }, []);

  const addComment = useCallback(
    (complaintId: string, message: string) => {
      const trimmed = message.trim();
      if (!trimmed) return;
      const now = new Date().toISOString();
      setComplaints((prev) =>
        prev.map((item) => {
          if (item.id !== complaintId) return item;
          return {
            ...item,
            updatedAt: now,
            comments: [
              ...item.comments,
              {
                id: `cm-${Date.now()}`,
                author: currentUser.name,
                role: currentUser.role,
                message: trimmed,
                timestamp: now,
              },
            ],
          };
        }),
      );
    },
    [currentUser.name, currentUser.role],
  );

  const markNotificationRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n)),
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const switchDemoRole = useCallback((role: UserRole) => {
    setCurrentUser(role === 'admin' ? DEMO_ADMIN_USER : DEMO_CITIZEN_USER);
  }, []);

  const loginDemoUser = useCallback((email: string, role: UserRole) => {
    const base = role === 'admin' ? DEMO_ADMIN_USER : DEMO_CITIZEN_USER;
    setCurrentUser({
      ...base,
      email: email.trim() || base.email,
    });
  }, []);

  const registerDemoUser = useCallback(
    (name: string, email: string, ward: string) => {
      setCurrentUser({
        id: 'citizen-101',
        name: name.trim(),
        email: email.trim(),
        role: 'citizen',
        ward,
      });
    },
    [],
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const value = useMemo(
    () => ({
      complaints,
      currentUser,
      notifications,
      unreadCount,
      createComplaint,
      updateComplaintStatus,
      assignDepartment,
      toggleUpvote,
      addComment,
      markNotificationRead,
      markAllNotificationsRead,
      switchDemoRole,
      loginDemoUser,
      registerDemoUser,
    }),
    [
      complaints,
      currentUser,
      notifications,
      unreadCount,
      createComplaint,
      updateComplaintStatus,
      assignDepartment,
      toggleUpvote,
      addComment,
      markNotificationRead,
      markAllNotificationsRead,
      switchDemoRole,
      loginDemoUser,
      registerDemoUser,
    ],
  );

  return (
    <CivicStoreContext.Provider value={value}>
      {children}
    </CivicStoreContext.Provider>
  );
}
