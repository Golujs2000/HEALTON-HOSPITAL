import {
  ArrowLeft,
  Stethoscope,
  CheckCircle2,
  Clock,
  PhoneCall,
  CalendarCheck,
  Award,
} from 'lucide-react';

export default function DoctorsPage({
  lang,
  doctors,
  settings,
  onBackHome,
  onBook,
}) {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0e1d5b]" />
            {lang === 'hi' ? 'मुख्य पेज (Home)' : 'Back to Home'}
          </button>

          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0f7b43]">
              {lang === 'hi' ? 'अनुभवी एवं विश्वसनीय चिकित्सक' : 'Specialist Medical Team'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0e1d5b]">
              {lang === 'hi'
                ? 'हिल्टन हॉस्पिटल के विशेषज्ञ डॉक्टर'
                : 'Our Specialist Doctors at Healton Hospital'}
            </h1>
            <p className="text-slate-600 text-base sm:text-lg">
              {lang === 'hi'
                ? 'सही जाँच, ईमानदार सलाह और आधुनिक इलाज के लिए हमारे अनुभवी डॉक्टरों से मिलें।'
                : 'Meet our qualified specialists committed to accurate diagnosis, ethical care, and patient recovery.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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
                className="bg-slate-50/70 rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs grid lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Identity Card */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    {docImage ? (
                      <img
                        src={docImage}
                        alt={name}
                        className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-cover object-top border-2 border-emerald-200 shadow-sm shrink-0 bg-slate-50"
                      />
                    ) : (
                      <div className="h-16 w-16 rounded-2xl bg-[#0e1d5b] text-emerald-300 flex items-center justify-center shrink-0">
                        <Stethoscope className="w-8 h-8" />
                      </div>
                    )}
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${
                        doc.available
                          ? 'bg-emerald-50 text-[#0f7b43] border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {doc.available
                        ? lang === 'hi'
                          ? 'ओपीडी उपलब्ध'
                          : 'OPD Available'
                        : lang === 'hi'
                          ? 'अवकाश पर'
                          : 'On Leave'}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e1d5b]">
                      {name}
                    </h2>
                    <p className="text-sm font-bold text-[#0f7b43] mt-1">{doc.degree}</p>
                    <p className="text-sm text-slate-600 mt-1">{specialty}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2 text-sm text-slate-700">
                    <p className="inline-flex items-center gap-2 font-semibold">
                      <Clock className="w-4 h-4 text-[#0f7b43]" />
                      {timing}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={onBook}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-bold cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      {lang === 'hi' ? 'नंबर लगाएं' : 'Book OPD'}
                    </button>
                    <a
                      href={`tel:${settings.phone1}`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#0e1d5b] text-white text-sm font-bold"
                    >
                      <PhoneCall className="w-4 h-4" />
                      {settings.phone1}
                    </a>
                  </div>
                </div>

                {/* Right Expertise & Details */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#0f7b43]">
                    <Award className="w-4 h-4" />
                    {lang === 'hi' ? 'विशेषज्ञता एवं इलाज' : 'Areas of Expertise'}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e1d5b]">
                    {lang === 'hi'
                      ? `${name} किन बीमारियों का इलाज करते हैं?`
                      : `Specializations & Treatments by ${name}`}
                  </h3>

                  {Array.isArray(points) && points.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      {points.map((pt) => (
                        <div
                          key={pt}
                          className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start gap-2.5"
                        >
                          <CheckCircle2 className="w-5 h-5 text-[#0f7b43] shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-slate-800">{pt}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-600 bg-white p-4 rounded-2xl border border-slate-200">
                      {lang === 'hi'
                        ? 'सामान्य ओपीडी परामर्श एवं जांच सुविधा प्रतिदिन उपलब्ध है।'
                        : 'Daily OPD consultations and diagnostic evaluations available.'}
                    </p>
                  )}

                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 text-sm text-slate-700">
                    <strong className="text-[#0e1d5b]">
                      {lang === 'hi' ? 'पता:' : 'Location:'}
                    </strong>{' '}
                    {lang === 'hi' ? settings.addressHi : settings.addressEn}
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
