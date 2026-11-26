import { Award, CheckCircle2, PhoneCall, Stethoscope } from 'lucide-react';
import { HOSPITAL_INFO, LEAD_DOCTOR } from '../data/hospitalData';

export default function DoctorSection() {
  return (
    <section id="doctor" className="py-16 lg:py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-12">
            {/* Left Accent Panel */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#0e1d5b] via-[#132673] to-[#0f7b43] p-8 sm:p-10 text-white flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-emerald-200 text-xs font-semibold">
                  <Award className="w-4 h-4" />
                  Lead Consultant &amp; Surgeon
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-4">
                  {LEAD_DOCTOR.name}
                </h2>
                <p className="text-emerald-300 font-semibold text-base mt-1">
                  {LEAD_DOCTOR.qualifications}
                </p>
                <p className="text-blue-100 text-sm mt-2">{LEAD_DOCTOR.role}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
                <p className="text-sm text-blue-100 leading-relaxed">
                  Committed to accurate diagnosis, ethical treatment, and specialized orthopaedic
                  and trauma care for families in Jhanjharpur and across Madhubani district.
                </p>
                <a
                  href={`tel:${HOSPITAL_INFO.phone}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-emerald-300 hover:text-white transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  Consult via Helpline: {HOSPITAL_INFO.phone}
                </a>
              </div>
            </div>

            {/* Right Details */}
            <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#0f7b43]">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0e1d5b]">
                    Areas of Orthopaedic &amp; Trauma Expertise
                  </h3>
                  <p className="text-sm text-slate-500">{LEAD_DOCTOR.experience}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {LEAD_DOCTOR.specializations.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0f7b43] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-800">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#0e1d5b]">
                    Need an Orthopaedic Evaluation or Second Opinion?
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    OPD Timings: {HOSPITAL_INFO.opdHours}
                  </p>
                </div>
                <a
                  href="#book-appointment"
                  className="px-4 py-2.5 rounded-lg bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-sm font-semibold transition-colors"
                >
                  Schedule Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
