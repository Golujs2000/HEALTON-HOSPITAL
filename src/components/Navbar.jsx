import { useState } from 'react';
import { PhoneCall, CalendarPlus, Languages, Megaphone, Menu, X } from 'lucide-react';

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
    bookShort: 'नंबर लगाएं',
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
    bookShort: 'Book OPD',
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const n = NAV_COPY[lang] || NAV_COPY.hi;

  const navLinkClass = (isActive) =>
    `transition-colors cursor-pointer whitespace-nowrap ${
      isActive ? 'text-[#0f7b43] underline underline-offset-8 decoration-2' : 'hover:text-[#0f7b43]'
    }`;

  const mobileNavClass = (isActive) =>
    `w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
      isActive
        ? 'bg-emerald-50 text-[#0f7b43] border border-emerald-200'
        : 'text-slate-700 hover:bg-slate-50'
    }`;

  const navItems = [
    { id: 'home', label: n.home, active: currentPage === 'home' },
    { id: 'about', label: n.about, active: currentPage === 'about' },
    {
      id: 'departments',
      label: n.departments,
      active: currentPage === 'departments' || currentPage === 'dept',
    },
    { id: 'doctors', label: n.doctors, active: currentPage === 'doctors' },
    { id: 'facilities', label: n.facilities, active: currentPage === 'facilities' },
    { id: 'contact', label: n.contact, active: currentPage === 'contact' },
  ];

  function handleMobileNav(pageId) {
    setMobileMenuOpen(false);
    onNavigate(pageId);
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-xs no-print">
      {/* Live Admin Notice Strip */}
      {settings.noticeActive && (
        <div className="bg-emerald-50 border-b border-emerald-200 text-[#0f7b43] text-xs sm:text-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-center gap-2 text-center font-semibold">
            <Megaphone className="w-4 h-4 shrink-0" />
            <span className="line-clamp-2 sm:line-clamp-none">
              {lang === 'hi' ? settings.noticeHi : settings.noticeEn}
            </span>
          </div>
        </div>
      )}

      {/* Top Emergency & Language Bar */}
      <div className="bg-[#0e1d5b] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 truncate">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="truncate">{n.emergency}</span>
            </span>
            <a
              href={`tel:${settings.phone1}`}
              className="hidden min-[440px]:inline-flex items-center gap-1 font-bold text-white hover:text-emerald-300 shrink-0"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-300" />
              {settings.phone1}
            </a>
            <a
              href={`tel:${settings.phone2}`}
              className="hidden md:inline-flex items-center gap-1 font-bold text-white hover:text-emerald-300 shrink-0"
            >
              / {settings.phone2}
            </a>
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <Languages className="w-3.5 h-3.5 text-emerald-300" />
            {n.toggleLabel}
          </button>
        </div>
      </div>

      {/* Main Nav (No Admin Button) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-16 sm:min-h-20 py-2 flex items-center justify-between gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => handleMobileNav('home')}
          className="flex items-center gap-2 sm:gap-3 text-left cursor-pointer min-w-0"
        >
          <img
            src="/images/healton-logo.jpg"
            alt="Healton Hospital Logo"
            className="h-10 sm:h-14 w-auto object-contain rounded-md shrink-0"
          />
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-lg font-extrabold text-[#0e1d5b] leading-tight truncate">
              {n.hospitalName}
            </p>
            <p className="hidden min-[400px]:block text-[10px] sm:text-xs font-semibold text-[#0f7b43] truncate">
              {n.tagline}
            </p>
          </div>
        </button>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-slate-700">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={navLinkClass(item.active)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookClick();
            }}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer min-h-11"
          >
            <CalendarPlus className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">{n.book}</span>
            <span className="sm:hidden">{n.bookShort}</span>
          </button>

          {/* Mobile & Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#0e1d5b] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-Down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 grid sm:grid-cols-2 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleMobileNav(item.id)}
                className={mobileNavClass(item.active)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${settings.phone1}`}
                className="inline-flex items-center gap-1.5 font-bold text-[#0e1d5b]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#0f7b43]" />
                {settings.phone1}
              </a>
              <a
                href={`tel:${settings.phone2}`}
                className="inline-flex items-center gap-1.5 font-bold text-[#0e1d5b]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#0f7b43]" />
                {settings.phone2}
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                onToggleLang();
                setMobileMenuOpen(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-[#0e1d5b] font-bold cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-[#0f7b43]" />
              {n.toggleLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
