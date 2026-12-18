import {
  ArrowLeft,
  ShieldCheck,
  HeartHandshake,
  Award,
  CheckCircle2,
  PhoneCall,
  CalendarCheck,
} from 'lucide-react';
import { FACILITIES_LIST } from '../data/initialHospitalData';
import InteriorSection from './InteriorSection';

export default function AboutPage({ lang, settings, doctors, onBackHome, onBook }) {
  const leadDoc = doctors[0];

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 border-b border-slate-200 py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0e1d5b]" />
            {lang === 'hi' ? 'मुख्य पेज (Home)' : 'Back to Home'}
          </button>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#0f7b43] text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                {settings.llpName} • Reg. LLPIN: {settings.llpin}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0e1d5b]">
                {lang === 'hi'
                  ? 'हिल्टन हॉस्पिटल के बारे में — झंझारपुर का भरोसेमंद अस्पताल'
                  : 'About Healton Hospital — Trusted Healthcare in Jhanjharpur'}
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {lang === 'hi'
                  ? 'हिल्टन हॉस्पिटल (HEALTON HOSPITAL LLP) की स्थापना झंझारपुर, मधुबनी और आसपास के ग्रामीण क्षेत्रों के लोगों को शहर जैसी आधुनिक चिकित्सा सुविधा कम खर्च में उपलब्ध कराने के उद्देश्य से की गई है।'
                  : 'Healton Hospital (HEALTON HOSPITAL LLP) was established to bring modern multi-speciality and super-speciality medical care to families in Jhanjharpur, Madhubani, and surrounding villages without needing to travel far.'}
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {lang === 'hi'
                  ? 'यहाँ हड्डी, जोड़ एवं ट्रॉमा सर्जरी के साथ-साथ जनरल मेडिसिन, स्त्री एवं प्रसूति रोग, बाल रोग, मूत्र रोग और आधुनिक जाँच घर (X-Ray, USG, ECG, Pathology) की सुविधा एक ही जगह उपलब्ध है। गरीब और जरूरतमंद मरीजों के लिए विशेष छूट दी जाती है।'
                  : 'With a special focus on Orthopaedic & Trauma Care alongside General Medicine, Maternity, Child Care, Urology, and in-house diagnostics, we are committed to honest, accurate, and patient-first healthcare.'}
              </p>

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

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm">
                <img
                  src="/images/hospital-front.jpg"
                  alt="Healton Hospital Front View"
                  className="w-full h-56 object-cover rounded-xl"
                />
                <p className="text-xs font-bold text-[#0e1d5b] px-2 pt-2">
                  {lang === 'hi' ? 'हिल्टन हॉस्पिटल भवन' : 'Healton Hospital Building'}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm">
                <img
                  src="/images/Healton Hospital Modern Entrance.png"
                  alt="Healton Hospital Entrance"
                  className="w-full h-56 object-cover rounded-xl"
                />
                <p className="text-xs font-bold text-[#0e1d5b] px-2 pt-2">
                  {lang === 'hi' ? 'आधुनिक रिसेप्शन एवं प्रवेश द्वार' : 'Modern Reception & Entrance'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Leadership & Values */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
          {leadDoc && (
            <div className="lg:col-span-6 bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0f7b43] bg-white px-3 py-1 rounded-full border border-emerald-200">
                <Award className="w-4 h-4" />
                {lang === 'hi' ? 'चिकित्सा नेतृत्व' : 'Clinical Leadership'}
              </div>
              <div className="flex items-center gap-4">
                <img
                  src={leadDoc.image || '/images/dr. pawan kumar.jpeg'}
                  alt={lang === 'hi' ? leadDoc.nameHi : leadDoc.nameEn}
                  className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl object-cover object-top border-2 border-emerald-200 shadow-xs shrink-0 bg-white"
                />
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#0e1d5b]">
                    {lang === 'hi' ? leadDoc.nameHi : leadDoc.nameEn}
                  </h2>
                  <p className="text-sm font-bold text-[#0f7b43]">{leadDoc.degree}</p>
                  <p className="text-sm text-slate-600">
                    {lang === 'hi' ? leadDoc.specialtyHi : leadDoc.specialtyEn}
                  </p>
                </div>
              </div>
              <ul className="space-y-2 pt-2">
                {(lang === 'hi' ? leadDoc.pointsHi : leadDoc.pointsEn).map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="lg:col-span-6 bg-emerald-50/60 rounded-3xl border border-emerald-200 p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0e1d5b] bg-white px-3 py-1 rounded-full border border-slate-200">
              <HeartHandshake className="w-4 h-4 text-[#0f7b43]" />
              {lang === 'hi' ? 'हमारा संकल्प' : 'Our Commitment'}
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0e1d5b]">
              {lang === 'hi' ? 'ईमानदार सलाह, सही जाँच और किफायती इलाज' : 'Honest Advice & Affordable Care'}
            </h2>
            <ul className="space-y-3">
              {FACILITIES_LIST.map((fac) => (
                <li key={fac.id} className="flex items-start gap-2.5 text-sm text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-[#0f7b43] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0e1d5b]">
                      {lang === 'hi' ? fac.titleHi : fac.titleEn}:
                    </strong>{' '}
                    {lang === 'hi' ? fac.descHi : fac.descEn}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <InteriorSection lang={lang} />
    </div>
  );
}
