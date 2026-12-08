import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import type {
  Unsubscribe,
  User as FirebaseAuthUser,
  UserCredential,
} from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase';

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisterAuthInput extends AuthCredentials {
  displayName: string;
}

/**
 * Typed Firebase Authentication service wrappers (wired into UI in Phase 5).
 */
export const firebaseAuthService = {
  async signIn({ email, password }: AuthCredentials): Promise<UserCredential> {
    const auth = getFirebaseAuth();
    return signInWithEmailAndPassword(auth, email.trim(), password);
  },

  async register({
    email,
    password,
    displayName,
  }: RegisterAuthInput): Promise<UserCredential> {
    const auth = getFirebaseAuth();
    const credential = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password,
    );
    if (displayName.trim()) {
      await updateProfile(credential.user, {
        displayName: displayName.trim(),
      });
    }
    return credential;
  },

  async signOutUser(): Promise<void> {
    const auth = getFirebaseAuth();
    return signOut(auth);
  },

  async sendPasswordReset(email: string): Promise<void> {
    const auth = getFirebaseAuth();
    return sendPasswordResetEmail(auth, email.trim());
  },

  subscribeToAuthState(
    callback: (user: FirebaseAuthUser | null) => void,
  ): Unsubscribe {
    const auth = getFirebaseAuth();
    return onAuthStateChanged(auth, callback);
  },

  getCurrentAuthUser(): FirebaseAuthUser | null {
    const auth = getFirebaseAuth();
    return auth.currentUser;
  },
};
