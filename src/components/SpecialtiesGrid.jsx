import { useState } from 'react';
import {
  Bone,
  Activity,
  Layers,
  ScanLine,
  Stethoscope,
  HeartHandshake,
  Baby,
  Droplets,
  Check,
  ArrowRight,
  ChevronRight,
  FlaskConical,
} from 'lucide-react';
import { SPECIALTIES_LIST } from '../data/initialHospitalData';
import { getPathForPage } from '../utils/seo';

const DEPT_ICONS = {
  Bone,
  Activity,
  Layers,
  ScanLine,
  Stethoscope,
  HeartHandshake,
  Baby,
  Droplets,
};

export default function SpecialtiesGrid({ lang, onSelectDept, onOpenDeptPage }) {
  const isHi = lang === 'hi';
  const [activeId, setActiveId] = useState(SPECIALTIES_LIST[0].id);
  const activeDept = SPECIALTIES_LIST.find((d) => d.id === activeId) || SPECIALTIES_LIST[0];
  const ActiveIcon = DEPT_ICONS[activeDept.icon] || Bone;
  const activeTitle = isHi ? activeDept.titleHi : activeDept.titleEn;
  const activeOverview = isHi ? activeDept.overviewHi : activeDept.overviewEn;
  const activeDesc = isHi ? activeDept.detailedDescHi : activeDept.detailedDescEn;
  const activeItems = isHi ? activeDept.itemsHi : activeDept.itemsEn;

  return (
    <section id="services" className="py-14 lg:py-20 bg-[#f4f6f9] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Institutional Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
                {isHi ? 'मल्टी-स्पेशियलिटी विभाग' : 'Specialities & Clinical Departments'}
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b] tracking-tight">
              {isHi
                ? 'एक ही छत के नीचे सभी प्रमुख चिकित्सा विभाग'
                : 'Comprehensive Multi-Speciality Care Under One Roof'}
            </h2>
          </div>

          <p className="text-sm text-slate-600 max-w-md">
            {isHi
              ? 'विभाग चुनकर इलाज की जानकारी देखें या सीधे संबंधित विभाग का पेज खोलें।'
              : 'Select a clinical department to inspect key procedures, symptoms, and OPD options.'}
          </p>
        </div>

        {/* Medanta-Style Split Tabbed Directory */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12">
          {/* Left Department List (Compact Grid on Mobile, Vertical Sidebar on Desktop) */}
          <div className="min-w-0 lg:col-span-4 bg-white border-b lg:border-b-0 lg:border-r border-slate-200">
            <div className="px-4 lg:px-5 py-3 lg:py-3.5 bg-[#f4f6f9] border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {isHi ? 'विभाग चुनें (7 विभाग)' : 'Clinical Departments (7)'}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-3 lg:p-0 lg:flex lg:flex-col lg:gap-0 lg:divide-y lg:divide-slate-200">
              {SPECIALTIES_LIST.map((dept, index) => {
                const Icon = DEPT_ICONS[dept.icon] || Bone;
                const isActive = dept.id === activeDept.id;
                const label = isHi ? dept.titleHi : dept.titleEn;
                const isLastOdd = index === SPECIALTIES_LIST.length - 1;

                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setActiveId(dept.id)}
                    className={`min-w-0 flex items-center justify-between gap-2 lg:gap-3 px-3 lg:px-5 py-2.5 lg:py-4 text-left w-full rounded-lg lg:rounded-none border lg:border-0 transition-colors cursor-pointer min-h-11 ${
                      isLastOdd ? 'col-span-2 sm:col-span-1 lg:col-span-auto' : ''
                    } ${
                      isActive
                        ? 'bg-[#0e1d5b] text-white border-[#0e1d5b]'
                        : 'bg-[#f4f6f9] lg:bg-white text-slate-700 border-slate-200 hover:bg-slate-100 lg:hover:bg-[#f4f6f9]'
                    }`}
                  >
                    <span className="flex items-center gap-2 lg:gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-emerald-400' : 'text-[#0f7b43]'
                        }`}
                        strokeWidth={1.75}
                      />
                      <span className="text-xs sm:text-[13px] lg:text-sm font-semibold leading-snug lg:truncate">
                        {label}
                      </span>
                    </span>
                    <ChevronRight
                      className={`hidden lg:block w-4 h-4 shrink-0 ${
                        isActive ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Clinical Detail Panel */}
          <div className="min-w-0 lg:col-span-8 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-5 min-w-0">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="h-11 w-11 rounded-lg bg-[#f4f6f9] border border-slate-200 text-[#0e1d5b] flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenDeptPage(activeDept.id)}
                      className="text-left group cursor-pointer"
                    >
                      <h3 className="font-display text-lg sm:text-2xl font-bold text-[#0e1d5b] group-hover:text-[#0f7b43] leading-snug break-words">
                        {activeTitle}
                      </h3>
                    </button>
                    <p className="text-sm text-slate-600 mt-1 break-words">{activeOverview}</p>
                  </div>
                </div>
              </div>

              {activeDesc && (
                <p className="text-sm text-slate-600 leading-relaxed">{activeDesc}</p>
              )}

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                  {isHi ? 'प्रमुख सेवाएं एवं उपचार' : 'Key Services & Treatments'}
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {activeItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-[#f4f6f9] border border-slate-200 text-sm font-medium text-slate-800"
                    >
                      <Check className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" strokeWidth={2.25} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-4 border-t border-slate-200">
              <a
                href={getPathForPage('dept', activeDept.id, lang)}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    onOpenDeptPage(activeDept.id);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-sm font-semibold transition-colors cursor-pointer min-h-11"
              >
                {isHi ? 'पूरा विभाग पेज देखें' : 'View Full Department Page'}
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onSelectDept(activeTitle)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-emerald-50 text-[#0f7b43] border border-[#0f7b43] text-sm font-semibold transition-colors cursor-pointer min-h-11"
              >
                {isHi ? 'इस विभाग में पर्ची बुक करें' : 'Book Appointment in Department'}
              </button>
            </div>
          </div>
        </div>

        {/* Authentic Diagnostics Partner Showcase: Dr Lal PathLabs */}
        <div
          id="diagnostics"
          className="mt-10 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="min-w-0 lg:col-span-7 p-5 sm:p-8 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f7b43]">
              <FlaskConical className="w-4 h-4" strokeWidth={1.75} />
              <span>
                {isHi
                  ? 'अधिकृत डायग्नोस्टिक्स साझेदार'
                  : 'Authorised Diagnostic Collection Centre'}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0e1d5b]">
              {isHi
                ? 'डॉ. लाल पैथलैब्स (Dr Lal PathLabs) — हिल्टन हॉस्पिटल परिसर में उपलब्ध'
                : 'Dr Lal PathLabs Blood & Pathology Testing On-Campus'}
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed">
              {isHi
                ? 'अस्पताल में ही इन-हाउस डिजिटल X-Ray, अल्ट्रासाउंड (USG), ECG तथा डॉ. लाल पैथलैब्स के माध्यम से खून, पेशाब, थायराइड, शुगर, लीवर व किडनी की कंप्यूटराइज्ड जाँच उपलब्ध है। झंझारपुर एवं आसपास के क्षेत्रों के लिए होम सैंपल कलेक्शन की सुविधा भी उपलब्ध है।'
                : 'In-house Digital X-Ray, Ultrasound (USG), and ECG complemented by authorised Dr Lal PathLabs pathology testing — covering blood, urine, thyroid, diabetes, liver, and kidney profiles with home sample collection across Jhanjharpur.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenDeptPage('diagnostics')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-sm font-semibold cursor-pointer min-h-11"
              >
                {isHi ? 'डायग्नोस्टिक्स विवरण देखें' : 'View Diagnostics Unit'}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectDept(
                    isHi ? 'जाँच सुविधाएं (डायग्नोस्टिक्स)' : 'Diagnostic & Lab Services'
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-emerald-50 text-[#0f7b43] border border-[#0f7b43] text-sm font-semibold cursor-pointer min-h-11"
              >
                {isHi ? 'लैब / होम कलेक्शन बुक करें' : 'Book Lab / Home Collection'}
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5 bg-[#f4f6f9] border-t lg:border-t-0 lg:border-l border-slate-200">
            <img
              src="/images/WhatsApp Image 2026-12-16 at 8.41.38 PM.jpeg"
              alt="Dr Lal PathLabs Authorised Collection Centre at Healton Hospital, Jhanjharpur"
              loading="lazy"
              decoding="async"
              className="w-full h-full min-h-56 max-h-80 lg:max-h-none object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
