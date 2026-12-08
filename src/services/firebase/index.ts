export { firebaseAuthService } from '@/services/firebase/authService';
export type {
  AuthCredentials,
  RegisterAuthInput,
} from '@/services/firebase/authService';
export {
  firestoreService,
  getComplaintsCollection,
  getStatusHistoryCollection,
  getUsersCollection,
} from '@/services/firebase/firestoreService';
export { storageService } from '@/services/firebase/storageService';
export type {
  UploadedEvidence,
  UploadEvidenceOptions,
} from '@/services/firebase/storageService';
