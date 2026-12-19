import { Bone, Layers, Ambulance, Activity, ArrowRight } from 'lucide-react';

export default function OrthoSpineSpotlight({ lang, onOpenDeptPage, onBookClick }) {
  const isHi = lang === 'hi';

  const pillars = [
    {
      id: 'ortho-fracture',
      deptId: 'ortho',
      icon: Bone,
      title: isHi ? 'हड्डी टूटना एवं फ्रैक्चर सर्जरी' : 'Complex Fracture & Trauma Surgery',
      desc: isHi
        ? 'हाथ-पैर, कंधे, कूल्हे और जोड़ों के फ्रैक्चर का डिजिटल X-Ray, प्लास्टर (POP/फाइबर) एवं आधुनिक प्लेट-रॉड ऑपरेशन।'
        : 'Digital X-Ray evaluation, POP/fibre casting, and modern plate, nail, and implant fixation for complex fractures.',
      tags: isHi
        ? ['प्लास्टर / POP', 'प्लेट एवं रॉड सर्जरी', 'इमरजेंसी रिडक्शन']
        : ['POP Casting', 'Plate & Nail Fixation', 'Emergency Reduction'],
    },
    {
      id: 'spine-care',
      deptId: 'spine',
      icon: Layers,
      title: isHi ? 'रीढ़ की हड्डी (स्पाइन), स्लिप डिस्क एवं साइटिका' : 'Spine, Slip Disc & Sciatica Clinic',
      desc: isHi
        ? 'कमर दर्द, गर्दन दर्द (सर्वाइकल), दबी नस (साइटिका) और स्लिप डिस्क का दवा, फिजियोथेरेपी व विशेषज्ञ स्पाइन उपचार।'
        : 'Targeted conservative and surgical management for lumbar slip disc, sciatica, cervical spondylosis, and spinal trauma.',
      tags: isHi
        ? ['स्लिप डिस्क', 'साइटिका नस दर्द', 'सर्वाइकल केयर']
        : ['Slip Disc', 'Sciatica Relief', 'Cervical Spondylosis'],
    },
    {
      id: 'joint-care',
      deptId: 'ortho',
      icon: Activity,
      title: isHi ? 'घुटना, कूल्हा एवं जोड़ प्रत्यारोपण' : 'Joint Care & Replacement Unit',
      desc: isHi
        ? 'पुराने गठिया (आर्थराइटिस), घुटने व कूल्हे के दर्द तथा जाम कंधे के लिए दीर्घकालिक जोड़ देखभाल एवं रिप्लेसमेंट।'
        : 'Comprehensive arthritis management, joint preservation therapy, frozen shoulder care, and knee/hip replacement.',
      tags: isHi
        ? ['घुटना प्रत्यारोपण', 'गठिया इलाज', 'कंधा एवं कूल्हा दर्द']
        : ['Knee Replacement', 'Arthritis Care', 'Hip & Shoulder Pain'],
    },
    {
      id: 'sports-trauma',
      deptId: 'trauma',
      icon: Ambulance,
      title: isHi ? '24×7 दुर्घटना एवं खेल चोट (लिगामेंट)' : '24×7 Trauma & Ligament (ACL) Care',
      desc: isHi
        ? 'सड़क दुर्घटना, गंभीर चोट, लिगामेंट फटने (ACL) और जोड़ उतरने (Dislocation) के लिए दिन-रात तुरंत उपचार।'
        : 'Round-the-clock emergency stabilization, wound management, dislocation reduction, and ACL/sports injury rehabilitation.',
      tags: isHi
        ? ['24×7 ट्रॉमा', 'ACL / लिगामेंट', 'खेल चोट पुनर्वास']
        : ['24×7 Trauma', 'ACL & Ligament', 'Sports Injury Rehab'],
    },
  ];

  return (
    <section id="ortho-spine-center" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
                {isHi ? 'प्रमुख उत्कृष्टता केंद्र' : 'Flagship Centre of Excellence'}
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b] tracking-tight leading-snug">
              {isHi
                ? 'हिल्टन इंस्टीट्यूट ऑफ ऑर्थोपेडिक्स, स्पाइन एवं ट्रॉमा केयर'
                : 'Institute of Orthopaedics, Spine & Trauma Care'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              {isHi
                ? 'हड्डी, जोड़, रीढ़ की हड्डी और दुर्घटना चिकित्सा हमारी मुख्य विशेषज्ञता है — डिजिटल X-Ray, आधुनिक मॉड्यूलर ऑपरेशन थिएटर और 24×7 इमरजेंसी बैकअप के साथ।'
                : 'Orthopaedics, Spine, and Trauma Care form our core clinical foundation — backed by in-house Digital X-Ray, a modular operation theatre, and 24×7 emergency readiness.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0 min-h-11"
          >
            {isHi ? 'ऑर्थो एवं स्पाइन ओपीडी बुक करें' : 'Book Ortho & Spine Visit'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white p-6 flex flex-col justify-between hover:bg-[#f4f6f9] transition-colors"
              >
                <div>
                  <div className="h-11 w-11 rounded-lg bg-[#f4f6f9] border border-slate-200 text-[#0e1d5b] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenDeptPage(pillar.deptId)}
                    className="text-left group cursor-pointer"
                  >
                    <h3 className="font-display text-base sm:text-[17px] font-bold text-[#0e1d5b] group-hover:text-[#0f7b43] leading-snug">
                      {pillar.title}
                    </h3>
                  </button>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {pillar.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDeptPage(pillar.deptId)}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0f7b43] hover:text-[#0e1d5b] cursor-pointer"
                >
                  {isHi ? 'विभाग का विवरण देखें' : 'Explore Clinical Unit'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
