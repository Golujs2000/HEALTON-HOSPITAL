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
  Check,
  PhoneCall,
  Calendar,
  AlertCircle,
  MessageCircle,
  FlaskConical,
} from 'lucide-react';
import { SPECIALTIES_LIST } from '../data/initialHospitalData';
import { getPathForPage } from '../utils/seo';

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
  const isHi = lang === 'hi';
  const dept = SPECIALTIES_LIST.find((d) => d.id === deptId) || SPECIALTIES_LIST[0];
  const Icon = DEPT_ICONS[dept.icon] || Bone;

  const title = isHi ? dept.titleHi : dept.titleEn;
  const overview = isHi ? dept.overviewHi : dept.overviewEn;
  const detailedDesc = isHi ? dept.detailedDescHi : dept.detailedDescEn;
  const careProcess = isHi ? dept.careProcessHi : dept.careProcessEn;
  const symptoms = isHi ? dept.symptomsHi : dept.symptomsEn;

  const whatsappUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    isHi
      ? `नमस्ते हिल्टन हॉस्पिटल, मुझे "${dept.titleHi}" विभाग में इलाज के बारे में जानकारी चाहिए।`
      : `Hello Healton Hospital, I need information about "${dept.titleEn}".`
  )}`;

  return (
    <div className="bg-white">
      <section className="bg-[#f4f6f9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0e1d5b] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {isHi ? 'सभी विभाग देखें' : 'Back to Specialities'}
            </button>

            <span className="text-xs font-semibold uppercase tracking-wider text-[#0f7b43]">
              {isHi ? 'हिल्टन हॉस्पिटल, झंझारपुर' : 'Healton Hospital, Jhanjharpur'}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-3.5">
                <div className="h-12 w-12 rounded-lg bg-[#0e1d5b] text-emerald-300 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" strokeWidth={1.75} />
                </div>
                <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#0e1d5b] tracking-tight">
                  {title}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
                {overview}
              </p>

              {detailedDesc && (
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl bg-white p-5 rounded-xl border border-slate-200">
                  {detailedDesc}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onBookDept(title)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white font-semibold text-sm cursor-pointer min-h-11"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  {isHi ? 'इस विभाग में पर्ची बुक करें' : 'Book Department OPD'}
                </button>

                <a
                  href={`tel:${settings.phone1}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-red-50 text-[#b91c1c] border border-[#b91c1c]/35 font-semibold text-sm min-h-11"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  +91 {settings.phone1}
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white hover:bg-slate-50 text-[#0e1d5b] border border-slate-300 font-semibold text-sm min-h-11"
                >
                  <MessageCircle className="w-4 h-4 text-[#0f7b43] shrink-0" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0e1d5b] border-b border-slate-200 pb-3">
                <AlertCircle className="w-4 h-4 text-[#0f7b43]" />
                {isHi ? 'डॉक्टर को कब दिखाएं?' : 'When to Consult a Specialist'}
              </div>
              <ul className="space-y-2.5 pt-1">
                {symptoms.map((sym) => (
                  <li key={sym} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" strokeWidth={2.25} />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
                {isHi ? 'उपलब्ध उपचार एवं प्रक्रियाएं' : 'Treatments & Procedures'}
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b]">
              {isHi
                ? `${dept.titleHi} में प्रमुख चिकित्सा सेवाएं`
                : `Key Treatments in ${dept.titleEn}`}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {dept.treatments.map((tr) => (
              <div
                key={tr.titleEn}
                className="bg-[#f4f6f9] rounded-xl border border-slate-200 p-6 flex items-start gap-3"
              >
                <Check className="w-5 h-5 text-[#0f7b43] shrink-0 mt-0.5" strokeWidth={2.25} />
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#0e1d5b]">
                    {isHi ? tr.titleHi : tr.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {isHi ? tr.descHi : tr.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Authentic Dr Lal PathLabs Photo on Diagnostics Page */}
          {dept.id === 'diagnostics' && (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs grid lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f7b43]">
                  <FlaskConical className="w-4 h-4" />
                  <span>
                    {isHi
                      ? 'डॉ. लाल पैथलैब्स अधिकृत कलेक्शन सेंटर'
                      : 'Dr Lal PathLabs Authorised Collection Centre'}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0e1d5b]">
                  {isHi
                    ? 'अस्पताल परिसर में डॉ. लाल पैथलैब्स की विश्वसनीय जाँच उपलब्ध'
                    : 'Dr Lal PathLabs Pathology & Home Sample Collection'}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {isHi
                    ? 'खून, पेशाब, थायराइड, शुगर, लीवर व किडनी की कंप्यूटराइज्ड रिपोर्ट समय पर मिलती है।'
                    : 'Reliable computerized reports for blood, urine, thyroid, diabetes, liver, and kidney tests right at Healton Hospital.'}
                </p>
              </div>
              <div className="lg:col-span-5 bg-[#f4f6f9] border-t lg:border-t-0 lg:border-l border-slate-200">
                <img
                  src="/images/WhatsApp Image 2026-12-16 at 8.41.38 PM.jpeg"
                  alt="Dr Lal PathLabs Authorised Collection Centre at Healton Hospital"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full min-h-56 max-h-80 lg:max-h-none object-cover"
                />
              </div>
            </div>
          )}

          {Array.isArray(careProcess) && careProcess.length > 0 && (
            <div className="bg-[#f4f6f9] rounded-xl border border-slate-200 p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0e1d5b]">
                {isHi ? 'इलाज की प्रक्रिया (Step-by-Step Care Protocol)' : 'Patient Care Protocol'}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {careProcess.map((step, index) => (
                  <div key={step} className="bg-white rounded-lg border border-slate-200 p-4 space-y-2">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded bg-[#0e1d5b] text-white text-xs font-bold">
                      {index + 1}
                    </span>
                    <p className="text-sm font-medium text-slate-800 leading-snug">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-8 border-t border-slate-200 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isHi ? 'अन्य विभाग देखें' : 'Other Clinical Departments'}
            </p>
            <div className="flex overflow-x-auto no-scrollbar pb-2 sm:pb-0 sm:flex-wrap gap-2">
              {SPECIALTIES_LIST.map((other) => {
                const isCurrent = other.id === dept.id;
                return (
                  <a
                    key={other.id}
                    href={getPathForPage('dept', other.id, lang)}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        onSwitchDept(other.id);
                      }
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer shrink-0 ${
                      isCurrent
                        ? 'bg-[#0e1d5b] text-white border-[#0e1d5b]'
                        : 'bg-white hover:bg-[#f4f6f9] text-slate-700 border-slate-200'
                    }`}
                  >
                    {isHi ? other.titleHi : other.titleEn}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
