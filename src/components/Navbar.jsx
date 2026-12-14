import { PhoneCall, CalendarPlus, Languages, Megaphone } from 'lucide-react';

const NAV_COPY = {
  hi: {
    emergency: '24×7 आपातकालीन एवं ट्रॉमा सेवा',
    hospitalName: 'हिल्टन हॉस्पिटल',
    tagline: 'मल्टी-स्पेशियलिटी एवं सुपर-स्पेशियलिटी अस्पताल',
    home: 'मुख्य पेज',
    about: 'हमारे बारे में',
    departments: 'विभाग / इलाज',
    doctors: 'डॉक्टर',
    facilities: 'सुविधाएं',
    contact: 'संपर्क',
    book: 'नंबर लगाएं (पर्ची)',
    toggleLabel: 'English',
  },
  en: {
    emergency: '24×7 Emergency & Trauma Care',
    hospitalName: 'HEALTON HOSPITAL',
    tagline: 'Multi-Speciality & Super-Speciality Hospital',
    home: 'Home',
    about: 'About',
    departments: 'Department/Treatment',
    doctors: 'Doctors',
    facilities: 'Facilities',
    contact: 'Contact',
    book: 'Book Appointment',
    toggleLabel: 'हिंदी',
  },
};

export default function Navbar({
  lang,
  onToggleLang,
  settings,
  currentPage,
  onNavigate,
  onBookClick,
}) {
  const n = NAV_COPY[lang] || NAV_COPY.hi;

  const navLinkClass = (isActive) =>
    `transition-colors cursor-pointer whitespace-nowrap ${
      isActive ? 'text-[#0f7b43] underline underline-offset-8 decoration-2' : 'hover:text-[#0f7b43]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-xs no-print">
      {/* Live Admin Notice Strip */}
      {settings.noticeActive && (
        <div className="bg-emerald-50 border-b border-emerald-200 text-[#0f7b43] text-xs sm:text-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-center gap-2 text-center font-semibold">
            <Megaphone className="w-4 h-4 shrink-0" />
            <span>{lang === 'hi' ? settings.noticeHi : settings.noticeEn}</span>
          </div>
        </div>
      )}

      {/* Top Emergency & Language Bar */}
      <div className="bg-[#0e1d5b] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {n.emergency}
            </span>
            <a
              href={`tel:${settings.phone1}`}
              className="inline-flex items-center gap-1 font-bold text-white hover:text-emerald-300"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-300" />
              {settings.phone1}
            </a>
            <a
              href={`tel:${settings.phone2}`}
              className="hidden sm:inline-flex items-center gap-1 font-bold text-white hover:text-emerald-300"
            >
              / {settings.phone2}
            </a>
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-emerald-300" />
            {n.toggleLabel}
          </button>
        </div>
      </div>

      {/* Main Nav (No Admin Button) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 sm:gap-3 text-left cursor-pointer shrink-0"
        >
          <img
            src="/images/healton-logo.jpg"
            alt="Healton Hospital Logo"
            className="h-12 sm:h-14 w-auto object-contain rounded-md"
          />
          <div>
            <p className="font-display text-base sm:text-lg font-extrabold text-[#0e1d5b] leading-tight">
              {n.hospitalName}
            </p>
            <p className="text-[11px] sm:text-xs font-semibold text-[#0f7b43]">{n.tagline}</p>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-slate-700">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={navLinkClass(currentPage === 'home')}
          >
            {n.home}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={navLinkClass(currentPage === 'about')}
          >
            {n.about}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('departments')}
            className={navLinkClass(currentPage === 'departments' || currentPage === 'dept')}
          >
            {n.departments}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('doctors')}
            className={navLinkClass(currentPage === 'doctors')}
          >
            {n.doctors}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('facilities')}
            className={navLinkClass(currentPage === 'facilities')}
          >
            {n.facilities}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={navLinkClass(currentPage === 'contact')}
          >
            {n.contact}
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>{n.book}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
