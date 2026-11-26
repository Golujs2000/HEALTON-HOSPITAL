import {
  PhoneCall,
  CalendarCheck,
  ShieldCheck,
  Stethoscope,
  FlaskConical,
  HeartHandshake,
  MapPin,
} from 'lucide-react';
import { HOSPITAL_INFO, LEAD_DOCTOR, TRUST_HIGHLIGHTS } from '../data/hospitalData';

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-emerald-50/30 border-b border-slate-200"
    >
      {/* Subtle light geometric accent */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-100/60 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-32 -left-24 w-80 h-80 rounded-full bg-blue-100/50 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0f7b43] text-xs sm:text-sm font-semibold">
              <MapPin className="w-4 h-4" />
              <span>Jhanjharpur, Madhubani, Bihar</span>
              <span className="text-emerald-300">•</span>
              <span>24/7 Emergency &amp; Trauma Care</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e1d5b] tracking-tight leading-[1.15]">
              Trusted Orthopaedic, Trauma &amp; Multi-Speciality Care in{' '}
              <span className="text-[#0f7b43]">Jhanjharpur</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Healton Hospital delivers comprehensive healthcare with a specialized focus on{' '}
              <strong className="text-slate-800">
                fracture management, bone &amp; joint care, ligament injuries, joint replacement,
                and spine disorders
              </strong>
              — alongside General Medicine, Women’s &amp; Maternity Care, Child Healthcare, and
              authorised diagnostics.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0e1d5b] hover:bg-[#162a7a] text-white font-semibold shadow-md shadow-blue-950/10 transition-all"
              >
                <CalendarCheck className="w-5 h-5 text-emerald-300" />
                Book OPD / Lab Appointment
              </a>
              <a
                href={`tel:${HOSPITAL_INFO.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-[#0f7b43] border-2 border-[#0f7b43]/30 font-semibold transition-all"
              >
                <PhoneCall className="w-5 h-5" />
                Emergency: {HOSPITAL_INFO.phone}
              </a>
            </div>

            {/* Trust Highlights Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {TRUST_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-xs"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </p>
                  <p className="text-sm font-bold text-[#0e1d5b] mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Clinical Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/60 overflow-hidden">
              <div className="bg-gradient-to-r from-[#0e1d5b] to-[#142c7e] px-6 py-5 text-white flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    Clinical Leadership
                  </p>
                  <h2 className="font-display text-xl font-bold mt-0.5">{LEAD_DOCTOR.name}</h2>
                  <p className="text-sm text-blue-100">{LEAD_DOCTOR.qualifications}</p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Stethoscope className="w-6 h-6 text-emerald-300" />
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                  <FlaskConical className="w-5 h-5 text-[#0f7b43] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Dr Lal PathLabs Authorised Collection Centre
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Blood tests, Urine tests, Pathology, Digital X-Ray, ECG &amp; Home Sample
                      Collection.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/80">
                  <ShieldCheck className="w-5 h-5 text-[#0e1d5b] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      24/7 Orthopaedic &amp; Trauma Emergency
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Immediate fracture reduction, plaster/POP, accident &amp; sports injury care.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80">
                  <HeartHandshake className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Patient-First Care &amp; Special Concession
                    </p>
                    <p className="text-xs text-slate-700 mt-0.5">
                      {HOSPITAL_INFO.specialNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
