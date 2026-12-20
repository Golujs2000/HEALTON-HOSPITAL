import {
  PhoneCall,
  Calendar,
  Bone,
  Stethoscope,
  Microscope,
  ArrowRight,
  Clock,
  ShieldCheck,
} from 'lucide-react';

export default function HeroSection({ lang, settings, onNavigate, onBookClick }) {
  const isHi = lang === 'hi';

  const dockItems = [
    {
      id: 'book',
      icon: Calendar,
      title: isHi ? 'ऑनलाइन पर्ची' : 'Book Appointment',
      sub: isHi ? 'बिना लाइन ओपीडी पर्ची पाएं' : 'Schedule OPD consultation',
      onClick: onBookClick,
    },
    {
      id: 'ortho',
      icon: Bone,
      title: isHi ? 'ऑर्थोपेडिक्स एवं स्पाइन' : 'Ortho & Spine Care',
      sub: isHi ? 'फ्रैक्चर, जोड़ एवं रीढ़ रोग केंद्र' : 'Fracture, joint & spine unit',
      onClick: () => onNavigate('dept', 'ortho'),
    },
    {
      id: 'doctors',
      icon: Stethoscope,
      title: isHi ? 'विशेषज्ञ डॉक्टर' : 'Consult Specialist',
      sub: isHi ? 'डॉ. पवन कुमार (M.S. ऑर्थो)' : 'Dr. Pawan Kumar (MS Ortho)',
      onClick: () => onNavigate('doctors'),
    },
    {
      id: 'lab',
      icon: Microscope,
      title: isHi ? 'जाँच एवं डॉ. लाल पैथलैब्स' : 'Diagnostics & Lab',
      sub: isHi ? 'X-Ray, USG, ECG व खून जाँच' : 'X-Ray, USG, ECG & Pathology',
      onClick: () => onNavigate('dept', 'diagnostics'),
    },
  ];

  const metrics = isHi
    ? [
        { label: 'आपातकालीन सेवा', value: '24×7 उपलब्ध' },
        { label: 'प्रमुख विशेषज्ञता', value: 'ऑर्थो, स्पाइन एवं ट्रॉमा' },
        { label: 'पैथोलॉजी पार्टनर', value: 'डॉ. लाल पैथलैब्स' },
        { label: 'रोगी सहायता', value: 'जरूरतमंदों हेतु विशेष छूट' },
      ]
    : [
        { label: 'Emergency Care', value: 'Open 24×7' },
        { label: 'Primary Focus', value: 'Ortho, Spine & Trauma' },
        { label: 'Lab Partner', value: 'Dr Lal PathLabs' },
        { label: 'Patient Welfare', value: 'Fee Concession Available' },
      ];

  return (
    <section id="top" className="bg-white">
      {/* Main Institutional Hero Band */}
      <div className="bg-[#f4f6f9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
                  {isHi
                    ? 'मल्टी-स्पेशियलिटी एवं सुपर-स्पेशियलिटी अस्पताल • झंझारपुर'
                    : 'Multi-Speciality & Super-Speciality Hospital • Jhanjharpur'}
                </p>
              </div>

              <h1 className="font-display text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0e1d5b] tracking-tight leading-[1.24]">
                {isHi
                  ? 'ऑर्थोपेडिक्स, स्पाइन और पूरे परिवार के लिए भरोसेमंद आधुनिक अस्पताल'
                  : 'Centre of Excellence in Orthopaedics, Spine & Multi-Speciality Care'}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                {isHi
                  ? 'डॉ. पवन कुमार (M.B.B.S., M.S. ऑर्थोपेडिक्स) के नेतृत्व में हड्डी, जोड़, रीढ़ की हड्डी (स्लिप डिस्क, साइटिका) एवं 24×7 ट्रॉमा सर्जरी — साथ ही स्त्री एवं प्रसूति रोग, बाल रोग, जनरल मेडिसिन और अधिकृत डॉ. लाल पैथलैब्स जाँच सेवा।'
                  : 'Led by Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics), Healton Hospital provides specialized fracture fixation, spine disorder management, and 24×7 trauma care alongside Gynaecology & Obstetrics, Paediatrics, General Medicine, and authorised diagnostics.'}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-sm font-semibold transition-colors cursor-pointer min-h-12"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  {isHi ? 'ओपीडी पर्ची बुक करें' : 'Book OPD Consultation'}
                </button>

                <a
                  href={`tel:${settings.phone1}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-red-50 text-[#b91c1c] border border-[#b91c1c]/35 text-sm font-semibold transition-colors min-h-12"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  {isHi ? `इमरजेंसी: ${settings.phone1}` : `Emergency: ${settings.phone1}`}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0f7b43]" />
                  {isHi ? 'ओपीडी: सुबह 9:00 – शाम 7:00' : 'OPD: 9:00 AM – 7:00 PM (Mon–Sat)'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0f7b43]" />
                  {isHi ? 'पंजीकृत: HEALTON HOSPITAL LLP' : 'Reg. HEALTON HOSPITAL LLP'}
                </span>
              </div>
            </div>

            {/* Authentic Hospital Building Frame */}
            <div className="lg:col-span-6">
              <figure className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <img
                  src="/images/hospital-front.jpg"
                  alt="Healton Hospital Building at Bazar Samiti Road, Jhanjharpur"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full aspect-[16/10] object-cover"
                />
                <figcaption className="px-4 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0e1d5b]">
                    {isHi
                      ? 'बाजार समिति रोड़, माँ रक्तमाला स्थान के पास, झंझारपुर – 847404'
                      : 'Bazar Samiti Road, Near Maa Raktmala Sthan, Jhanjharpur – 847404'}
                  </span>
                  <span className="font-semibold text-[#0f7b43]">
                    {settings.phone1} / {settings.phone2}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Medanta/Paras-Style 4-Box Patient Action Dock */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 lg:-mt-11 relative z-10">
        <div className="bg-white rounded-xl border border-slate-200 shadow-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-slate-200">
          {dockItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`p-5 text-left flex items-start gap-3.5 hover:bg-[#f4f6f9] transition-colors cursor-pointer group ${
                  idx % 2 === 1 ? 'sm:border-l sm:border-slate-200' : ''
                } ${idx >= 2 ? 'sm:border-t sm:border-slate-200 lg:border-t-0 lg:border-l' : ''}`}
              >
                <div className="h-10 w-10 rounded-lg bg-[#f4f6f9] group-hover:bg-[#0e1d5b] text-[#0e1d5b] group-hover:text-white border border-slate-200 flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-sm font-bold text-[#0e1d5b]">
                      {item.title}
                    </h2>
                    <ArrowRight className="w-4 h-4 text-[#0f7b43] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-snug">{item.sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Institutional Clinical Standards Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-200">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m) => (
            <div key={m.label} className="border-l-2 border-[#0f7b43] pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {m.label}
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-[#0e1d5b] mt-0.5">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
