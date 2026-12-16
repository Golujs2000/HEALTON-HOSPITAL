import { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Printer,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import { SPECIALTIES_LIST } from '../data/initialHospitalData';
import { UI_TEXT } from '../data/translations';

export default function BookingSection({
  lang,
  settings,
  preselectedDept,
  onCreateAppointment,
}) {
  const t = UI_TEXT[lang];
  const deptOptions = SPECIALTIES_LIST.map((d) => (lang === 'hi' ? d.titleHi : d.titleEn));

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [village, setVillage] = useState('');
  const [department, setDepartment] = useState('');
  const [preferredDate, setPreferredDate] = useState(
    () => new Date().toISOString().split('T')[0]
  );
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [bookedSlip, setBookedSlip] = useState(null);

  const activeDepartment = department || preselectedDept || deptOptions[0];

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (!patientName.trim()) {
      setError(
        lang === 'hi' ? 'कृपया मरीज का नाम लिखें।' : 'Please enter the patient name.'
      );
      return;
    }
    if (cleanPhone.length < 10) {
      setError(
        lang === 'hi'
          ? 'कृपया 10 अंकों का सही मोबाइल नंबर लिखें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }

    const saved = onCreateAppointment({
      patientName: patientName.trim(),
      phone: cleanPhone,
      village: village.trim() || 'झंझारपुर',
      department: activeDepartment,
      preferredDate,
      notes: notes.trim(),
      source: 'Online',
    });

    setBookedSlip(saved);
    setPatientName('');
    setPhone('');
    setVillage('');
    setNotes('');
  }

  function buildWhatsappLink(slip) {
    const msg =
      `नमस्ते हिल्टन हॉस्पिटल, मैंने ऑनलाइन पर्ची बुक की है:\n` +
      `टोकन नं: ${slip.token}\n` +
      `मरीज: ${slip.patientName}\n` +
      `मोबाइल: ${slip.phone}\n` +
      `गाँव: ${slip.village}\n` +
      `विभाग: ${slip.department}\n` +
      `तारीख: ${slip.preferredDate}`;
    return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  return (
    <section id="book-opd" className="py-14 lg:py-18 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Guidance */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0f7b43]">
              {t.bookingTag}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e1d5b]">
              {t.bookingTitle}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">{t.bookingSub}</p>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-2.5">
              <p className="text-sm font-extrabold text-[#0e1d5b]">
                {lang === 'hi'
                  ? 'फोन से भी नंबर लगा सकते हैं:'
                  : 'You can also book by calling:'}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${settings.phone1}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-emerald-300 text-[#0f7b43] font-bold text-sm"
                >
                  <PhoneCall className="w-4 h-4" />
                  {settings.phone1}
                </a>
                <a
                  href={`tel:${settings.phone2}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-emerald-300 text-[#0f7b43] font-bold text-sm"
                >
                  <PhoneCall className="w-4 h-4" />
                  {settings.phone2}
                </a>
              </div>
            </div>
          </div>

          {/* Right Form or Printable Token Slip */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              {bookedSlip ? (
                <div className="bg-white rounded-2xl border-2 border-emerald-300 p-6 sm:p-8 space-y-5 text-center">
                  <div className="h-14 w-14 rounded-full bg-emerald-100 text-[#0f7b43] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-[#0e1d5b]">
                    {t.tokenSuccessTitle}
                  </h3>

                  <div className="inline-block px-6 py-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                    <span className="text-xs font-bold text-slate-600 block">
                      {t.tokenNumberLabel}
                    </span>
                    <span className="font-display text-3xl font-extrabold text-[#0e1d5b]">
                      {bookedSlip.token}
                    </span>
                  </div>

                  <div className="text-left bg-slate-50 rounded-xl p-4 border border-slate-200 text-sm space-y-1.5 max-w-md mx-auto">
                    <p>
                      <strong>{lang === 'hi' ? 'मरीज:' : 'Patient:'}</strong>{' '}
                      {bookedSlip.patientName}
                    </p>
                    <p>
                      <strong>{lang === 'hi' ? 'मोबाइल:' : 'Mobile:'}</strong> {bookedSlip.phone}
                    </p>
                    <p>
                      <strong>{lang === 'hi' ? 'गाँव:' : 'Village:'}</strong> {bookedSlip.village}
                    </p>
                    <p>
                      <strong>{lang === 'hi' ? 'विभाग:' : 'Department:'}</strong>{' '}
                      {bookedSlip.department}
                    </p>
                    <p>
                      <strong>{lang === 'hi' ? 'तारीख:' : 'Date:'}</strong>{' '}
                      {bookedSlip.preferredDate}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2 no-print">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0e1d5b] text-white text-sm font-bold cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      {t.printSlip}
                    </button>

                    <a
                      href={buildWhatsappLink(bookedSlip)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f7b43] text-white text-sm font-bold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {t.sendWhatsapp}
                    </a>

                    <button
                      type="button"
                      onClick={() => setBookedSlip(null)}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-bold cursor-pointer"
                    >
                      {t.bookAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-bold">
                      {error}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {t.patientNameLabel}
                      </label>
                      <input
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder={t.patientNamePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {t.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {t.villageLabel}
                      </label>
                      <input
                        type="text"
                        value={village}
                        onChange={(e) => setVillage(e.target.value)}
                        placeholder={t.villagePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {t.dateLabel}
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {t.deptLabel}
                    </label>
                    <select
                      value={activeDepartment}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                    >
                      {deptOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {t.notesLabel}
                    </label>
                    <textarea
                      rows="2"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.notesPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7b43]/30 focus:border-[#0f7b43]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#0f7b43] hover:bg-[#0c6637] text-white font-extrabold text-base shadow-sm transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="w-5 h-5" />
                    {t.submitBooking}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
