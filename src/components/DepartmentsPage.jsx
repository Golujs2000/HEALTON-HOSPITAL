import { useState } from 'react';
import {
  Bone,
  Activity,
  ScanLine,
  Stethoscope,
  HeartHandshake,
  Baby,
  Droplets,
  Layers,
  Check,
  ArrowRight,
  Search,
  ArrowLeft,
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

export default function DepartmentsPage({
  lang,
  onOpenDeptPage,
  onBookDept,
  onBackHome,
}) {
  const isHi = lang === 'hi';
  const [query, setQuery] = useState('');

  const filtered = SPECIALTIES_LIST.filter((d) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      d.titleHi.toLowerCase().includes(q) ||
      d.titleEn.toLowerCase().includes(q) ||
      d.overviewHi.toLowerCase().includes(q) ||
      d.overviewEn.toLowerCase().includes(q) ||
      d.itemsHi.some((item) => item.toLowerCase().includes(q)) ||
      d.itemsEn.some((item) => item.toLowerCase().includes(q))
    );
  });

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
                {isHi ? 'विभाग एवं इलाज' : 'Specialities & Treatments'}
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e1d5b] tracking-tight">
              {isHi
                ? 'हिल्टन हॉस्पिटल के सभी चिकित्सा विभाग'
                : 'Clinical Departments & Treatments'}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base">
              {isHi
                ? 'किसी भी विभाग के नाम पर क्लिक करके उसके उपचार, लक्षण और जाँच प्रक्रिया की विस्तृत जानकारी देखें।'
                : 'Select any department to view detailed treatments, consultation symptoms, and care protocols.'}
            </p>
          </div>

          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isHi
                  ? 'विभाग या बीमारी खोजें (जैसे: हड्डी, स्पाइन, एक्स-रे)...'
                  : 'Search department or treatment...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0e1d5b]/15 focus:border-[#0e1d5b]"
            />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((dept) => {
            const Icon = DEPT_ICONS[dept.icon] || Bone;
            const title = isHi ? dept.titleHi : dept.titleEn;
            const overview = isHi ? dept.overviewHi : dept.overviewEn;
            const items = isHi ? dept.itemsHi : dept.itemsEn;
            const isFlagship =
              dept.id === 'ortho' || dept.id === 'spine' || dept.id === 'trauma';

            return (
              <div
                key={dept.id}
                className="min-w-0 bg-white rounded-xl border border-slate-200 p-5 sm:p-7 flex flex-col justify-between hover:border-[#0e1d5b]/40 hover:shadow-xs transition-all"
              >
                <div className="space-y-4 min-w-0">
                  <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenDeptPage(dept.id)}
                      className="min-w-0 flex items-center gap-3.5 text-left group cursor-pointer"
                    >
                      <div className="h-11 w-11 rounded-lg bg-[#f4f6f9] border border-slate-200 text-[#0e1d5b] group-hover:bg-[#0e1d5b] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-[#0e1d5b] group-hover:text-[#0f7b43] group-hover:underline break-words">
                        {title}
                      </h2>
                    </button>

                    {isFlagship && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-emerald-50 text-[#0f7b43] border border-emerald-200 shrink-0">
                        {isHi ? 'प्रमुख विभाग' : 'Core Unit'}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{overview}</p>

                  <ul className="grid sm:grid-cols-2 gap-2 pt-1">
                    {items.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" strokeWidth={2.25} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap gap-3">
                  <a
                    href={getPathForPage('dept', dept.id, lang)}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        onOpenDeptPage(dept.id);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    {isHi ? 'विस्तार से देखें' : 'View Department'}
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onBookDept(title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white hover:bg-emerald-50 text-[#0f7b43] border border-[#0f7b43] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {isHi ? 'पर्ची बुक करें' : 'Book OPD'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
