import { useState } from 'react';
import { PhoneCall, Calendar, Languages, MapPin, Menu, X, ShieldCheck } from 'lucide-react';
import { getPathForPage } from '../utils/seo';

const NAV_COPY = {
  hi: {
    emergency: '24×7 Emergency एवं Trauma सेवा',
    location: 'बाजार समिति रोड़, झंझारपुर',
    labPartner: 'Dr Lal PathLabs अधिकृत केंद्र',
    hospitalName: 'हिल्टन हॉस्पिटल',
    tagline: 'Orthopaedics, Spine एवं Multi-Speciality',
    home: 'Home',
    orthoSpine: 'Ortho एवं Spine',
    departments: 'सभी Departments',
    doctors: 'Doctors',
    facilities: 'Facilities',
    about: 'हमारे बारे में',
    contact: 'Contact',
    book: 'पर्ची बुक करें',
    bookShort: 'पर्ची',
    toggleLabel: 'English',
  },
  en: {
    emergency: '24×7 Emergency & Trauma',
    location: 'Bazar Samiti Road, Jhanjharpur',
    labPartner: 'Dr Lal PathLabs Collection Centre',
    hospitalName: 'HEALTON HOSPITAL',
    tagline: 'Orthopaedics, Spine & Multi-Speciality',
    home: 'Home',
    orthoSpine: 'Ortho & Spine',
    departments: 'Specialities',
    doctors: 'Doctors',
    facilities: 'Facilities',
    about: 'About',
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
  currentDeptId,
  onNavigate,
  onBookClick,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const n = NAV_COPY[lang] || NAV_COPY.hi;

  const isOrthoActive =
    currentPage === 'dept' &&
    (currentDeptId === 'ortho' || currentDeptId === 'spine' || currentDeptId === 'trauma');

  const navItems = [
    { id: 'home', page: 'home', deptId: null, label: n.home, active: currentPage === 'home' },
    {
      id: 'ortho-spine',
      page: 'dept',
      deptId: 'ortho',
      label: n.orthoSpine,
      active: isOrthoActive,
    },
    {
      id: 'departments',
      page: 'departments',
      deptId: null,
      label: n.departments,
      active: currentPage === 'departments' || (currentPage === 'dept' && !isOrthoActive),
    },
    {
      id: 'doctors',
      page: 'doctors',
      deptId: null,
      label: n.doctors,
      active: currentPage === 'doctors',
    },
    {
      id: 'facilities',
      page: 'facilities',
      deptId: null,
      label: n.facilities,
      active: currentPage === 'facilities',
    },
    { id: 'about', page: 'about', deptId: null, label: n.about, active: currentPage === 'about' },
    {
      id: 'contact',
      page: 'contact',
      deptId: null,
      label: n.contact,
      active: currentPage === 'contact',
    },
  ];

  const desktopLinkClass = (isActive) =>
    `relative py-1 text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
      isActive
        ? 'text-[#0e1d5b] after:absolute after:inset-x-0 after:-bottom-[22px] after:h-[2.5px] after:bg-[#0f7b43]'
        : 'text-slate-600 hover:text-[#0e1d5b]'
    }`;

  const mobileLinkClass = (isActive) =>
    `w-full text-left px-4 py-3 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
      isActive
        ? 'bg-[#f4f6f9] text-[#0e1d5b] border-[#0e1d5b]/20'
        : 'text-slate-700 border-transparent hover:bg-slate-50'
    }`;

  function handleNavClick(e, page, deptId = null) {
    if (e && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onNavigate(page, deptId);
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 no-print">
      {/* Live Admin Notice Bar */}
      {settings.noticeActive && (
        <div className="bg-[#f4f6f9] border-b border-slate-200 text-slate-700 text-xs">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 text-center font-medium">
            {lang === 'hi' ? settings.noticeHi : settings.noticeEn}
          </div>
        </div>
      )}

      {/* Institutional Navy Utility Strip */}
      <div className="bg-[#0e1d5b] text-white text-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-x-5 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white truncate">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="hidden sm:inline text-slate-300 font-medium">{n.emergency}:</span>
              <a href={`tel:${settings.phone1}`} className="hover:text-emerald-300 tracking-wide">
                +91 {settings.phone1}
              </a>
              <span className="hidden md:inline text-slate-400">|</span>
              <a
                href={`tel:${settings.phone2}`}
                className="hidden md:inline hover:text-emerald-300 tracking-wide"
              >
                +91 {settings.phone2}
              </a>
            </span>

            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300 border-l border-white/15 pl-5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              {n.location}
            </span>

            <span className="hidden xl:inline-flex items-center gap-1.5 text-slate-300 border-l border-white/15 pl-5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              {n.labPartner}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-white/25 hover:bg-white/10 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            <Languages className="w-3.5 h-3.5 text-emerald-300" />
            {n.toggleLabel}
          </button>
        </div>
      </div>

      {/* Main Architectural Navigation Bar (Official Logo Preserved) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-16 sm:min-h-[76px] py-2 flex items-center justify-between gap-3">
        <a
          href={getPathForPage('home', null, lang)}
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2.5 sm:gap-3 text-left cursor-pointer min-w-0 shrink-0"
        >
          <img
            src="/images/healton-logo.jpg"
            alt="Healton Hospital Logo"
            className="h-10 sm:h-13 w-auto object-contain shrink-0"
          />
          <div className="min-w-0 border-l border-slate-200 pl-2.5 sm:pl-3">
            <p className="font-display text-sm sm:text-[17px] font-bold tracking-tight text-[#0e1d5b] leading-tight truncate">
              {n.hospitalName}
            </p>
            <p className="hidden min-[400px]:block text-[10px] sm:text-[11px] font-medium text-slate-500 leading-tight mt-0.5 truncate">
              {n.tagline}
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={getPathForPage(item.page, item.deptId, lang)}
              onClick={(e) => handleNavClick(e, item.page, item.deptId)}
              className={desktopLinkClass(item.active)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={getPathForPage('appointment', null, lang)}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                setMobileMenuOpen(false);
                onBookClick();
              }
            }}
            className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-2.5 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-11"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">{n.book}</span>
            <span className="sm:hidden">{n.bookShort}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[#0e1d5b] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-3 grid sm:grid-cols-2 gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={getPathForPage(item.page, item.deptId, lang)}
                onClick={(e) => handleNavClick(e, item.page, item.deptId)}
                className={mobileLinkClass(item.active)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="px-4 py-3 bg-[#f4f6f9] border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-4 text-[#0e1d5b] font-semibold">
              <a href={`tel:${settings.phone1}`} className="inline-flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-[#0f7b43]" />
                +91 {settings.phone1}
              </a>
              <a href={`tel:${settings.phone2}`} className="inline-flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-[#0f7b43]" />
                +91 {settings.phone2}
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                onToggleLang();
                setMobileMenuOpen(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-300 bg-white text-[#0e1d5b] font-semibold cursor-pointer"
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
