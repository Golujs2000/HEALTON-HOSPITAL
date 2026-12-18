import {
  ArrowLeft,
  Ambulance,
  HeartPulse,
  Microscope,
  Pill,
  HandHeart,
  PhoneCall,
  CalendarCheck,
  CheckCircle2,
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
              {lang === 'hi' ? 'अस्पताल की मुख्य सुविधाएं' : 'Key Hospital Facilities'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0e1d5b]">
              {lang === 'hi'
                ? 'हिल्टन हॉस्पिटल की आधुनिक सुविधाएं'
                : 'Key Hospital Facilities at Healton Hospital'}
            </h1>
            <p className="text-slate-600 text-base sm:text-lg">
              {lang === 'hi'
                ? 'मरीजों के आराम, सुरक्षा और सही इलाज के लिए झंझारपुर में एक ही छत के नीचे सभी आधुनिक व्यवस्थाएं।'
                : 'Modern medical infrastructure, 24×7 emergency readiness, diagnostics, pharmacy, and patient-welfare support under one roof.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            {FACILITIES_LIST.map((fac, idx) => {
              const Icon = FACILITY_ICONS[fac.icon] || HeartPulse;
              return (
                <div
                  key={fac.id}
                  className="bg-slate-50/70 rounded-3xl border border-slate-200 overflow-hidden hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all flex flex-col"
                >
                  {fac.image && (
                    <img
                      src={fac.image}
                      alt={lang === 'hi' ? fac.titleHi : fac.titleEn}
                      className="w-full aspect-[16/10] object-cover"
                    />
                  )}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="h-12 w-12 rounded-2xl bg-[#0e1d5b] text-emerald-300 flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="font-display text-xl font-extrabold text-[#0e1d5b]">
                            {lang === 'hi' ? fac.titleHi : fac.titleEn}
                          </h2>
                          <p className="text-xs font-bold text-[#0f7b43] mt-0.5">
                            {lang === 'hi' ? fac.descHi : fac.descEn}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-500">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {lang === 'hi' ? fac.detailHi : fac.detailEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hospital Infrastructure Highlight */}
          <div className="bg-emerald-50/60 rounded-3xl border border-emerald-200 p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="font-display text-2xl font-extrabold text-[#0e1d5b]">
                {lang === 'hi'
                  ? 'साफ-सुथरा, सुरक्षित और मरीज-अनुकूल अस्पताल परिसर'
                  : 'Clean, Accessible & Patient-Friendly Campus'}
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0f7b43] shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? 'व्हीलचेयर रैंप और बुजुर्ग/दिव्यांग मरीजों के लिए आसान प्रवेश'
                      : 'Wheelchair ramp and easy ground-floor access for elderly & trauma patients'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0f7b43] shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? 'बाजार समिति रोड़, माँ रक्तमाला स्थान के पास आसान पार्किंग व पहुँच'
                      : 'Easy road access on Bazar Samiti Road, Near Maa Raktmala Sthan, Jhanjharpur'}
                  </span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={onBook}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-bold cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  {lang === 'hi' ? 'ऑनलाइन नंबर लगाएं' : 'Book Appointment'}
                </button>
                <a
                  href={`tel:${settings.phone1}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0e1d5b] text-white text-sm font-bold"
                >
                  <PhoneCall className="w-4 h-4" />
                  {settings.phone1}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src="/images/Healton Hospital Modern Entrance.png"
                alt="Healton Hospital Facilities and Entrance"
                className="w-full h-56 sm:h-64 object-cover rounded-2xl border border-slate-200 shadow-sm"
              />
            </div>
          </div>

          {/* Dr Lal PathLabs Authorised Collection Centre Highlight */}
          <div className="bg-amber-50/70 rounded-3xl border border-amber-200 p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-amber-300 text-amber-900 text-xs font-extrabold">
                {lang === 'hi'
                  ? 'डॉ. लाल पैथलैब्स (Dr Lal PathLabs) अधिकृत केंद्र'
                  : 'Dr Lal PathLabs Authorised Collection Centre'}
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#0e1d5b]">
                {lang === 'hi'
                  ? 'अस्पताल परिसर में डॉ. लाल पैथलैब्स सैंपल कलेक्शन उपलब्ध'
                  : 'Dr Lal PathLabs Sample Collection Available On-Campus'}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {lang === 'hi'
                  ? 'खून व पेशाब की सभी पैथोलॉजी जाँच, कंप्यूटराइज्ड रिपोर्ट और घर बैठे सैंपल कलेक्शन की सुविधा उपलब्ध है।'
                  : 'Full blood and urine pathology investigations with computerized reports and home sample collection.'}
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
        </div>
      </section>
    </div>
  );
}
