import { ArrowLeft, PhoneCall, Clock, ShieldCheck } from 'lucide-react';
import BookingSection from './BookingSection';

export default function AppointmentPage({
  lang,
  settings,
  preselectedDept,
  onCreateAppointment,
  onBackHome,
}) {
  const isHi = lang === 'hi';

  return (
    <div className="bg-white">
      <section className="bg-[#f4f6f9] border-b border-slate-200 py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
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
                {isHi ? 'ऑनलाइन ओपीडी रजिस्ट्रेशन' : 'Online OPD Registration'}
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e1d5b] tracking-tight">
              {isHi
                ? 'अस्पताल में पर्ची बुक करें'
                : 'Book an Appointment at Healton Hospital'}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base">
              {isHi
                ? 'नीचे दिया गया फॉर्म भरें और तुरंत अपना टोकन नंबर प्राप्त करें, या सीधे हेल्पलाइन पर कॉल करें।'
                : 'Complete the form below to generate an instant OPD token slip, or call our helpline desk directly.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {[
              {
                num: '01',
                title: isHi ? 'मरीज का विवरण भरें' : 'Patient Details',
                sub: isHi ? 'नाम, मोबाइल नंबर एवं गाँव/पता' : 'Enter name, mobile, and village',
              },
              {
                num: '02',
                title: isHi ? 'विभाग एवं तारीख चुनें' : 'Select Speciality & Date',
                sub: isHi ? 'ऑर्थो, स्पाइन, जाँच या अन्य विभाग' : 'Ortho, Spine, Lab, or other OPD',
              },
              {
                num: '03',
                title: isHi ? 'टोकन पर्ची प्राप्त करें' : 'Receive Token Slip',
                sub: isHi ? 'प्रिंट करें या WhatsApp पर भेजें' : 'Print slip or send on WhatsApp',
              },
            ].map((step) => (
              <div key={step.num} className="bg-white p-5 flex items-start gap-3.5">
                <span className="text-xs font-bold text-[#0f7b43] bg-emerald-50 border border-emerald-200 px-2 py-1 rounded shrink-0">
                  {step.num}
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0e1d5b]">{step.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{step.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingSection
        lang={lang}
        settings={settings}
        preselectedDept={preselectedDept}
        onCreateAppointment={onCreateAppointment}
      />

      <section className="pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f4f6f9] rounded-xl border border-slate-200 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700">
              <Clock className="w-4 h-4 text-[#0f7b43] shrink-0" />
              <span>{isHi ? settings.opdHoursHi : settings.opdHoursEn}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f7b43]">
                <ShieldCheck className="w-4 h-4" />
                {isHi ? '24×7 इमरजेंसी उपलब्ध' : '24×7 Emergency Open'}
              </span>
              <a
                href={`tel:${settings.phone1}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#b91c1c] text-white text-xs font-semibold"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                +91 {settings.phone1}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
