import { PhoneCall, CalendarPlus, Shield, Languages, Megaphone } from 'lucide-react';
import { UI_TEXT } from '../data/translations';

export default function Navbar({ lang, onToggleLang, settings, onOpenAdmin, pendingCount }) {
  const t = UI_TEXT[lang];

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
              {lang === 'hi' ? settings.emergencyTextHi : settings.emergencyTextEn}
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
            {lang === 'hi' ? 'English में देखें' : 'हिंदी में देखें'}
          </button>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 sm:gap-3">
          <img
            src="/images/healton-logo.jpg"
            alt="Healton Hospital Logo"
            className="h-12 sm:h-14 w-auto object-contain rounded-md"
          />
          <div>
            <p className="font-display text-base sm:text-lg font-extrabold text-[#0e1d5b] leading-tight">
              {lang === 'hi' ? settings.hospitalNameHi : settings.hospitalNameEn}
            </p>
            <p className="text-[11px] sm:text-xs font-semibold text-[#0f7b43]">
              {lang === 'hi' ? settings.taglineHi : settings.taglineEn}
            </p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-bold text-slate-700">
          <a href="#services" className="hover:text-[#0f7b43] transition-colors">
            {t.navServices}
          </a>
          <a href="#diagnostics" className="hover:text-[#0f7b43] transition-colors">
            {t.navDiagnostics}
          </a>
          <a href="#doctors" className="hover:text-[#0f7b43] transition-colors">
            {t.navDoctors}
          </a>
          <a href="#contact" className="hover:text-[#0f7b43] transition-colors">
            {t.navAddress}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <Shield className="w-4 h-4 text-[#0e1d5b]" />
            <span className="hidden sm:inline">{t.adminButton}</span>
            {pendingCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 text-[11px] font-bold rounded-full bg-red-600 text-white">
                {pendingCount}
              </span>
            )}
          </button>

          <a
            href="#book-opd"
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>{t.bookButton}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
