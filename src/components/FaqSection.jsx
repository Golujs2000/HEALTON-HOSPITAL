import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    qEn: 'Is 24×7 Emergency & Trauma care available at Healton Hospital?',
    qHi: 'क्या हिल्टन हॉस्पिटल में 24×7 Emergency और Trauma सेवा उपलब्ध है?',
    aEn: 'Yes. Our emergency and trauma unit operates 24 hours a day, 7 days a week for fractures, road accidents, acute pain, and medical emergencies. Call +91 9325801907 or +91 9661772013 anytime.',
    aHi: 'हाँ, हमारे अस्पताल में 24 घंटे Emergency और Trauma सेवा उपलब्ध है। किसी भी चोट, Fracture या आपात स्थिति में +91 9325801907 या +91 9661772013 पर कॉल करें।',
  },
  {
    qEn: 'Who is the lead Orthopaedic & Spine specialist?',
    qHi: 'ऑर्थोपेडिक्स और स्पाइन के मुख्य Doctor कौन हैं?',
    aEn: 'Orthopaedic, Spine, and Trauma care is led by Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics), specializing in complex fractures, joint replacement, slip disc, sciatica, and ligament injuries.',
    aHi: 'हड्डी, जोड़, रीढ़ की हड्डी (Spine) और Trauma विभाग का नेतृत्व डॉ. पवन कुमार (M.B.B.S., M.S. Orthopaedics) करते हैं।',
  },
  {
    qEn: 'Are Digital X-Ray, Ultrasound, ECG and Dr Lal PathLabs tests available inside?',
    qHi: 'क्या X-Ray, Ultrasound (USG), ECG और Dr Lal PathLabs की जाँच अस्पताल में उपलब्ध है?',
    aEn: 'Yes. We provide in-house Digital X-Ray, Ultrasound (USG), ECG, and authorised Dr Lal PathLabs blood and urine pathology testing, including Home Sample Collection across Jhanjharpur.',
    aHi: 'हाँ, अस्पताल के अंदर ही Digital X-Ray, Ultrasound (USG), ECG और अधिकृत Dr Lal PathLabs की खून व पेशाब की जाँच उपलब्ध है। Home Sample Collection की सुविधा भी है।',
  },
  {
    qEn: 'What are the regular OPD timings?',
    qHi: 'सामान्य OPD का समय क्या है?',
    aEn: 'Regular OPD runs Monday to Saturday from 9:00 AM to 7:00 PM, and Sunday from 10:00 AM to 2:00 PM. You can book an online OPD token slip in advance to reduce waiting time.',
    aHi: 'सोमवार से शनिवार सुबह 9:00 बजे से शाम 7:00 बजे तक, और रविवार सुबह 10:00 बजे से दोपहर 2:00 बजे तक OPD खुली रहती है।',
  },
  {
    qEn: 'Is financial concession available for underprivileged patients?',
    qHi: 'क्या गरीब और जरूरतमंद मरीजों के लिए विशेष छूट उपलब्ध है?',
    aEn: 'Yes. Healton Hospital offers special fee concessions for underprivileged and needy families on consultations, diagnostics, and treatments. Please inform our reception desk during registration.',
    aHi: 'हाँ, गरीब एवं जरूरतमंद परिवारों के लिए Consultation, जाँच और इलाज में विशेष छूट दी जाती है। रजिस्ट्रेशन के समय Reception Desk पर बताएं।',
  },
];

export default function FaqSection({ lang }) {
  const isHi = lang === 'hi';
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: isHi ? item.qHi : item.qEn,
        acceptedAnswer: {
          '@type': 'Answer',
          text: isHi ? item.aHi : item.aEn,
        },
      })),
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-id', 'faq');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [isHi]);

  return (
    <section id="faq" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
              {isHi ? 'सामान्य सवाल (FAQ)' : 'Frequently Asked Questions'}
            </p>
            <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b] tracking-tight">
            {isHi ? 'मरीजों के आम सवाल और जवाब' : 'Quick Answers for Patients & Families'}
          </h2>
        </div>

        <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden bg-white">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.qEn}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#f4f6f9] transition-colors cursor-pointer"
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-[#0e1d5b]">
                    {isHi ? item.qHi : item.qEn}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0f7b43] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed bg-[#f4f6f9]/60">
                    {isHi ? item.aHi : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
