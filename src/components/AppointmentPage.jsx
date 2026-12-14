import { ArrowLeft, CalendarCheck, PhoneCall, Clock, ShieldCheck } from 'lucide-react';
import BookingSection from './BookingSection';

export default function AppointmentPage({
  lang,
  settings,
  preselectedDept,
  onCreateAppointment,
  onBackHome,
}) {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 border-b border-slate-200 py-10 lg:py-12">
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
              {lang === 'hi' ? 'ऑनलाइन ओपीडी पर्ची' : 'Online OPD Appointment'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0e1d5b]">
              {lang === 'hi'
                ? 'अस्पताल में नंबर लगाएं (Book Appointment)'
                : 'Book an Appointment at Healton Hospital'}
            </h1>
            <p className="text-slate-600 text-base sm:text-lg">
              {lang === 'hi'
                ? 'नीचे आसान फॉर्म भरें और तुरंत अपना टोकन नंबर (पर्ची) प्राप्त करें। आप फोन पर भी नंबर लगा सकते हैं।'
                : 'Fill out the quick form below to receive an instant OPD Token number, or call our helpline directly.'}
            </p>
          </div>

          {/* 3 Simple Steps Strip */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start gap-3">
              <span className="h-8 w-8 rounded-full bg-[#0e1d5b] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <p className="text-sm font-bold text-[#0e1d5b]">
                  {lang === 'hi' ? 'नाम और मोबाइल लिखें' : 'Enter Name & Mobile'}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {lang === 'hi' ? 'मरीज का नाम, गाँव और मोबाइल नंबर भरें' : 'Provide patient name, village, and phone'}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start gap-3">
              <span className="h-8 w-8 rounded-full bg-[#0f7b43] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                2
              </span>
              <div>
                <p className="text-sm font-bold text-[#0e1d5b]">
                  {lang === 'hi' ? 'बीमारी / विभाग चुनें' : 'Select Department'}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {lang === 'hi' ? 'हड्डी, बुखार, जाँच या अन्य विभाग चुनें' : 'Choose Ortho, Medicine, Diagnostics, etc.'}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start gap-3">
              <span className="h-8 w-8 rounded-full bg-[#0e1d5b] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                3
              </span>
              <div>
                <p className="text-sm font-bold text-[#0e1d5b]">
                  {lang === 'hi' ? 'तुरंत टोकन पर्ची पाएं' : 'Get Instant Token'}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {lang === 'hi' ? 'पर्ची प्रिंट करें या WhatsApp पर भेजें' : 'Print slip or share on WhatsApp'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingSection
        lang={lang}
        settings={settings}
        preselectedDept={preselectedDept}
        onCreateAppointment={onCreateAppointment}
      />

      {/* Helpful Info Bar */}
      <section className="pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#0f7b43] shrink-0" />
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                {lang === 'hi' ? settings.opdHoursHi : settings.opdHoursEn}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f7b43]">
                <ShieldCheck className="w-4 h-4" />
                {lang === 'hi' ? '24×7 इमरजेंसी खुली है' : '24×7 Emergency Open'}
              </span>
              <a
                href={`tel:${settings.phone1}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                {settings.phone1}
              </a>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0e1d5b]">
                <CalendarCheck className="w-4 h-4 text-[#0f7b43]" />
                {settings.phone2}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
