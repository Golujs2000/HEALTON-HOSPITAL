import { MapPin, PhoneCall, Mail, Clock, ShieldCheck } from 'lucide-react';
import { SPECIALTIES_LIST } from '../data/initialHospitalData';
import { getPathForPage } from '../utils/seo';

export default function LocationFooter({ lang, settings, onOpenAdmin, onNavigate }) {
  const isHi = lang === 'hi';

  const quickLinks = [
    { label: isHi ? 'Home' : 'Home', page: 'home' },
    { label: isHi ? 'हमारे बारे में' : 'About Hospital', page: 'about' },
    { label: isHi ? 'Doctors' : 'Our Specialists', page: 'doctors' },
    { label: isHi ? 'Facilities' : 'Facilities & OT', page: 'facilities' },
    { label: isHi ? 'पर्ची बुक करें' : 'Book Appointment', page: 'appointment' },
    { label: isHi ? 'Contact & Map' : 'Contact & Directions', page: 'contact' },
  ];

  return (
    <footer className="bg-[#f4f6f9] border-t-2 border-[#0e1d5b] pb-24 lg:pb-8 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Col 1: Brand & Social */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/healton-logo.jpg"
                alt="Healton Hospital"
                className="h-12 w-auto object-contain bg-white p-1 rounded border border-slate-200"
              />
              <div>
                <p className="font-display text-base font-bold text-[#0e1d5b] leading-tight">
                  {isHi ? settings.hospitalNameHi : settings.hospitalNameEn}
                </p>
                <p className="text-[11px] font-medium text-slate-600 mt-0.5">
                  {isHi ? settings.taglineHi : settings.taglineEn}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs">
              {isHi
                ? 'झंझारपुर, मधुबनी में Orthopaedics, Spine, 24×7 Trauma एवं मल्टी-स्पेशियलिटी चिकित्सा सेवा।'
                : 'Dedicated to ethical, accessible Orthopaedics, Spine, Trauma, and Multi-Speciality healthcare in Jhanjharpur, Madhubani.'}
            </p>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0f7b43]" />
              {settings.llpName} • LLPIN: {settings.llpin}
            </span>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={
                  settings.facebookUrl ||
                  'https://www.facebook.com/profile.php?id=61597988901064'
                }
                target="_blank"
                rel="noreferrer"
                aria-label="Healton Hospital Facebook"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#0e1d5b] text-[#0e1d5b] hover:text-white border border-slate-200 text-xs font-semibold transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
                </svg>
                Facebook
              </a>
              <a
                href={settings.instagramUrl || 'https://www.instagram.com/healtonhospital/'}
                target="_blank"
                rel="noreferrer"
                aria-label="Healton Hospital Instagram"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#0f7b43] text-[#0e1d5b] hover:text-white border border-slate-200 text-xs font-semibold transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.15-3.23 1.66-4.77 4.92-4.92 1.27-.06 1.65-.07 4.85-.07Zm0 1.8c-3.15 0-3.52.01-4.76.07-2.29.1-3.36 1.19-3.46 3.46-.06 1.24-.07 1.61-.07 4.51 0 2.91.01 3.28.07 4.51.1 2.27 1.17 3.36 3.46 3.46 1.24.06 1.61.07 4.76.07 3.16 0 3.52-.01 4.76-.07 2.29-.1 3.36-1.19 3.46-3.46.06-1.24.07-1.61.07-4.51 0-2.9-.01-3.27-.07-4.51-.1-2.27-1.17-3.36-3.46-3.46-1.24-.06-1.6-.07-4.76-.07Zm0 3.07a4.97 4.97 0 1 1 0 9.94 4.97 4.97 0 0 1 0-9.94Zm0 1.8a3.17 3.17 0 1 0 0 6.34 3.17 3.17 0 0 0 0-6.34Zm6.33-2.94a1.16 1.16 0 1 1-2.32 0 1.16 1.16 0 0 1 2.32 0Z" />
                </svg>
                Instagram
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#0e1d5b]">
              {isHi ? 'Quick Links' : 'Quick Links'}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {quickLinks.map((item) => (
                <li key={item.page}>
                  <a
                    href={getPathForPage(item.page, null, lang)}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        onNavigate?.(item.page);
                      }
                    }}
                    className="hover:text-[#0f7b43] transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Clinical Specialities */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#0e1d5b]">
              {isHi ? 'Departments' : 'Core Specialities'}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {SPECIALTIES_LIST.map((dept) => (
                <li key={dept.id}>
                  <a
                    href={getPathForPage('dept', dept.id, lang)}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        onNavigate?.('dept', dept.id);
                      }
                    }}
                    className="hover:text-[#0f7b43] transition-colors text-left cursor-pointer"
                  >
                    {isHi ? dept.titleHi : dept.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Compact Reach Us */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#0e1d5b]">
              {isHi ? 'Emergency & Contact' : 'Reach Us'}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <PhoneCall className="w-4 h-4 text-[#b91c1c] shrink-0 mt-0.5" />
                <div className="font-semibold text-[#0e1d5b]">
                  <a href={`tel:${settings.phone1}`} className="block hover:text-[#0f7b43]">
                    +91 {settings.phone1}
                  </a>
                  <a href={`tel:${settings.phone2}`} className="block hover:text-[#0f7b43]">
                    +91 {settings.phone2}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#0f7b43] break-all">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  {isHi ? settings.addressHi : settings.addressEn}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  {isHi ? '24×7 Emergency • OPD 9 AM – 7 PM' : '24×7 Emergency • OPD 9 AM – 7 PM'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {settings.llpName}, Jhanjharpur, Bihar – 847404.
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="font-medium text-slate-500 hover:text-[#0e1d5b] underline cursor-pointer"
          >
            Staff / Admin Login
          </button>
        </div>
      </div>
    </footer>
  );
}
