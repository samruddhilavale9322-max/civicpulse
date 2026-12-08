import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from 'firebase/storage';
import type { UploadTaskSnapshot } from 'firebase/storage';
import { getFirebaseStorage } from '@/lib/firebase';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export interface UploadEvidenceOptions {
  userId: string;
  complaintId: string;
  file: File;
  onProgress?: (percent: number) => void;
}

export interface UploadedEvidence {
  storagePath: string;
  downloadUrl: string;
  fileName: string;
}

/**
 * Typed Firebase Storage service for complaint image uploads and cleanup.
 */
export const storageService = {
  validateImageFile(file: File): void {
    if (!file.type.startsWith('image/')) {
      throw new Error(`Unsupported file type "${file.type}". Please upload an image.`);
    }
    if (file.size > MAX_IMAGE_BYTES) {
      throw new Error('Image exceeds the 5 MB upload limit.');
    }
  },

  async uploadComplaintImage({
    userId,
    complaintId,
    file,
    onProgress,
  }: UploadEvidenceOptions): Promise<UploadedEvidence> {
    this.validateImageFile(file);

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `complaints/${userId}/${complaintId}/${Date.now()}_${safeName}`;
    const storageRef = ref(getFirebaseStorage(), storagePath);
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: file.type,
    });

    await new Promise<void>((resolve, reject) => {
      uploadTask.on(
        'state_changed',
        (snapshot: UploadTaskSnapshot) => {
          if (onProgress && snapshot.totalBytes > 0) {
            const pct = Math.round(
              (snapshot.bytesTransferred / snapshot.totalBytes) * 100,
            );
            onProgress(pct);
          }
        },
        (error) => reject(error),
        () => resolve(),
      );
    });

    const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);

    return {
      storagePath,
      downloadUrl,
      fileName: file.name,
    };
  },

  async deleteComplaintImage(storagePath: string): Promise<void> {
    const fileRef = ref(getFirebaseStorage(), storagePath);
    await deleteObject(fileRef);
  },
};
