import { useState } from 'react';
import { Expand, X } from 'lucide-react';

const INTERIOR_ITEMS = [
  {
    id: 'reception',
    image: '/images/interior-reception.jpg',
    titleHi: 'रिसेप्शन एवं प्रतीक्षा कक्ष',
    titleEn: 'Reception & Waiting Lounge',
    descHi: 'साफ-सुथरा रिसेप्शन डेस्क और मरीजों व परिजनों के बैठने की व्यवस्थित जगह।',
    descEn: 'Clean reception desk and sunlit waiting area for patients and families.',
  },
  {
    id: 'opd',
    image: '/images/interior-opd.jpg',
    titleHi: 'ऑर्थोपेडिक एवं जनरल ओपीडी कक्ष',
    titleEn: 'Orthopaedic & General OPD Room',
    descHi: 'डिजिटल एक्स-रे व्यूअर और आधुनिक जाँच उपकरणों से युक्त परामर्श कक्ष।',
    descEn: 'Consultation chamber with X-ray viewer and modern examination equipment.',
  },
  {
    id: 'ward',
    image: '/images/interior-ward.jpg',
    titleHi: 'स्वच्छ आईपीडी एवं रिकवरी वार्ड',
    titleEn: 'IPD & Post-Op Recovery Ward',
    descHi: 'हवादार, रोशनीयुक्त एवं संक्रमण-रहित भर्ती कक्ष और नियमित नर्सिंग देखभाल।',
    descEn: 'Ventilated, clean inpatient recovery rooms with adjustable beds and monitoring.',
  },
  {
    id: 'entrance',
    image: '/images/Healton Hospital Modern Entrance.png',
    titleHi: 'मुख्य प्रवेश द्वार एवं व्हीलचेयर रैंप',
    titleEn: 'Hospital Entrance & Accessibility',
    descHi: 'बुजुर्गों और ट्रॉमा मरीजों के लिए सीधा व्हीलचेयर रैंप एवं आसान पहुँच।',
    descEn: 'Ground-floor wheelchair ramp for elderly, maternity, and trauma patients.',
  },
];

export default function InteriorSection({ lang }) {
  const isHi = lang === 'hi';
  const [previewItem, setPreviewItem] = useState(null);

  return (
    <section id="interior" className="py-14 lg:py-20 bg-[#f4f6f9] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
              {isHi ? 'परिसर एवं सुविधाएं' : 'Campus & Infrastructure'}
            </p>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b] tracking-tight">
            {isHi
              ? 'हिल्टन हॉस्पिटल परिसर की झलक'
              : 'Inside Healton Hospital — Clean Clinical Spaces'}
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            {isHi
              ? 'मरीजों के आराम, स्वच्छता और सुरक्षित उपचार के लिए निर्मित आधुनिक बुनियादी ढांचा।'
              : 'Thoughtfully designed spaces prioritizing hygiene, accessibility, and patient comfort.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INTERIOR_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPreviewItem(item)}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-[#0e1d5b]/40 hover:shadow-sm transition-all text-left group cursor-pointer flex flex-col"
            >
              <div className="relative overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={isHi ? item.titleHi : item.titleEn}
                  className="w-full aspect-[16/10] object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 right-2.5 h-8 w-8 rounded-md bg-white/95 border border-slate-200 text-[#0e1d5b] flex items-center justify-center">
                  <Expand className="w-4 h-4" />
                </span>
              </div>

              <div className="p-4 space-y-1 flex-1 border-t border-slate-200">
                <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#0e1d5b] group-hover:text-[#0f7b43] transition-colors">
                  {isHi ? item.titleHi : item.titleEn}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {isHi ? item.descHi : item.descEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="bg-white rounded-xl border border-slate-200 max-w-3xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between shrink-0">
              <h4 className="font-display text-base sm:text-lg font-bold text-[#0e1d5b] truncate pr-2">
                {isHi ? previewItem.titleHi : previewItem.titleEn}
              </h4>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#f4f6f9] flex-1 overflow-hidden flex items-center justify-center">
              <img
                src={previewItem.image}
                alt={isHi ? previewItem.titleHi : previewItem.titleEn}
                className="w-full max-h-[65dvh] object-contain"
              />
            </div>
            <p className="p-4 sm:p-5 text-xs sm:text-sm text-slate-700 shrink-0 border-t border-slate-200">
              {isHi ? previewItem.descHi : previewItem.descEn}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
