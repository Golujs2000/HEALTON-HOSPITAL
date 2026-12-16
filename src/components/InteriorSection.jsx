import { useState } from 'react';
import { Building2, Expand, X } from 'lucide-react';

const INTERIOR_ITEMS = [
  {
    id: 'reception',
    image: '/images/interior-reception.jpg',
    titleHi: 'रिसेप्शन एवं प्रतीक्षा कक्ष',
    titleEn: 'Reception & Waiting Lounge',
    descHi: 'साफ-सुथरा रिसेप्शन काउंटर और मरीजों व परिजनों के बैठने की आरामदायक व्यवस्था।',
    descEn: 'Clean reception desk and comfortable, sunlit waiting lounge for patients and families.',
  },
  {
    id: 'opd',
    image: '/images/interior-opd.jpg',
    titleHi: 'ओपीडी परामर्श कक्ष (OPD Room)',
    titleEn: 'OPD Consultation Room',
    descHi: 'एक्स-रे व्यूइंग बॉक्स और आधुनिक जाँच उपकरणों से सुसज्जित डॉक्टर परामर्श कक्ष।',
    descEn: 'Dedicated consultation room with X-ray viewing box and modern examination bed.',
  },
  {
    id: 'ward',
    image: '/images/interior-ward.jpg',
    titleHi: 'स्वच्छ मरीज वार्ड एवं रिकवरी रूम',
    titleEn: 'Clean IPD & Recovery Ward',
    descHi: 'हवादार, रोशनीयुक्त और स्वच्छ मरीज कमरे जहाँ भर्ती मरीजों की पूरी देखभाल होती है।',
    descEn: 'Bright, ventilated IPD recovery rooms with adjustable beds and bedside monitoring.',
  },
  {
    id: 'entrance',
    image: '/images/Healton Hospital Modern Entrance.png',
    titleHi: 'मुख्य प्रवेश द्वार व व्हीलचेयर रैंप',
    titleEn: 'Modern Entrance & Lobby',
    descHi: 'बुजुर्गों और चोटिल मरीजों के लिए आसान व्हीलचेयर रैंप और सीधा प्रवेश।',
    descEn: 'Accessible ground-floor entrance with wheelchair ramp for elderly and trauma patients.',
  },
];

export default function InteriorSection({ lang }) {
  const [previewItem, setPreviewItem] = useState(null);

  return (
    <section id="interior" className="py-14 lg:py-18 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0f7b43]">
            <Building2 className="w-4 h-4" />
            <span>{lang === 'hi' ? 'अस्पताल का अंदरूनी दृश्य' : 'Hospital Interior & Infrastructure'}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0e1d5b] mt-1.5">
            {lang === 'hi'
              ? 'साफ-सुथरा, आधुनिक और सुरक्षित अस्पताल परिसर'
              : 'Inside Healton Hospital — Clean & Modern Care Spaces'}
          </h2>
          <p className="text-slate-600 mt-2 text-base sm:text-lg">
            {lang === 'hi'
              ? 'मरीजों के आराम, स्वच्छता और बेहतर इलाज के लिए तैयार हमारे रिसेप्शन, ओपीडी और भर्ती वार्ड की झलक देखें।'
              : 'Take a look at our sunlit reception lounge, specialist OPD room, and clean IPD recovery wards.'}
          </p>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INTERIOR_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPreviewItem(item)}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:border-emerald-300 hover:shadow-md transition-all text-left group cursor-pointer flex flex-col"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={lang === 'hi' ? item.titleHi : item.titleEn}
                  className="w-full h-44 object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 right-2.5 h-8 w-8 rounded-lg bg-white/90 text-[#0e1d5b] flex items-center justify-center shadow-xs opacity-90 group-hover:opacity-100">
                  <Expand className="w-4 h-4" />
                </span>
              </div>

              <div className="p-4 space-y-1.5 flex-1">
                <h3 className="font-display text-base font-extrabold text-[#0e1d5b] group-hover:text-[#0f7b43] transition-colors">
                  {lang === 'hi' ? item.titleHi : item.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === 'hi' ? item.descHi : item.descEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Light-Theme Image Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="bg-white rounded-3xl border border-slate-200 max-w-3xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between shrink-0">
              <h4 className="font-display text-base sm:text-lg font-extrabold text-[#0e1d5b] truncate pr-2">
                {lang === 'hi' ? previewItem.titleHi : previewItem.titleEn}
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
            <div className="bg-slate-50 flex-1 overflow-hidden flex items-center justify-center">
              <img
                src={previewItem.image}
                alt={lang === 'hi' ? previewItem.titleHi : previewItem.titleEn}
                className="w-full max-h-[65dvh] object-contain"
              />
            </div>
            <p className="p-4 sm:p-5 text-xs sm:text-sm text-slate-700 shrink-0 border-t border-slate-100">
              {lang === 'hi' ? previewItem.descHi : previewItem.descEn}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
