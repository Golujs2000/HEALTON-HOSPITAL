import { useState } from 'react';
import { CheckCircle2, Printer, MessageCircle, PhoneCall } from 'lucide-react';
import { SPECIALTIES_LIST } from '../data/initialHospitalData';
import { UI_TEXT } from '../data/translations';

export default function BookingSection({
  lang,
  settings,
  preselectedDept,
  onCreateAppointment,
}) {
  const isHi = lang === 'hi';
  const t = UI_TEXT[lang];
  const deptOptions = SPECIALTIES_LIST.map((d) => (isHi ? d.titleHi : d.titleEn));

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
      setError(isHi ? 'कृपया मरीज का नाम लिखें।' : 'Please enter the patient name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError(
        isHi
          ? 'कृपया 10 अंकों का सही मोबाइल नंबर लिखें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }

    const saved = onCreateAppointment({
      patientName: patientName.trim(),
      phone: cleanPhone,
      village: village.trim() || (isHi ? 'झंझारपुर' : 'Jhanjharpur'),
      department: activeDepartment,
      preferredDate,
      notes: notes.trim(),
      source: 'Online (WhatsApp)',
    });

    setBookedSlip(saved);
    setPatientName('');
    setPhone('');
    setVillage('');
    setNotes('');

    const waUrl = buildWhatsappLink(saved);
    const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = waUrl;
    }
  }

  function buildWhatsappLink(slip) {
    const notesLine = slip.notes
      ? isHi
        ? `\nसमस्या / नोट: ${slip.notes}`
        : `\nNotes: ${slip.notes}`
      : '';
    const msg = isHi
      ? `नमस्ते हिल्टन हॉस्पिटल, मैंने Online पर्ची बुक की है:\n` +
        `Token No: ${slip.token}\n` +
        `Patient Name: ${slip.patientName}\n` +
        `Mobile: ${slip.phone}\n` +
        `Village/City: ${slip.village}\n` +
        `Department: ${slip.department}\n` +
        `Date: ${slip.preferredDate}${notesLine}`
      : `Hello Healton Hospital, I have booked an online OPD appointment:\n` +
        `Token No: ${slip.token}\n` +
        `Patient Name: ${slip.patientName}\n` +
        `Mobile: ${slip.phone}\n` +
        `Village/City: ${slip.village}\n` +
        `Department: ${slip.department}\n` +
        `Date: ${slip.preferredDate}${notesLine}`;
    return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0e1d5b]/15 focus:border-[#0e1d5b]';

  return (
    <section id="book-opd" className="py-14 lg:py-20 bg-[#f4f6f9] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Guidance */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
                {t.bookingTag}
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b] tracking-tight">
              {t.bookingTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{t.bookingSub}</p>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isHi ? 'रिसेप्शन हेल्पलाइन डेस्क' : 'Appointment Helpline Desk'}
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`tel:${settings.phone1}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-[#0e1d5b] hover:border-[#0f7b43] font-semibold text-sm"
                >
                  <PhoneCall className="w-4 h-4 text-[#0f7b43]" />
                  +91 {settings.phone1}
                </a>
                <a
                  href={`tel:${settings.phone2}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-[#0e1d5b] hover:border-[#0f7b43] font-semibold text-sm"
                >
                  <PhoneCall className="w-4 h-4 text-[#0f7b43]" />
                  +91 {settings.phone2}
                </a>
              </div>
              <p className="text-xs text-slate-500">
                {isHi ? settings.opdHoursHi : settings.opdHoursEn}
              </p>
            </div>
          </div>

          {/* Right Form or Printable Token Slip */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              {bookedSlip ? (
                <div className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-5 text-center">
                  <div className="flex justify-center">
                    <img
                      src="/images/healton-logo.jpg"
                      alt="Healton Hospital"
                      className="h-12 w-auto object-contain"
                    />
                  </div>
                  <div className="inline-flex items-center gap-2 text-[#0f7b43] font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{t.tokenSuccessTitle}</span>
                  </div>

                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    {isHi
                      ? 'आपकी पर्ची Details लोकल में Save हो गई हैं और WhatsApp खुल रहा है। यदि WhatsApp न खुले तो नीचे दिए बटन पर क्लिक करें।'
                      : 'Your appointment is saved locally and WhatsApp is opening with your booking details. If it did not open automatically, click the button below.'}
                  </p>

                  <div className="inline-block px-6 py-3 rounded-lg bg-[#f4f6f9] border border-slate-300">
                    <span className="text-xs font-semibold text-slate-500 block">
                      {t.tokenNumberLabel}
                    </span>
                    <span className="font-display text-3xl font-bold text-[#0e1d5b] tracking-wide">
                      {bookedSlip.token}
                    </span>
                  </div>

                  <dl className="text-left bg-white rounded-lg border border-slate-200 divide-y divide-slate-200 text-sm max-w-md mx-auto">
                    <div className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500 font-medium">{isHi ? 'मरीज' : 'Patient'}</dt>
                      <dd className="text-slate-900 font-semibold">{bookedSlip.patientName}</dd>
                    </div>
                    <div className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500 font-medium">{isHi ? 'मोबाइल' : 'Mobile'}</dt>
                      <dd className="text-slate-900 font-semibold">{bookedSlip.phone}</dd>
                    </div>
                    <div className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500 font-medium">{isHi ? 'गाँव' : 'Location'}</dt>
                      <dd className="text-slate-900 font-semibold">{bookedSlip.village}</dd>
                    </div>
                    <div className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500 font-medium">{isHi ? 'विभाग' : 'Department'}</dt>
                      <dd className="text-slate-900 font-semibold text-right">{bookedSlip.department}</dd>
                    </div>
                    <div className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-slate-500 font-medium">{isHi ? 'तारीख' : 'Date'}</dt>
                      <dd className="text-slate-900 font-semibold">{bookedSlip.preferredDate}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2 no-print">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0e1d5b] text-white text-sm font-semibold cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      {t.printSlip}
                    </button>

                    <a
                      href={buildWhatsappLink(bookedSlip)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0f7b43] text-white text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {t.sendWhatsapp}
                    </a>

                    <button
                      type="button"
                      onClick={() => setBookedSlip(null)}
                      className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-semibold cursor-pointer"
                    >
                      {t.bookAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-[#b91c1c] text-sm font-semibold">
                      {error}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t.patientNameLabel}
                      </label>
                      <input
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder={t.patientNamePlaceholder}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t.villageLabel}
                      </label>
                      <input
                        type="text"
                        value={village}
                        onChange={(e) => setVillage(e.target.value)}
                        placeholder={t.villagePlaceholder}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t.dateLabel}
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.deptLabel}
                    </label>
                    <select
                      value={activeDepartment}
                      onChange={(e) => setDepartment(e.target.value)}
                      className={`${inputClass} font-medium`}
                    >
                      {deptOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t.notesLabel}
                    </label>
                    <textarea
                      rows="2"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.notesPlaceholder}
                      className={inputClass}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer min-h-12"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {isHi
                      ? 'Save करें एवं WhatsApp पर पर्ची भेजें'
                      : 'Save & Book on WhatsApp'}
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
