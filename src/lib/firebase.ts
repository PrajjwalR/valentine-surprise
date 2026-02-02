import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDoc, doc, Timestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

export interface SurpriseData {
  creatorName: string;
  partnerName: string;
  age: string;
  whenMet: string;
  whereMet: string;
  message: string;
  creatorPhone?: string;
  isAccepted: boolean;
  createdAt: Timestamp;
}

export async function saveSurprise(data: Omit<SurpriseData, 'createdAt' | 'isAccepted'>) {
  try {
    const docRef = await addDoc(collection(db, 'surprises'), {
      ...data,
      isAccepted: false,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving surprise:', error);
    throw error;
  }
}

export async function acceptSurprise(id: string) {
  const { updateDoc, doc } = await import('firebase/firestore');
  try {
    const docRef = doc(db, 'surprises', id);
    await updateDoc(docRef, {
      isAccepted: true,
    });
  } catch (error) {
    console.error('Error accepting surprise:', error);
    throw error;
  }
}

export async function getSurprise(id: string) {
  try {
    const docRef = doc(db, 'surprises', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as SurpriseData;
    }
    return null;
  } catch (error) {
    console.error('Error fetching surprise:', error);
    throw error;
  }
}
