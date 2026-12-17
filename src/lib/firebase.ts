import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';

/**
 * Firebase configuration read exclusively from Vite environment variables.
 * If keys are missing, the app continues running and the Contact form
 * automatically falls back to a pre-filled `mailto:` link.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() || '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID?.trim() || '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  db = getFirestore(app);

  // Initialize optional Firebase Analytics only when measurementId is provided
  if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
    isSupported()
      .then((supported) => {
        if (supported && app) {
          getAnalytics(app);
        }
      })
      .catch(() => {
        // Silently ignore analytics block (e.g., ad blockers or private mode)
      });
  }
}

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
}

/**
 * Sends a contact message to Firestore (`contact_messages` collection).
 * Throws an explicit error if Firebase is not configured or Firestore fails.
 */
export async function submitContactMessage(payload: ContactSubmission): Promise<void> {
  if (!db) {
    throw new Error('Firebase is not configured.');
  }

  await addDoc(collection(db, 'contact_messages'), {
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
    createdAt: serverTimestamp(),
    source: 'web-portfolio',
  });
}

/**
 * Generates a safe pre-filled mailto: URL when Firebase keys are omitted
 * or when a visitor prefers emailing directly.
 */
export function buildMailtoUrl(
  recipientEmail: string,
  payload: Partial<ContactSubmission>
): string {
  const senderName = payload.name?.trim() || 'Portfolio Visitor';
  const senderEmail = payload.email?.trim();
  const bodyLines = [
    payload.message?.trim() || 'Hello Evelyn, I visited your portfolio!',
    '',
    '---',
    `From: ${senderName}`,
    ...(senderEmail ? [`Reply-To: ${senderEmail}`] : []),
  ];

  const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
