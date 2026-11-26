import { useState } from 'react';
import {
  Bone,
  HeartPulse,
  Baby,
  Users,
  Microscope,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/hospitalData';

const ICONS = {
  orthopaedics: Bone,
  'general-medicine': HeartPulse,
  'womens-maternity': Users,
  'child-care': Baby,
  diagnostics: Microscope,
};

export default function SpecialtiesSection({ onSelectDepartmentForBooking }) {
  const [activeId, setActiveId] = useState(DEPARTMENTS[0].id);
  const activeDept = DEPARTMENTS.find((d) => d.id === activeId) || DEPARTMENTS[0];
  const ActiveIcon = ICONS[activeDept.id] || Bone;

  return (
    <section id="specialties" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0f7b43]">
            Medical Departments
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e1d5b] mt-2">
            Comprehensive Multi-Speciality &amp; Super-Speciality Services
          </h2>
          <p className="text-slate-600 mt-3 text-base sm:text-lg">
            From advanced orthopaedic surgeries and trauma management to everyday family healthcare
            and reliable diagnostics under one roof.
          </p>
        </div>

        {/* Interactive Department Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {DEPARTMENTS.map((dept) => {
            const Icon = ICONS[dept.id] || Bone;
            const isActive = dept.id === activeDept.id;
            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => setActiveId(dept.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0e1d5b] text-white border-[#0e1d5b] shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-300' : 'text-[#0f7b43]'}`} />
                {dept.shortName}
              </button>
            );
          })}
        </div>

        {/* Active Department Spotlight */}
        <div className="mt-8 bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#0f7b43]">
                <ActiveIcon className="w-4 h-4" />
                {activeDept.badge}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b]">
                {activeDept.name}
              </h3>
              <p className="text-slate-600 leading-relaxed">{activeDept.summary}</p>
              <a
                href="#book-appointment"
                onClick={() => onSelectDepartmentForBooking(activeDept.name)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-semibold transition-colors"
              >
                Book {activeDept.shortName} Visit
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
              {activeDept.services.map((service) => (
                <div
                  key={service}
                  className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0f7b43] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All 5 Departments Overview Grid */}
        <div id="diagnostics" className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept) => {
            const Icon = ICONS[dept.id] || Bone;
            return (
              <div
                key={dept.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-11 w-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#0f7b43]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {dept.badge}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0e1d5b] mt-4">
                    {dept.name}
                  </h4>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{dept.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveId(dept.id);
                    document.getElementById('specialties')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f7b43] hover:text-[#0e1d5b] transition-colors cursor-pointer"
                >
                  View services
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
