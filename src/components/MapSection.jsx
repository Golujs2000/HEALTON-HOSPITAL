import { MapPin, ExternalLink, PhoneCall } from 'lucide-react';

export default function MapSection({ lang, settings }) {
  const isHi = lang === 'hi';
  const mapQuery = encodeURIComponent(
    'Bazar Samiti Road, Near Maa Raktmala Sthan, Jhanjharpur, Bihar 847404'
  );
  const embedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Healton Hospital Bazar Samiti Road Near Maa Raktmala Sthan Jhanjharpur Bihar 847404'
  )}`;

  return (
    <section id="location-map" className="py-14 lg:py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
                {isHi ? 'Hospital Location' : 'Location & Directions'}
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0e1d5b] tracking-tight">
              {isHi
                ? 'हिल्टन हॉस्पिटल का रास्ता एवं Map'
                : 'Find Healton Hospital on Google Maps'}
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 inline-flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
              <span>{isHi ? settings.addressHi : settings.addressEn}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:${settings.phone1}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-[#0e1d5b] border border-slate-300 text-xs sm:text-sm font-semibold min-h-11"
            >
              <PhoneCall className="w-4 h-4 text-[#0f7b43]" />
              +91 {settings.phone1}
            </a>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-xs sm:text-sm font-semibold transition-colors min-h-11"
            >
              {isHi ? 'Google Maps में खोलें' : 'Get Directions'}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <iframe
            title="Healton Hospital Jhanjharpur Location Map"
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="w-full h-72 sm:h-96 lg:h-[420px] border-0 block"
          />
        </div>

        <div className="mt-6 bg-[#f4f6f9] rounded-xl border border-slate-200 p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43] mb-2">
            {isHi ? 'प्रमुख सेवा क्षेत्र' : 'Areas We Serve'}
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            {isHi
              ? 'बाजार समिति रोड़ (माँ रक्तमाला स्थान के पास), झंझारपुर स्थित हिल्टन हॉस्पिटल झंझारपुर के साथ-साथ मधुबनी, फूलपरास, मधेपुर, अंधराठाढ़ी, लखनौर, घनश्यामपुर, तमुरिया और पंडौल के मरीजों को 24×7 आपातकालीन व विशेषज्ञ चिकित्सा सेवा प्रदान करता है।'
              : 'Located on Bazar Samiti Road near Maa Raktmala Sthan, Healton Hospital serves patients across Jhanjharpur, Madhubani, Phulparas, Madhepur, Andhratharhi, Lakhnaur, Ghanshyampur, Tamuria, and Pandaul with 24×7 emergency and specialist care.'}
          </p>
        </div>
      </div>
    </section>
  );
}
