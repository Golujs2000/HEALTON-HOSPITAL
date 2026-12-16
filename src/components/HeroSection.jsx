import {
  PhoneCall,
  CalendarCheck,
  MapPin,
  MessageCircle,
  Ambulance,
  HeartPulse,
  Microscope,
  Pill,
  HandHeart,
} from 'lucide-react';
import { FACILITIES_LIST } from '../data/initialHospitalData';
import { UI_TEXT } from '../data/translations';

const FACILITY_ICONS = {
  Ambulance,
  HeartPulse,
  Microscope,
  Pill,
  HandHeart,
};

export default function HeroSection({ lang, settings, onOpenFacilities, onBookClick }) {
  const t = UI_TEXT[lang];
  const whatsappUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते हिल्टन हॉस्पिटल, मुझे इलाज / अपॉइंटमेंट के बारे में जानकारी चाहिए।'
      : 'Hello Healton Hospital, I need information regarding an appointment.'
  )}`;

  return (
    <section
      id="top"
      className="bg-gradient-to-b from-emerald-50/40 via-white to-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0f7b43] text-xs sm:text-sm font-bold">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="font-display text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0e1d5b] leading-[1.25]">
              {t.heroTitle}
            </h1>

            <p className="text-sm sm:text-lg text-slate-700 leading-relaxed">
              {t.heroSubtitle}
            </p>

            {/* Big Village-Friendly Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href={`tel:${settings.phone1}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm sm:text-base shadow-sm transition-colors min-h-12"
              >
                <PhoneCall className="w-5 h-5 shrink-0" />
                {t.callNow}: {settings.phone1}
              </a>

              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white font-bold text-sm sm:text-base shadow-sm transition-colors cursor-pointer min-h-12"
              >
                <CalendarCheck className="w-5 h-5 shrink-0" />
                {t.bookToken}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-[#0f7b43] border-2 border-[#0f7b43]/40 font-bold text-sm sm:text-base transition-colors min-h-12"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                {t.whatsappNow}
              </a>
            </div>

            <p className="text-xs sm:text-sm font-bold text-[#0f7b43] pt-1">
              {t.heroTrustLine}
            </p>
          </div>

          {/* Right: Real Hospital Building Photo */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-2.5 shadow-lg shadow-slate-200/70">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/images/hospital-front.jpg"
                  alt="Healton Hospital Building Jhanjharpur"
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs border border-red-200 text-red-700 px-3 py-1.5 rounded-full text-xs font-extrabold shadow-sm">
                  24×7 {lang === 'hi' ? 'आपातकालीन सेवा' : 'Emergency'}
                </div>
              </div>
              <div className="px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-bold text-[#0e1d5b]">{t.buildingCaption}</span>
                <span className="font-semibold text-[#0f7b43]">
                  📞 {settings.phone1} | {settings.phone2}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Core Facilities Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200">
          <div className="flex items-center justify-between gap-2 mb-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {t.facilitiesTitle}
            </p>
            <button
              type="button"
              onClick={onOpenFacilities}
              className="text-xs font-bold text-[#0f7b43] hover:text-[#0e1d5b] underline cursor-pointer"
            >
              {lang === 'hi' ? 'सभी सुविधाएं विस्तार से देखें →' : 'View All Facilities →'}
            </button>
          </div>
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {FACILITIES_LIST.map((fac) => {
              const Icon = FACILITY_ICONS[fac.icon] || HeartPulse;
              return (
                <button
                  key={fac.id}
                  type="button"
                  onClick={onOpenFacilities}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs flex flex-col text-left hover:border-emerald-300 hover:shadow-sm transition-all cursor-pointer group min-[400px]:last:col-span-2 md:last:col-span-1"
                >
                  {fac.image && (
                    <img
                      src={fac.image}
                      alt={lang === 'hi' ? fac.titleHi : fac.titleEn}
                      className="w-full aspect-[16/10] object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                  )}
                  <div className="p-3.5 flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-emerald-50 border border-emerald-200 text-[#0f7b43] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-xs sm:text-sm font-bold text-[#0e1d5b] leading-snug">
                        {lang === 'hi' ? fac.titleHi : fac.titleEn}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {lang === 'hi' ? fac.descHi : fac.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
