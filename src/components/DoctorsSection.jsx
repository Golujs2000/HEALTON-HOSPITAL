import { Stethoscope, CheckCircle2, Clock, PhoneCall, CalendarCheck } from 'lucide-react';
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

        <div className="mt-8 space-y-6">
          {doctors.map((doc) => {
            const name = lang === 'hi' ? doc.nameHi : doc.nameEn;
            const specialty = lang === 'hi' ? doc.specialtyHi : doc.specialtyEn;
            const timing = lang === 'hi' ? doc.timingHi : doc.timingEn;
            const points = lang === 'hi' ? doc.pointsHi : doc.pointsEn;
            const docImage =
              doc.image || (doc.id === 'doc-pawan' ? '/images/dr. pawan kumar.jpeg' : null);

            return (
              <div
                key={doc.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm grid lg:grid-cols-12"
              >
                {/* Big Doctor Portrait */}
                <div className="lg:col-span-5 bg-gradient-to-br from-emerald-50 via-white to-blue-50 p-4 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200">
                  {docImage ? (
                    <img
                      src={docImage}
                      alt={name}
                      className="w-full h-72 sm:h-88 lg:h-96 object-cover object-top rounded-2xl border border-slate-200 shadow-sm"
                    />
                  ) : (
                    <div className="h-40 w-40 rounded-3xl bg-[#0e1d5b] text-emerald-300 flex items-center justify-center">
                      <Stethoscope className="w-16 h-16" />
                    </div>
                  )}
                </div>

                {/* Doctor Details */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <button
                          type="button"
                          onClick={onOpenDoctorsPage}
                          className="text-left group cursor-pointer"
                        >
                          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e1d5b] group-hover:text-[#0f7b43] group-hover:underline">
                            {name}
                          </h3>
                        </button>
                        <p className="text-sm sm:text-base font-bold text-[#0f7b43] mt-0.5">
                          {doc.degree}
                        </p>
                        <p className="text-sm text-slate-600 mt-0.5">{specialty}</p>
                      </div>

                      <span
                        className={`text-xs font-bold px-3.5 py-1.5 rounded-full border shrink-0 ${
                          doc.available
                            ? 'bg-emerald-50 text-[#0f7b43] border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {doc.available ? t.availableBadge : t.unavailableBadge}
                      </span>
                    </div>

                    {Array.isArray(points) && points.length > 0 && (
                      <ul className="grid sm:grid-cols-2 gap-3 pt-2">
                        {points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200/80"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600">
                        <Clock className="w-4 h-4 text-[#0f7b43]" />
                        {timing}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={onOpenDoctorsPage}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-xs sm:text-sm font-bold cursor-pointer"
                      >
                        <CalendarCheck className="w-4 h-4" />
                        {lang === 'hi' ? 'प्रोफाइल देखें' : 'View Profile'}
                      </button>
                      <a
                        href={`tel:${settings.phone1}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-[#0f7b43] hover:bg-emerald-100"
                      >
                        <PhoneCall className="w-4 h-4" />
                        {settings.phone1}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
