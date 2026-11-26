import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Database,
  Loader2,
  PhoneCall,
  UserCheck,
} from 'lucide-react';
import { DEPARTMENTS, HOSPITAL_INFO } from '../data/hospitalData';
import { createAppointment } from '../firebase/appointmentService';
import { isFirebaseConfigured } from '../firebase/config';

const INITIAL_FORM = {
  patientName: '',
  phone: '',
  age: '',
  gender: 'Male',
  department: DEPARTMENTS[0].name,
  visitType: 'OPD Consultation',
  preferredDate: new Date().toISOString().split('T')[0],
  notes: '',
};

export default function AppointmentSection({ preselectedDepartment, onBooked }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (preselectedDepartment) {
      setForm((prev) => ({ ...prev, department: preselectedDepartment }));
    }
  }, [preselectedDepartment]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const cleanedPhone = form.phone.replace(/\D/g, '');
    if (!form.patientName.trim()) {
      setError('Please enter the patient’s full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await createAppointment({
        ...form,
        patientName: form.patientName.trim(),
        phone: cleanedPhone,
      });
      setConfirmation(saved);
      setForm(INITIAL_FORM);
      onBooked?.();
    } catch (err) {
      setError(err?.message || 'Unable to submit booking right now. Please call us directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="book-appointment" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0f7b43]">
                Online Registration
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0e1d5b] mt-2">
                Book an Appointment or Lab Home Collection
              </h2>
              <p className="text-slate-600 mt-3 leading-relaxed">
                Reserve your OPD slot with Dr. Pawan Kumar or request an authorised Dr Lal PathLabs
                home sample collection in Jhanjharpur &amp; nearby Madhubani areas.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <UserCheck className="w-5 h-5 text-[#0f7b43] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#0e1d5b]">Priority OPD Token</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Receive an instant booking reference ID and faster check-in at reception.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <Database className="w-5 h-5 text-[#0e1d5b] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#0e1d5b]">
                    {isFirebaseConfigured
                      ? 'Connected to Cloud Firestore'
                      : 'Local Demo Storage Active'}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {isFirebaseConfigured
                      ? 'Appointments sync in real time with Healton Hospital’s Firebase backend.'
                      : 'Add your Firebase keys in .env to sync bookings live with Cloud Firestore.'}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0f7b43]">
                    24/7 Emergency Helpline
                  </p>
                  <p className="text-lg font-extrabold text-[#0e1d5b]">{HOSPITAL_INFO.phone}</p>
                </div>
                <a
                  href={`tel:${HOSPITAL_INFO.phone}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-semibold transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Now
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              {confirmation ? (
                <div className="bg-white rounded-2xl border border-emerald-200 p-6 sm:p-8 text-center space-y-4">
                  <div className="h-14 w-14 rounded-full bg-emerald-100 text-[#0f7b43] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0e1d5b]">
                    Appointment Request Confirmed
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <strong>{confirmation.patientName}</strong>. Your request for{' '}
                    <strong>{confirmation.department}</strong> on{' '}
                    <strong>{confirmation.preferredDate}</strong> has been recorded.
                  </p>
                  <div className="inline-block px-5 py-2.5 rounded-xl bg-slate-100 border border-slate-200">
                    <span className="text-xs text-slate-500 block">Booking Reference ID</span>
                    <span className="font-display text-lg font-extrabold text-[#0e1d5b]">
                      {confirmation.referenceId}
                    </span>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="px-5 py-2.5 rounded-xl bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Book Another Appointment
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                      {error}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Patient Full Name *
                      </label>
                      <input
                        type="text"
                        name="patientName"
                        value={form.patientName}
                        onChange={handleChange}
                        placeholder="e.g. Ramesh Kumar"
                        required
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        required
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Age
                      </label>
                      <input
                        type="number"
                        name="age"
                        min="0"
                        max="120"
                        value={form.age}
                        onChange={handleChange}
                        placeholder="Years"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Gender
                      </label>
                      <select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        value={form.preferredDate}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Department / Specialty *
                      </label>
                      <select
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept.id} value={dept.name}>
                            {dept.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Visit Type
                      </label>
                      <select
                        name="visitType"
                        value={form.visitType}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      >
                        <option>OPD Consultation</option>
                        <option>Trauma / Emergency Follow-up</option>
                        <option>X-Ray / ECG / Diagnostics</option>
                        <option>Dr Lal PathLabs Home Collection</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Symptoms or Notes (Optional)
                    </label>
                    <textarea
                      name="notes"
                      rows="3"
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Briefly describe joint pain, fracture, tests needed, or home address for sample collection..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] disabled:opacity-60 text-white font-semibold shadow-sm transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Submitting Booking...
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="w-5 h-5" />
                        Confirm Appointment Request
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
