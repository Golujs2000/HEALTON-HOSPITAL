import { Stethoscope, CheckCircle2, Clock, PhoneCall } from 'lucide-react';
import { UI_TEXT } from '../data/translations';

export default function DoctorsSection({ lang, doctors, settings, onOpenDoctorsPage }) {
  const t = UI_TEXT[lang];

  return (
    <section id="doctors" className="py-14 lg:py-18 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#0f7b43]">
            {t.doctorsTag}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e1d5b] mt-1.5">
            {t.doctorsTitle}
          </h2>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {doctors.map((doc) => {
            const name = lang === 'hi' ? doc.nameHi : doc.nameEn;
            const specialty = lang === 'hi' ? doc.specialtyHi : doc.specialtyEn;
            const timing = lang === 'hi' ? doc.timingHi : doc.timingEn;
            const points = lang === 'hi' ? doc.pointsHi : doc.pointsEn;

            return (
              <div
                key={doc.id}
                className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex flex-col min-[420px]:flex-row flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-[#0e1d5b] text-emerald-300 flex items-center justify-center shrink-0">
                        <Stethoscope className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={onOpenDoctorsPage}
                          className="text-left group cursor-pointer"
                        >
                          <h3 className="font-display text-lg sm:text-2xl font-extrabold text-[#0e1d5b] group-hover:text-[#0f7b43] group-hover:underline">
                            {name}
                          </h3>
                        </button>
                        <p className="text-xs sm:text-sm font-bold text-[#0f7b43]">{doc.degree}</p>
                        <p className="text-xs sm:text-sm text-slate-600">{specialty}</p>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${
                        doc.available
                          ? 'bg-emerald-50 text-[#0f7b43] border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {doc.available ? t.availableBadge : t.unavailableBadge}
                    </span>
                  </div>

                  {Array.isArray(points) && points.length > 0 && (
                    <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                      {points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600">
                    <Clock className="w-4 h-4 text-[#0f7b43]" />
                    {timing}
                  </span>
                  <a
                    href={`tel:${settings.phone1}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0e1d5b] hover:text-[#0f7b43]"
                  >
                    <PhoneCall className="w-4 h-4" />
                    {settings.phone1}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
