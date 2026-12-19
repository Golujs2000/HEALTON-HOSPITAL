import { ArrowLeft, ShieldCheck, Award, Check, PhoneCall, Calendar } from 'lucide-react';
import { FACILITIES_LIST } from '../data/initialHospitalData';
import InteriorSection from './InteriorSection';

export default function AboutPage({ lang, settings, doctors, onBackHome, onBook }) {
  const isHi = lang === 'hi';
  const leadDoc = doctors[0];

  return (
    <div className="bg-white">
      <section className="bg-[#f4f6f9] border-b border-slate-200 py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0e1d5b] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isHi ? 'मुख्य पेज पर वापस जाएं' : 'Back to Home'}
          </button>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white border border-slate-200 text-[#0e1d5b] text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#0f7b43]" />
                {settings.llpName} • LLPIN: {settings.llpin}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e1d5b] tracking-tight leading-snug">
                {isHi
                  ? 'हिल्टन हॉस्पिटल के बारे में — झंझारपुर का आधुनिक स्वास्थ्य केंद्र'
                  : 'About Healton Hospital — Trusted Care in Jhanjharpur'}
              </h1>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {isHi
                  ? 'हिल्टन हॉस्पिटल (HEALTON HOSPITAL LLP) की स्थापना झंझारपुर, मधुबनी और आसपास के क्षेत्रों के परिवारों को विश्वसनीय, पारदर्शी और आधुनिक चिकित्सा सुविधा उपलब्ध कराने के लिए की गई है।'
                  : 'Healton Hospital (HEALTON HOSPITAL LLP) was established to deliver ethical, transparent, and modern multi-speciality healthcare to families across Jhanjharpur and Madhubani district.'}
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {isHi
                  ? 'यहाँ ऑर्थोपेडिक्स, रीढ़ की हड्डी (स्पाइन) एवं 24×7 ट्रॉमा सर्जरी हमारी प्रमुख विशेषज्ञता है। इसके साथ ही स्त्री एवं प्रसूति रोग (Gyne & Obs), बाल रोग, जनरल मेडिसिन और डॉ. लाल पैथलैब्स अधिकृत जाँच सुविधा उपलब्ध है।'
                  : 'With a core focus on Orthopaedics, Spine disorders, and 24×7 Trauma Care, we also provide comprehensive Gynaecology & Obstetrics, Paediatrics, General Medicine, and authorised diagnostics.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={onBook}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-semibold cursor-pointer min-h-11"
                >
                  <Calendar className="w-4 h-4" />
                  {isHi ? 'पर्ची बुक करें' : 'Book Appointment'}
                </button>
                <a
                  href={`tel:${settings.phone1}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0e1d5b] text-white text-sm font-semibold min-h-11"
                >
                  <PhoneCall className="w-4 h-4" />
                  +91 {settings.phone1}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              <figure className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <img
                  src="/images/hospital-front.jpg"
                  alt="Healton Hospital Front View"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="text-xs font-semibold text-[#0e1d5b] px-3 py-2.5 border-t border-slate-200">
                  {isHi ? 'हिल्टन हॉस्पिटल भवन' : 'Healton Hospital Exterior'}
                </figcaption>
              </figure>
              <figure className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <img
                  src="/images/Healton Hospital Modern Entrance.png"
                  alt="Healton Hospital Entrance"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="text-xs font-semibold text-[#0e1d5b] px-3 py-2.5 border-t border-slate-200">
                  {isHi ? 'मुख्य प्रवेश एवं रिसेप्शन' : 'Modern Entrance & Lobby'}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
          {leadDoc && (
            <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f7b43]">
                <Award className="w-4 h-4" />
                {isHi ? 'चिकित्सा नेतृत्व' : 'Clinical Leadership'}
              </div>
              <div className="flex items-center gap-4">
                <img
                  src={leadDoc.image || '/images/dr. pawan kumar.jpeg'}
                  alt={isHi ? leadDoc.nameHi : leadDoc.nameEn}
                  className="h-20 w-20 sm:h-24 sm:w-24 rounded-lg object-cover object-top border border-slate-200 shrink-0 bg-[#f4f6f9]"
                />
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0e1d5b]">
                    {isHi ? leadDoc.nameHi : leadDoc.nameEn}
                  </h2>
                  <p className="text-sm font-semibold text-[#0f7b43]">{leadDoc.degree}</p>
                  <p className="text-sm text-slate-600">
                    {isHi ? leadDoc.specialtyHi : leadDoc.specialtyEn}
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5 pt-2 border-t border-slate-200">
                {(isHi ? leadDoc.pointsHi : leadDoc.pointsEn).map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" strokeWidth={2.25} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="lg:col-span-6 bg-[#f4f6f9] rounded-xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0e1d5b]">
              {isHi ? 'हमारा संकल्प एवं मानक' : 'Our Standards & Commitment'}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0e1d5b]">
              {isHi
                ? 'ईमानदार सलाह, सटीक निदान और किफायती इलाज'
                : 'Ethical Advice, Accurate Diagnosis & Accessible Care'}
            </h2>
            <ul className="space-y-3 border-t border-slate-200 pt-4">
              {FACILITIES_LIST.map((fac) => (
                <li key={fac.id} className="flex items-start gap-2.5 text-sm text-slate-800">
                  <Check className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" strokeWidth={2.25} />
                  <div>
                    <strong className="text-[#0e1d5b]">
                      {isHi ? fac.titleHi : fac.titleEn}:
                    </strong>{' '}
                    <span className="text-slate-600">{isHi ? fac.descHi : fac.descEn}</span>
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
