import {
  ArrowLeft,
  Bone,
  Activity,
  ScanLine,
  Stethoscope,
  HeartHandshake,
  Baby,
  Droplets,
  Layers,
  CheckCircle2,
  PhoneCall,
  CalendarCheck,
  AlertCircle,
  MessageCircle,
} from 'lucide-react';
import { SPECIALTIES_LIST } from '../data/initialHospitalData';

const DEPT_ICONS = {
  Bone,
  Activity,
  ScanLine,
  Stethoscope,
  HeartHandshake,
  Baby,
  Droplets,
  Layers,
};

export default function DepartmentPage({
  deptId,
  lang,
  settings,
  onBackHome,
  onSwitchDept,
  onBookDept,
}) {
  const dept = SPECIALTIES_LIST.find((d) => d.id === deptId) || SPECIALTIES_LIST[0];
  const Icon = DEPT_ICONS[dept.icon] || Bone;

  const title = lang === 'hi' ? dept.titleHi : dept.titleEn;
  const overview = lang === 'hi' ? dept.overviewHi : dept.overviewEn;
  const detailedDesc = lang === 'hi' ? dept.detailedDescHi : dept.detailedDescEn;
  const careProcess = lang === 'hi' ? dept.careProcessHi : dept.careProcessEn;
  const symptoms = lang === 'hi' ? dept.symptomsHi : dept.symptomsEn;

  const whatsappUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    lang === 'hi'
      ? `नमस्ते हिल्टन हॉस्पिटल, मुझे "${dept.titleHi}" विभाग में इलाज के बारे में जानकारी चाहिए।`
      : `Hello Healton Hospital, I need information about "${dept.titleEn}".`
  )}`;

  return (
    <div className="bg-white">
      {/* Department Hero Banner */}
      <section className="bg-gradient-to-b from-emerald-50/60 via-white to-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#0e1d5b]" />
              {lang === 'hi' ? 'सभी विभाग देखें (मुख्य पेज)' : 'Back to All Departments'}
            </button>

            <span className="text-xs font-bold text-[#0f7b43] bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
              {lang === 'hi' ? 'हिल्टन हॉस्पिटल, झंझारपुर' : 'Healton Hospital, Jhanjharpur'}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-3">
                <div className="h-14 w-14 rounded-2xl bg-[#0e1d5b] text-emerald-300 flex items-center justify-center shrink-0">
                  <Icon className="w-7 h-7" />
                </div>
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0e1d5b]">
                  {title}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
                {overview}
              </p>

              {detailedDesc && (
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl bg-white/80 p-4 rounded-2xl border border-slate-200">
                  {detailedDesc}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onBookDept(title)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white font-bold text-sm sm:text-base shadow-sm cursor-pointer min-h-12"
                >
                  <CalendarCheck className="w-5 h-5 shrink-0" />
                  {lang === 'hi' ? 'इस विभाग में नंबर लगाएं' : 'Book Appointment in This Department'}
                </button>

                <a
                  href={`tel:${settings.phone1}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm sm:text-base shadow-sm min-h-12"
                >
                  <PhoneCall className="w-5 h-5 shrink-0" />
                  {settings.phone1}
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-[#0f7b43] border-2 border-[#0f7b43]/40 font-bold text-sm sm:text-base min-h-12"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* When to Visit Box + Department Graphic */}
            <div className="lg:col-span-4 space-y-4">
              {dept.image && (
                <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-xs">
                  <img
                    src={dept.image}
                    alt={title}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                </div>
              )}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#0e1d5b]">
                  <AlertCircle className="w-5 h-5 text-[#0f7b43]" />
                  {lang === 'hi' ? 'डॉक्टर को कब दिखाएं?' : 'When Should You Visit?'}
                </div>
                <ul className="space-y-2.5">
                  {symptoms.map((sym) => (
                    <li key={sym} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Treatments Grid */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0f7b43]">
              {lang === 'hi' ? 'उपलब्ध इलाज एवं प्रक्रियाएं' : 'Treatments & Procedures'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0e1d5b] mt-1">
              {lang === 'hi'
                ? `${dept.titleHi} में मिलने वाली प्रमुख सेवाएं`
                : `Key Treatments in ${dept.titleEn}`}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {dept.treatments.map((tr) => (
              <div
                key={tr.titleEn}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-2.5 hover:bg-white hover:border-emerald-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0f7b43] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#0e1d5b]">
                      {lang === 'hi' ? tr.titleHi : tr.titleEn}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {lang === 'hi' ? tr.descHi : tr.descEn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dr Lal PathLabs Real Photo Banner on Diagnostics Page */}
          {dept.id === 'diagnostics' && (
            <div className="bg-amber-50/70 rounded-3xl border border-amber-200 p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-amber-300 text-amber-900 text-xs font-extrabold">
                  {lang === 'hi'
                    ? 'डॉ. लाल पैथलैब्स (Dr Lal PathLabs) अधिकृत कलेक्शन सेंटर'
                    : 'Dr Lal PathLabs Authorised Collection Centre'}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0e1d5b]">
                  {lang === 'hi'
                    ? 'डॉ. लाल पैथलैब्स की सभी जाँच एवं होम सैंपल कलेक्शन उपलब्ध'
                    : 'Dr Lal PathLabs Pathology & Home Sample Collection Available'}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {lang === 'hi'
                    ? 'हमारे अस्पताल में डॉ. लाल पैथलैब्स के माध्यम से खून, पेशाब, थायराइड, शुगर, लीवर व किडनी की कंप्यूटराइज्ड रिपोर्ट समय पर मिलती है।'
                    : 'Reliable computerized reports for blood, urine, thyroid, diabetes, liver & kidney tests via Dr Lal PathLabs right at Healton Hospital.'}
                </p>
              </div>
              <div className="lg:col-span-5">
                <img
                  src="/images/WhatsApp Image 2026-12-16 at 8.41.38 PM.jpeg"
                  alt="Dr Lal PathLabs at Healton Hospital"
                  className="w-full aspect-[16/10] object-cover rounded-2xl border border-amber-200 shadow-sm"
                />
              </div>
            </div>
          )}

          {/* 4-Step Care Process */}
          {Array.isArray(careProcess) && careProcess.length > 0 && (
            <div className="bg-emerald-50/60 rounded-3xl border border-emerald-200 p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#0e1d5b]">
                {lang === 'hi'
                  ? 'अस्पताल में इलाज की प्रक्रिया (Step-by-Step)'
                  : 'How We Treat You (Step-by-Step Care)'}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {careProcess.map((step, index) => (
                  <div
                    key={step}
                    className="bg-white rounded-2xl border border-emerald-200 p-4 space-y-2"
                  >
                    <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-[#0f7b43] text-white text-xs font-extrabold">
                      {index + 1}
                    </span>
                    <p className="text-sm font-semibold text-slate-800 leading-snug">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Switcher for Other Departments */}
          <div className="pt-8 border-t border-slate-200 space-y-4">
            <p className="text-sm font-extrabold text-[#0e1d5b]">
              {lang === 'hi' ? 'अन्य विभाग एवं इलाज देखें:' : 'Explore Other Departments:'}
            </p>
            <div className="flex overflow-x-auto no-scrollbar pb-2 sm:pb-0 sm:flex-wrap gap-2.5">
              {SPECIALTIES_LIST.map((other) => {
                const isCurrent = other.id === dept.id;
                return (
                  <button
                    key={other.id}
                    type="button"
                    onClick={() => onSwitchDept(other.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer shrink-0 ${
                      isCurrent
                        ? 'bg-[#0e1d5b] text-white border-[#0e1d5b]'
                        : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {lang === 'hi' ? other.titleHi : other.titleEn}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
