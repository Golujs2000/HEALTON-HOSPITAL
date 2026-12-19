import { Stethoscope, Check, Clock, PhoneCall, Calendar, ArrowRight } from 'lucide-react';

export default function DoctorsSection({ lang, doctors, settings, onOpenDoctorsPage, onBookClick }) {
  const isHi = lang === 'hi';

  return (
    <section id="doctors" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
                {isHi ? 'चिकित्सा नेतृत्व' : 'Clinical Leadership'}
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b] tracking-tight">
              {isHi ? 'हमारे विशेषज्ञ डॉक्टर' : 'Meet Our Lead Specialist'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenDoctorsPage}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e1d5b] hover:text-[#0f7b43] cursor-pointer"
          >
            {isHi ? 'पूर्ण डॉक्टर प्रोफाइल देखें' : 'View Full Doctor Profile'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-6">
          {doctors.map((doc) => {
            const name = isHi ? doc.nameHi : doc.nameEn;
            const specialty = isHi ? doc.specialtyHi : doc.specialtyEn;
            const timing = isHi ? doc.timingHi : doc.timingEn;
            const points = isHi ? doc.pointsHi : doc.pointsEn;
            const docImage =
              doc.image || (doc.id === 'doc-pawan' ? '/images/dr. pawan kumar.jpeg' : null);

            return (
              <div
                key={doc.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs grid lg:grid-cols-12"
              >
                {/* Authentic Doctor Portrait on Clean Studio Alabaster Surface */}
                <div className="lg:col-span-4 bg-[#f4f6f9] border-b lg:border-b-0 lg:border-r border-slate-200 p-5 sm:p-6 flex items-center justify-center">
                  {docImage ? (
                    <img
                      src={docImage}
                      alt={name}
                      className="w-full h-72 sm:h-88 lg:h-full lg:min-h-[360px] object-cover object-top rounded-lg border border-slate-200 bg-white"
                    />
                  ) : (
                    <div className="h-44 w-44 rounded-lg bg-[#0e1d5b] text-emerald-300 flex items-center justify-center">
                      <Stethoscope className="w-16 h-16" strokeWidth={1.5} />
                    </div>
                  )}
                </div>

                {/* Medanta/Paras Structured Credential Dossier */}
                <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-200 pb-5">
                      <div>
                        <button
                          type="button"
                          onClick={onOpenDoctorsPage}
                          className="text-left group cursor-pointer"
                        >
                          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b] group-hover:text-[#0f7b43]">
                            {name}
                          </h3>
                        </button>
                        <p className="text-sm sm:text-base font-semibold text-[#0f7b43] mt-1">
                          {doc.degree}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center self-start text-xs font-semibold px-3 py-1 rounded border ${
                          doc.available
                            ? 'bg-emerald-50 text-[#0f7b43] border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {doc.available
                          ? isHi
                            ? 'ओपीडी उपलब्ध'
                            : 'OPD Available'
                          : isHi
                            ? 'अवकाश पर'
                            : 'On Leave'}
                      </span>
                    </div>

                    {/* Structured Key-Value Rows */}
                    <dl className="divide-y divide-slate-200 text-sm">
                      <div className="py-3 grid sm:grid-cols-12 gap-1 sm:gap-4">
                        <dt className="sm:col-span-4 font-semibold text-slate-500">
                          {isHi ? 'पद एवं विभाग' : 'Speciality'}
                        </dt>
                        <dd className="sm:col-span-8 font-medium text-slate-800">{specialty}</dd>
                      </div>
                      <div className="py-3 grid sm:grid-cols-12 gap-1 sm:gap-4">
                        <dt className="sm:col-span-4 font-semibold text-slate-500">
                          {isHi ? 'ओपीडी समय' : 'OPD Schedule'}
                        </dt>
                        <dd className="sm:col-span-8 font-medium text-slate-800 inline-flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#0f7b43] shrink-0" />
                          <span>{timing}</span>
                        </dd>
                      </div>
                      <div className="py-3 grid sm:grid-cols-12 gap-1 sm:gap-4">
                        <dt className="sm:col-span-4 font-semibold text-slate-500">
                          {isHi ? 'स्थान' : 'Location'}
                        </dt>
                        <dd className="sm:col-span-8 font-medium text-slate-800">
                          {isHi ? settings.addressHi : settings.addressEn}
                        </dd>
                      </div>
                    </dl>

                    {Array.isArray(points) && points.length > 0 && (
                      <div className="mt-5">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                          {isHi ? 'प्रमुख विशेषज्ञता क्षेत्र' : 'Areas of Clinical Expertise'}
                        </p>
                        <ul className="grid sm:grid-cols-2 gap-2.5">
                          {points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <Check className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" strokeWidth={2.25} />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={onBookClick || onOpenDoctorsPage}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-semibold cursor-pointer min-h-11"
                    >
                      <Calendar className="w-4 h-4" />
                      {isHi ? 'परामर्श के लिए पर्ची बुक करें' : 'Book Consultation'}
                    </button>
                    <a
                      href={`tel:${settings.phone1}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-[#f4f6f9] text-[#0e1d5b] border border-slate-300 text-sm font-semibold min-h-11"
                    >
                      <PhoneCall className="w-4 h-4 text-[#0f7b43]" />
                      +91 {settings.phone1}
                    </a>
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
