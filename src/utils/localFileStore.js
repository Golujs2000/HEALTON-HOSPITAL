import { INITIAL_HOSPITAL_DATA } from '../data/initialHospitalData';

const STORAGE_KEY = 'healton_hospital_local_db_v1';

let linkedFileHandle = null;

/**
 * Loads hospital data from localStorage, or falls back to initial seed data.
 */
export function loadHospitalDataSync() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_HOSPITAL_DATA));
      return structuredClone(INITIAL_HOSPITAL_DATA);
    }
    const parsed = JSON.parse(raw);
    return {
      settings: { ...INITIAL_HOSPITAL_DATA.settings, ...parsed.settings },
      doctors: Array.isArray(parsed.doctors) ? parsed.doctors : INITIAL_HOSPITAL_DATA.doctors,
      appointments: Array.isArray(parsed.appointments)
        ? parsed.appointments
        : INITIAL_HOSPITAL_DATA.appointments,
    };
  } catch {
    return structuredClone(INITIAL_HOSPITAL_DATA);
  }
}

/**
 * Attempts to read `data/healton-db.json` when running via local Vite dev server.
 */
export async function trySyncFromLocalDevFile() {
  try {
    const res = await fetch('/api/local-file');
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.settings && Array.isArray(data.appointments)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return data;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Saves data to localStorage, and also writes to:
 * 1) Linked local `.json` file (if user connected one via File System Access API)
 * 2) Local Vite dev server `data/healton-db.json` (when running locally)
 */
export async function saveHospitalData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  if (linkedFileHandle) {
    try {
      const writable = await linkedFileHandle.createWritable();
      await writable.write(JSON.stringify(data, null, 2));
      await writable.close();
    } catch {
      // File handle permission may have expired; user can re-link in Admin
    }
  }

  try {
    await fetch('/api/local-file', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch {
    // Expected on static Firebase Hosting where /api/local-file does not exist
  }
}

export function isFileSystemAccessSupported() {
  return typeof window !== 'undefined' && 'showSaveFilePicker' in window;
}

export function getLinkedFileName() {
  return linkedFileHandle ? linkedFileHandle.name : null;
}

/**
 * Prompts reception staff to pick or create a local `.json` file on their computer
 * so all future changes auto-save directly to that file.
 */
export async function linkLocalJsonFile(currentData) {
  if (!isFileSystemAccessSupported()) {
    throw new Error('Your browser does not support direct disk linking. Use Download JSON instead.');
  }
  const handle = await window.showSaveFilePicker({
    suggestedName: 'healton-hospital-data.json',
    types: [
      {
        description: 'Healton Hospital Data (JSON)',
        accept: { 'application/json': ['.json'] },
      },
    ],
  });
  linkedFileHandle = handle;
  const writable = await handle.createWritable();
  await writable.write(JSON.stringify(currentData, null, 2));
  await writable.close();
  return handle.name;
}

/**
 * Downloads the complete hospital database as a local `.json` file.
 */
export function downloadJsonFile(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `healton-hospital-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Reads an uploaded `.json` backup file and returns the parsed hospital data.
 */
export async function importJsonFile(file) {
  const text = await file.text();
  const parsed = JSON.parse(text);
  if (!parsed || !parsed.settings || !Array.isArray(parsed.appointments)) {
    throw new Error('Invalid Healton Hospital data file.');
  }
  await saveHospitalData(parsed);
  return parsed;
}

/**
 * Exports all patient appointments to a UTF-8 BOM CSV file (opens cleanly in Excel with Hindi text).
 */
export function exportAppointmentsCsv(appointments) {
  const headers = ['Token', 'Patient Name', 'Mobile', 'Village/Address', 'Department', 'Visit Date', 'Status', 'Source', 'Notes'];
  const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

  const rows = appointments.map((a) =>
    [
      a.token,
      a.patientName,
      a.phone,
      a.village,
      a.department,
      a.preferredDate,
      a.status,
      a.source || 'Online',
      a.notes,
    ]
      .map(escapeCell)
      .join(',')
  );

  const csvContent = '\uFEFF' + [headers.map(escapeCell).join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `healton-patients-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function generateTokenNumber(existingAppointments) {
  const nextNum = 101 + existingAppointments.length;
  return `HH-${nextNum}`;
}
