import { PhoneCall, MessageCircle, CalendarPlus } from 'lucide-react';
import { UI_TEXT } from '../data/translations';

export default function MobileStickyBar({ lang, settings, onBookClick }) {
  const t = UI_TEXT[lang];
  const whatsappUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते हिल्टन हॉस्पिटल, मुझे इलाज / नंबर लगाने की जानकारी चाहिए।'
      : 'Hello Healton Hospital, I would like to book an appointment.'
  )}`;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-3 gap-2 no-print">
      <a
        href={`tel:${settings.phone1}`}
        className="flex items-center justify-center gap-1.5 min-h-12 py-2.5 px-2 rounded-xl bg-red-600 text-white text-xs font-extrabold"
      >
        <PhoneCall className="w-4 h-4 shrink-0" />
        <span className="truncate">{t.stickyCall}</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-1.5 min-h-12 py-2.5 px-2 rounded-xl bg-[#0f7b43] text-white text-xs font-extrabold"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="truncate">{t.stickyWhatsapp}</span>
      </a>

      <button
        type="button"
        onClick={onBookClick}
        className="flex items-center justify-center gap-1.5 min-h-12 py-2.5 px-2 rounded-xl bg-[#0e1d5b] text-white text-xs font-extrabold cursor-pointer"
      >
        <CalendarPlus className="w-4 h-4 shrink-0" />
        <span className="truncate">{t.stickyBook}</span>
      </button>
    </div>
  );
}
