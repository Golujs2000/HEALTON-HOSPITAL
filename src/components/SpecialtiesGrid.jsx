import {
  Bone,
  Activity,
  ScanLine,
  Stethoscope,
  HeartHandshake,
  Baby,
  Droplets,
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
};

export default function SpecialtiesGrid({ lang, onSelectDept }) {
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
                className="bg-slate-50/70 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-white border border-emerald-200 text-[#0f7b43] flex items-center justify-center shrink-0 shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#0e1d5b] leading-snug">
                      {deptTitle}
                    </h3>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {items.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#book-opd"
                  onClick={() => onSelectDept(deptTitle)}
                  className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#0f7b43] text-[#0f7b43] hover:text-white border border-emerald-300 text-sm font-bold transition-colors"
                >
                  {t.bookThisDept}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
