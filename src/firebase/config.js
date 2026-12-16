import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBPOv_UNEJ6BLXvonfjkkIkA5BpsERcoE4',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'nirviai-projects.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'nirviai-projects',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'nirviai-projects.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '592692096962',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:592692096962:web:e1ea7ce29777ab6176705b',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-NW9R9YMCQT',
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export let analytics = null;
if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {
      // Ignore analytics errors if blocked by browser privacy extensions
    });
}
