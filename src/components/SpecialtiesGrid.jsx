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
} from 'lucide-react';
import { SPECIALTIES_LIST } from '../data/initialHospitalData';
import { UI_TEXT } from '../data/translations';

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

export default function SpecialtiesGrid({ lang, onSelectDept, onOpenDeptPage }) {
  const t = UI_TEXT[lang];

  return (
    <section id="services" className="py-14 lg:py-18 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#0f7b43]">
            {t.specialtiesTag}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e1d5b] mt-1.5">
            {t.specialtiesTitle}
          </h2>
          <p className="text-slate-600 mt-2 text-base sm:text-lg">{t.specialtiesSub}</p>
        </div>

        <div id="diagnostics" className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SPECIALTIES_LIST.map((dept) => {
            const Icon = DEPT_ICONS[dept.icon] || Bone;
            const deptTitle = lang === 'hi' ? dept.titleHi : dept.titleEn;
            const items = lang === 'hi' ? dept.itemsHi : dept.itemsEn;

            return (
              <div
                key={dept.id}
                className="bg-slate-50/70 rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all"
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
                        alt={deptTitle}
                        className="w-full aspect-[16/10] object-cover group-hover:scale-103 transition-transform duration-300"
                      />
                    </button>
                  )}
                  <div className="p-6 pb-0">
                    <button
                      type="button"
                      onClick={() => onOpenDeptPage(dept.id)}
                      className="flex items-center gap-3 text-left group cursor-pointer w-full"
                    >
                      <div className="h-11 w-11 rounded-xl bg-white border border-emerald-200 text-[#0f7b43] flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-[#0f7b43] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-[#0e1d5b] group-hover:text-[#0f7b43] group-hover:underline leading-snug">
                        {deptTitle}
                      </h3>
                    </button>

                    <ul className="mt-4 space-y-2.5">
                      {items.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-5 grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenDeptPage(dept.id)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-11 py-2.5 px-3 rounded-xl bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    {lang === 'hi' ? 'विस्तार से देखें' : 'View Details'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectDept(deptTitle)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-11 py-2.5 px-3 rounded-xl bg-white hover:bg-[#0f7b43] text-[#0f7b43] hover:text-white border border-emerald-300 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    {lang === 'hi' ? 'नंबर लगाएं' : 'Book OPD'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
