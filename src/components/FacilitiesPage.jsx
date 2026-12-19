import {
  ArrowLeft,
  Ambulance,
  HeartPulse,
  Microscope,
  Pill,
  HandHeart,
  PhoneCall,
  Calendar,
  Check,
  FlaskConical,
} from 'lucide-react';
import { FACILITIES_LIST } from '../data/initialHospitalData';

const FACILITY_ICONS = {
  Ambulance,
  HeartPulse,
  Microscope,
  Pill,
  HandHeart,
};

export default function FacilitiesPage({ lang, settings, onBackHome, onBook }) {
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
                {isHi ? 'अस्पताल का बुनियादी ढांचा' : 'Infrastructure & Facilities'}
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e1d5b] tracking-tight">
              {isHi
                ? 'हिल्टन हॉस्पिटल की प्रमुख सुविधाएं'
                : 'Key Clinical Facilities at Healton Hospital'}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base">
              {isHi
                ? 'मरीजों के आराम, स्वच्छता और सुरक्षित उपचार के लिए झंझारपुर में एक ही छत के नीचे सभी आधुनिक व्यवस्थाएं।'
                : 'Modern medical infrastructure, 24×7 emergency readiness, diagnostics, pharmacy, and patient-welfare support.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {FACILITIES_LIST.map((fac, idx) => {
              const Icon = FACILITY_ICONS[fac.icon] || HeartPulse;
              return (
                <div key={fac.id} className="bg-white p-6 sm:p-7 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 rounded-lg bg-[#f4f6f9] border border-slate-200 text-[#0e1d5b] flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="text-xs font-bold text-slate-400">0{idx + 1}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#0e1d5b]">
                    {isHi ? fac.titleHi : fac.titleEn}
                  </h2>
                  <p className="text-xs font-semibold text-[#0f7b43]">
                    {isHi ? fac.descHi : fac.descEn}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {isHi ? fac.detailHi : fac.detailEn}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Authentic Dr Lal PathLabs Highlight */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f7b43]">
                <FlaskConical className="w-4 h-4" />
                <span>
                  {isHi
                    ? 'डॉ. लाल पैथलैब्स अधिकृत केंद्र'
                    : 'Dr Lal PathLabs Authorised Collection Centre'}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0e1d5b]">
                {isHi
                  ? 'अस्पताल परिसर में डॉ. लाल पैथलैब्स सैंपल कलेक्शन उपलब्ध'
                  : 'Dr Lal PathLabs Sample Collection On-Campus'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isHi
                  ? 'खून व पेशाब की सभी पैथोलॉजी जाँच, कंप्यूटराइज्ड रिपोर्ट और घर बैठे सैंपल कलेक्शन की सुविधा उपलब्ध है।'
                  : 'Full blood and urine pathology investigations with computerized reports and home sample collection.'}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={onBook}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-semibold cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  {isHi ? 'लैब / ओपीडी बुक करें' : 'Book Lab / OPD'}
                </button>
                <a
                  href={`tel:${settings.phone1}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-[#0e1d5b] text-sm font-semibold"
                >
                  <PhoneCall className="w-4 h-4 text-[#0f7b43]" />
                  +91 {settings.phone1}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 bg-[#f4f6f9] border-t lg:border-t-0 lg:border-l border-slate-200">
              <img
                src="/images/WhatsApp Image 2026-12-16 at 8.41.38 PM.jpeg"
                alt="Dr Lal PathLabs at Healton Hospital"
                className="w-full h-full min-h-56 max-h-80 lg:max-h-none object-cover"
              />
            </div>
          </div>

          {/* Accessibility & Campus */}
          <div className="bg-[#f4f6f9] rounded-xl border border-slate-200 p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0e1d5b]">
                {isHi
                  ? 'साफ-सुथरा, सुरक्षित और सुलभ अस्पताल परिसर'
                  : 'Clean, Accessible & Patient-Friendly Campus'}
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0f7b43] shrink-0" strokeWidth={2.25} />
                  <span>
                    {isHi
                      ? 'व्हीलचेयर रैंप और बुजुर्ग / ट्रॉमा मरीजों के लिए आसान प्रवेश'
                      : 'Wheelchair ramp and ground-floor access for elderly & trauma patients'}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0f7b43] shrink-0" strokeWidth={2.25} />
                  <span>
                    {isHi
                      ? 'बाजार समिति रोड़, माँ रक्तमाला स्थान के पास आसान पहुँच'
                      : 'Convenient location on Bazar Samiti Road, Near Maa Raktmala Sthan'}
                  </span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/Healton Hospital Modern Entrance.png"
                alt="Healton Hospital Entrance"
                className="w-full aspect-[16/10] object-cover rounded-lg border border-slate-200"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
