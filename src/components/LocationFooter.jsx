import { MapPin, PhoneCall, Mail, Clock, ExternalLink, ShieldCheck } from 'lucide-react';
import { UI_TEXT } from '../data/translations';

export default function LocationFooter({ lang, settings, onOpenAdmin }) {
  const t = UI_TEXT[lang];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Healton Hospital Bazar Samiti Road Near Maa Raktmala Sthan Jhanjharpur Bihar 847404'
  )}`;

  return (
    <footer id="contact" className="bg-slate-50 border-t border-slate-200 pb-24 lg:pb-10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/healton-logo.jpg"
                alt="Healton Hospital"
                className="h-12 w-auto rounded-md object-contain"
              />
              <div>
                <p className="font-display text-lg font-extrabold text-[#0e1d5b]">
                  {lang === 'hi' ? settings.hospitalNameHi : settings.hospitalNameEn}
                </p>
                <p className="text-xs font-bold text-[#0f7b43]">
                  {lang === 'hi' ? settings.taglineHi : settings.taglineEn}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-600">
                <ShieldCheck className="w-4 h-4 text-[#0f7b43]" />
                <span>
                  {settings.llpName} • Reg. LLPIN: {settings.llpin}
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-xs font-semibold text-slate-500 hover:text-[#0e1d5b] underline cursor-pointer"
              >
                Staff / Admin Login
              </button>
            </div>
          </div>

          <div className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <h3 className="font-display text-lg font-extrabold text-[#0e1d5b]">
              {t.locationTitle}
            </h3>

            <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#0f7b43] shrink-0 mt-0.5" />
                <span className="font-medium">
                  {lang === 'hi' ? settings.addressHi : settings.addressEn}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-[#0f7b43] shrink-0" />
                  <span className="font-bold text-[#0e1d5b]">
                    <a href={`tel:${settings.phone1}`} className="hover:underline">
                      {settings.phone1}
                    </a>{' '}
                    /{' '}
                    <a href={`tel:${settings.phone2}`} className="hover:underline">
                      {settings.phone2}
                    </a>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#0f7b43] shrink-0" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="font-medium hover:text-[#0f7b43]"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                <Clock className="w-4 h-4 text-[#0f7b43]" />
                {lang === 'hi' ? settings.opdHoursHi : settings.opdHoursEn}
              </span>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-xs font-bold transition-colors"
              >
                {t.directionsBtn}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
