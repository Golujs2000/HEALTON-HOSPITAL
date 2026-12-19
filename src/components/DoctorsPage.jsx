import { ArrowLeft, Stethoscope, Check, Clock, PhoneCall, Calendar } from 'lucide-react';

export default function DoctorsPage({ lang, doctors, settings, onBackHome, onBook }) {
  const isHi = lang === 'hi';

  return (
    <div className="bg-white">
      <section className="bg-[#f4f6f9] border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0e1d5b] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isHi ? 'मुख्य पेज पर वापस जाएं' : 'Back to Home'}
          </button>

          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
                {isHi ? 'चिकित्सा टीम एवं विशेषज्ञ' : 'Medical Faculty & Specialists'}
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e1d5b] tracking-tight">
              {isHi
                ? 'हिल्टन हॉस्पिटल के विशेषज्ञ डॉक्टर'
                : 'Specialist Doctors at Healton Hospital'}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {isHi
                ? 'सटीक निदान, नैतिक चिकित्सा सलाह और आधुनिक ऑर्थोपेडिक, स्पाइन एवं मल्टी-स्पेशियलिटी उपचार।'
                : 'Qualified specialists committed to evidence-based diagnosis, ethical advice, and patient-focused recovery.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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
                <div className="lg:col-span-4 bg-[#f4f6f9] border-b lg:border-b-0 lg:border-r border-slate-200 p-6 flex items-center justify-center">
                  {docImage ? (
                    <img
                      src={docImage}
                      alt={name}
                      className="w-full h-72 sm:h-96 object-cover object-top rounded-lg border border-slate-200 bg-white"
                    />
                  ) : (
                    <div className="h-44 w-44 rounded-lg bg-[#0e1d5b] text-emerald-300 flex items-center justify-center">
                      <Stethoscope className="w-16 h-16" strokeWidth={1.5} />
                    </div>
                  )}
                </div>

                <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-5">
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b]">
                        {name}
                      </h2>
                      <p className="text-sm sm:text-base font-semibold text-[#0f7b43] mt-1">
                        {doc.degree}
                      </p>
                      <p className="text-sm text-slate-600 mt-0.5">{specialty}</p>
                    </div>

                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded border ${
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

                  <dl className="divide-y divide-slate-200 text-sm">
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
                        {isHi ? 'अस्पताल पता' : 'Hospital Location'}
                      </dt>
                      <dd className="sm:col-span-8 font-medium text-slate-800">
                        {isHi ? settings.addressHi : settings.addressEn}
                      </dd>
                    </div>
                  </dl>

                  {Array.isArray(points) && points.length > 0 && (
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                        {isHi ? 'विशेषज्ञता एवं उपचार' : 'Areas of Clinical Expertise'}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {points.map((pt) => (
                          <div
                            key={pt}
                            className="p-3 rounded-lg bg-[#f4f6f9] border border-slate-200 flex items-start gap-2.5 text-sm text-slate-800"
                          >
                            <Check className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" strokeWidth={2.25} />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={onBook}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-semibold cursor-pointer min-h-11"
                    >
                      <Calendar className="w-4 h-4" />
                      {isHi ? 'पर्ची बुक करें' : 'Book Appointment'}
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
      </section>
    </div>
  );
}
