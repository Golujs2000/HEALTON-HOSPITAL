import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './config';

const COLLECTION_NAME = 'appointments';
const LOCAL_STORAGE_KEY = 'healton_hospital_appointments';

function generateReferenceId() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `HH-${new Date().getFullYear().toString().slice(-2)}${random}`;
}

function readLocalAppointments() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalAppointments(items) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
}

/**
 * Creates a new patient appointment or home lab collection booking.
 * Uses Cloud Firestore when configured, otherwise falls back to localStorage.
 */
export async function createAppointment(payload) {
  const referenceId = generateReferenceId();
  const record = {
    ...payload,
    referenceId,
    status: 'pending',
    createdAtIso: new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...record,
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ...record, source: 'firestore' };
  }

  const existing = readLocalAppointments();
  const localRecord = { id: `local-${Date.now()}`, ...record, source: 'local' };
  writeLocalAppointments([localRecord, ...existing]);
  return localRecord;
}

/**
 * Fetches all appointment bookings sorted by newest first.
 */
export async function listAppointments() {
  if (isFirebaseConfigured && db) {
    const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
      source: 'firestore',
    }));
  }

  return readLocalAppointments();
}

/**
 * Updates the status of an existing appointment ('pending' | 'confirmed' | 'completed' | 'cancelled').
 */
export async function updateAppointmentStatus(id, status) {
  if (isFirebaseConfigured && db) {
    await updateDoc(doc(db, COLLECTION_NAME, id), { status });
    return;
  }

  const updated = readLocalAppointments().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  writeLocalAppointments(updated);
}

/**
 * Deletes an appointment record.
 */
export async function removeAppointment(id) {
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
    return;
  }

  const filtered = readLocalAppointments().filter((item) => item.id !== id);
  writeLocalAppointments(filtered);
}
