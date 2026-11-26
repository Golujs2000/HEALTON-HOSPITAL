import { X, CheckCircle, Clock, Trash2, Phone, Calendar } from 'lucide-react';
import { removeAppointment, updateAppointmentStatus } from '../firebase/appointmentService';
import { isFirebaseConfigured } from '../firebase/config';

const STATUS_BADGE = {
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
  completed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  cancelled: 'bg-slate-100 text-slate-600 border-slate-200',
};

export default function ReceptionDrawer({ open, onClose, appointments, onRefresh }) {
  if (!open) return null;

  async function handleStatusChange(id, status) {
    await updateAppointmentStatus(id, status);
    onRefresh();
  }

  async function handleDelete(id) {
    await removeAppointment(id);
    onRefresh();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/30 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <h3 className="font-display text-lg font-bold text-[#0e1d5b]">
              Reception Desk — Appointments
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {isFirebaseConfigured
                ? 'Synced with Cloud Firestore'
                : 'Local Demo Mode (connect .env for live Firestore sync)'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
            aria-label="Close reception desk"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-16 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
              <Clock className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="font-semibold text-slate-700 mt-3">No appointments yet</p>
              <p className="text-xs text-slate-500 mt-1">
                New patient bookings and lab home collection requests will appear here.
              </p>
            </div>
          ) : (
            appointments.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#0e1d5b]">{item.patientName}</span>
                      <span className="text-xs font-mono text-slate-500">
                        {item.referenceId}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#0f7b43] mt-0.5">
                      {item.department} • {item.visitType}
                    </p>
                  </div>
                  <span
                    className={`text-[11px] font-bold uppercase px-2.5 py-1 rounded-full border ${
                      STATUS_BADGE[item.status] || STATUS_BADGE.pending
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    {item.phone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {item.preferredDate}
                  </span>
                  {item.age && (
                    <span>
                      Age: {item.age} ({item.gender})
                    </span>
                  )}
                </div>

                {item.notes && (
                  <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    {item.notes}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStatusChange(item.id, 'confirmed')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold cursor-pointer"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(item.id, 'completed')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold cursor-pointer"
                    >
                      Complete
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-red-50 text-red-600 text-xs font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
