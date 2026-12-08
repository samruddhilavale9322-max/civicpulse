import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import type {
  CollectionReference,
  FirestoreDataConverter,
  QueryDocumentSnapshot,
  SnapshotOptions,
  Unsubscribe,
} from 'firebase/firestore';
import { getFirestoreDb } from '@/lib/firebase';
import {
  FIRESTORE_COLLECTIONS,
  type Complaint,
  type ComplaintStatus,
  type CreateComplaintRecordInput,
  type CreateStatusHistoryInput,
  type CreateUserInput,
  type StatusHistory,
  type User,
} from '@/types/models';

function createTypedConverter<T extends object>(): FirestoreDataConverter<T> {
  return {
    toFirestore(data: T) {
      return data;
    },
    fromFirestore(
      snapshot: QueryDocumentSnapshot,
      options: SnapshotOptions,
    ): T {
      const data = snapshot.data(options);
      return {
        ...data,
        id: snapshot.id,
      } as T;
    },
  };
}

const userConverter: FirestoreDataConverter<User> = {
  toFirestore(user: User) {
    return user;
  },
  fromFirestore(snapshot: QueryDocumentSnapshot, options: SnapshotOptions): User {
    const data = snapshot.data(options);
    return {
      ...data,
      uid: snapshot.id,
    } as User;
  },
};

const complaintConverter = createTypedConverter<Complaint>();
const statusHistoryConverter = createTypedConverter<StatusHistory>();

export function getUsersCollection(): CollectionReference<User> {
  return collection(
    getFirestoreDb(),
    FIRESTORE_COLLECTIONS.USERS,
  ).withConverter(userConverter);
}

export function getComplaintsCollection(): CollectionReference<Complaint> {
  return collection(
    getFirestoreDb(),
    FIRESTORE_COLLECTIONS.COMPLAINTS,
  ).withConverter(complaintConverter);
}

export function getStatusHistoryCollection(): CollectionReference<StatusHistory> {
  return collection(
    getFirestoreDb(),
    FIRESTORE_COLLECTIONS.STATUS_HISTORY,
  ).withConverter(statusHistoryConverter);
}

/**
 * Typed Cloud Firestore service layer for users, complaints, and statusHistory.
 */
export const firestoreService = {
  async upsertUserProfile(input: CreateUserInput): Promise<void> {
    const now = new Date().toISOString();
    const userDoc = doc(getUsersCollection(), input.uid);
    const existing = await getDoc(userDoc);

    const payload: User = {
      ...input,
      createdAt: existing.exists() ? existing.data().createdAt : now,
      updatedAt: now,
    };

    await setDoc(userDoc, payload, { merge: true });
  },

  async getUserProfile(uid: string): Promise<User | null> {
    const snap = await getDoc(doc(getUsersCollection(), uid));
    return snap.exists() ? snap.data() : null;
  },

  async createComplaint(
    input: CreateComplaintRecordInput,
    actorName: string,
  ): Promise<string> {
    const now = new Date().toISOString();
    const docRef = await addDoc(getComplaintsCollection(), {
      ...input,
      id: '',
      status: 'submitted',
      upvotes: 1,
      upvotedBy: [input.reporterId],
      createdAt: now,
      updatedAt: now,
    });

    await addDoc(getStatusHistoryCollection(), {
      id: '',
      complaintId: docRef.id,
      newStatus: 'submitted',
      note: 'Complaint submitted by resident.',
      updatedByUid: input.reporterId,
      updatedByName: actorName,
      updatedByRole: 'citizen',
      createdAt: now,
    });

    return docRef.id;
  },

  async getComplaintById(complaintId: string): Promise<Complaint | null> {
    const snap = await getDoc(doc(getComplaintsCollection(), complaintId));
    return snap.exists() ? snap.data() : null;
  },

  async listComplaintsByReporter(reporterId: string): Promise<Complaint[]> {
    const q = query(
      getComplaintsCollection(),
      where('reporterId', '==', reporterId),
      orderBy('createdAt', 'desc'),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data());
  },

  subscribeToAllComplaints(
    onData: (complaints: Complaint[]) => void,
    onError?: (error: Error) => void,
  ): Unsubscribe {
    const q = query(getComplaintsCollection(), orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snap) => onData(snap.docs.map((d) => d.data())),
      (err) => onError?.(err),
    );
  },

  async updateComplaintStatus(
    complaintId: string,
    previousStatus: ComplaintStatus,
    newStatus: ComplaintStatus,
    historyMeta: Omit<CreateStatusHistoryInput, 'complaintId' | 'newStatus' | 'previousStatus'>,
  ): Promise<void> {
    const now = new Date().toISOString();
    const complaintRef = doc(getComplaintsCollection(), complaintId);

    await updateDoc(complaintRef, {
      status: newStatus,
      updatedAt: now,
      ...(newStatus === 'resolved' ? { resolvedAt: now } : {}),
    });

    await addDoc(getStatusHistoryCollection(), {
      id: '',
      complaintId,
      previousStatus,
      newStatus,
      ...historyMeta,
      createdAt: now,
    });
  },

  async toggleComplaintUpvote(
    complaintId: string,
    uid: string,
    currentlyUpvoted: boolean,
  ): Promise<void> {
    const complaintRef = doc(getComplaintsCollection(), complaintId);
    await updateDoc(complaintRef, {
      upvotes: increment(currentlyUpvoted ? -1 : 1),
      upvotedBy: currentlyUpvoted ? arrayRemove(uid) : arrayUnion(uid),
      updatedAt: new Date().toISOString(),
    });
  },

  async getStatusHistoryForComplaint(
    complaintId: string,
  ): Promise<StatusHistory[]> {
    const q = query(
      getStatusHistoryCollection(),
      where('complaintId', '==', complaintId),
      orderBy('createdAt', 'asc'),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data());
  },
};
