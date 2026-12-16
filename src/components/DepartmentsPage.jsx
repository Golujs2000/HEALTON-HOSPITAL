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
  CheckCircle2,
  ArrowRight,
  Search,
  ArrowLeft,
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

export default function DepartmentsPage({
  lang,
  onOpenDeptPage,
  onBookDept,
  onBackHome,
}) {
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
      <section className="bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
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
              {lang === 'hi' ? 'विभाग एवं इलाज (Department / Treatment)' : 'Department / Treatment'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0e1d5b]">
              {lang === 'hi'
                ? 'हिल्टन हॉस्पिटल के सभी विभाग एवं इलाज'
                : 'Departments & Treatments at Healton Hospital'}
            </h1>
            <p className="text-slate-600 text-base sm:text-lg">
              {lang === 'hi'
                ? 'किसी भी विभाग के नाम पर क्लिक करके उसके इलाज, लक्षण और जाँच की पूरी जानकारी देखें।'
                : 'Click on any department heading to view full treatment details, symptoms, and care process.'}
            </p>
          </div>

          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'बीमारी या विभाग खोजें (जैसे: हड्डी, एक्स-रे, बुखार)...'
                  : 'Search department or treatment...'
              }
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
            />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {filtered.map((dept) => {
            const Icon = DEPT_ICONS[dept.icon] || Bone;
            const title = lang === 'hi' ? dept.titleHi : dept.titleEn;
            const overview = lang === 'hi' ? dept.overviewHi : dept.overviewEn;
            const items = lang === 'hi' ? dept.itemsHi : dept.itemsEn;

            return (
              <div
                key={dept.id}
                className="bg-slate-50/70 rounded-3xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all"
              >
                <div>
                  {dept.image && (
                    <button
                      type="button"
                      onClick={() => onOpenDeptPage(dept.id)}
                      className="block w-full overflow-hidden cursor-pointer group"
                    >
                      <img
                        src={dept.image}
                        alt={title}
                        className="w-full aspect-[16/10] object-cover group-hover:scale-103 transition-transform duration-300"
                      />
                    </button>
                  )}
                  <div className="p-6 sm:p-8 pb-0 space-y-4">
                    <button
                      type="button"
                      onClick={() => onOpenDeptPage(dept.id)}
                      className="flex items-center gap-3.5 text-left group cursor-pointer w-full"
                    >
                      <div className="h-12 w-12 rounded-2xl bg-white border border-emerald-200 text-[#0f7b43] flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-[#0f7b43] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h2 className="font-display text-xl font-extrabold text-[#0e1d5b] group-hover:text-[#0f7b43] group-hover:underline">
                        {title}
                      </h2>
                    </button>

                    <p className="text-sm text-slate-600 leading-relaxed">{overview}</p>

                    <ul className="grid sm:grid-cols-2 gap-2">
                      {items.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 sm:p-8 pt-5 mt-5 border-t border-slate-200 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenDeptPage(dept.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    {lang === 'hi' ? 'पूरी जानकारी देखें' : 'View Full Details'}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookDept(title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#0f7b43] text-[#0f7b43] hover:text-white border border-emerald-300 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    {lang === 'hi' ? 'नंबर लगाएं (Book OPD)' : 'Book OPD'}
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
