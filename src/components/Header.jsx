import { PhoneCall, MapPin, Clock, ClipboardList, CalendarPlus } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export default function Header({ onOpenReception, pendingCount }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Clinical Utility Strip */}
      <div className="bg-[#0e1d5b] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {HOSPITAL_INFO.emergencyHours}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-emerald-300" />
              {HOSPITAL_INFO.location}
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-emerald-300" />
              {HOSPITAL_INFO.opdHours}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${HOSPITAL_INFO.phone}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-emerald-300 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-300" />
              Helpline: {HOSPITAL_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 group">
          <img
            src="/images/healton-logo.jpg"
            alt="Healton Hospital Logo"
            className="h-14 w-auto object-contain rounded-md"
          />
          <div className="hidden sm:block">
            <p className="font-display text-lg font-extrabold tracking-tight text-[#0e1d5b] leading-none">
              HEALTON HOSPITAL
            </p>
            <p className="text-xs font-semibold text-[#0f7b43] mt-1">
              Multi-Speciality &amp; Orthopaedic Centre
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700">
          <a href="#specialties" className="hover:text-[#0e1d5b] transition-colors">
            Specialties
          </a>
          <a href="#diagnostics" className="hover:text-[#0e1d5b] transition-colors">
            Diagnostics
          </a>
          <a href="#doctor" className="hover:text-[#0e1d5b] transition-colors">
            Dr. Pawan Kumar
          </a>
          <a href="#contact" className="hover:text-[#0e1d5b] transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenReception}
            className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <ClipboardList className="w-4 h-4 text-[#0e1d5b]" />
            <span className="hidden sm:inline">Reception Desk</span>
            {pendingCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[11px] font-bold rounded-full bg-emerald-600 text-white">
                {pendingCount}
              </span>
            )}
          </button>

          <a
            href="#book-appointment"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>Book Appointment</span>
          </a>
        </div>
      </div>
    </header>
  );
}
