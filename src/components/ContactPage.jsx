import { ArrowLeft, MapPin, PhoneCall, Mail, Clock, MessageCircle, ExternalLink, Navigation } from 'lucide-react';
import BookingSection from './BookingSection';

export default function ContactPage({
  lang,
  settings,
  preselectedDept,
  onCreateAppointment,
  onBackHome,
}) {
  const isHi = lang === 'hi';
  const mapQuery = encodeURIComponent(
    'Bazar Samiti Road, Near Maa Raktmala Sthan, Jhanjharpur, Bihar 847404'
  );
  const embedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Healton Hospital Bazar Samiti Road Near Maa Raktmala Sthan Jhanjharpur Bihar 847404'
  )}`;

  const whatsappUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    isHi
      ? 'नमस्ते हिल्टन हॉस्पिटल, मुझे अस्पताल के पते / पर्ची के बारे में जानकारी चाहिए।'
      : 'Hello Healton Hospital, I need contact / appointment information.'
  )}`;

  return (
    <div className="bg-white">
      {/* Compact Header Band */}
      <section className="bg-[#f4f6f9] border-b border-slate-200 py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0e1d5b] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isHi ? 'Home पर वापस जाएं' : 'Back to Home'}
          </button>

          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#0f7b43]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0f7b43]">
                {isHi ? 'Contact & Directions' : 'Contact & Directions'}
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e1d5b] tracking-tight">
              {isHi ? 'हिल्टन हॉस्पिटल से Contact करें' : 'Contact Healton Hospital, Jhanjharpur'}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base">
              {isHi
                ? '24×7 Emergency, OPD पर्ची या रास्ता जानने के लिए नीचे Contact करें।'
                : 'Reach our reception desk anytime for 24×7 emergency care, OPD appointments, or diagnostic enquiries.'}
            </p>
          </div>
        </div>
      </section>

      {/* Unified Side-by-Side Contact Desk + Map */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Structured Contact Details & Landmarks */}
            <div className="lg:col-span-5 bg-[#f4f6f9] rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div className="space-y-2 border-b border-slate-200 pb-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b91c1c]">
                    <PhoneCall className="w-4 h-4" />
                    <span>{isHi ? '24×7 Emergency Helpline' : '24×7 Emergency Helpline'}</span>
                  </div>
                  <div className="text-xl font-bold text-[#0e1d5b] space-y-1">
                    <a href={`tel:${settings.phone1}`} className="block hover:text-[#0f7b43]">
                      +91 {settings.phone1}
                    </a>
                    <a href={`tel:${settings.phone2}`} className="block hover:text-[#0f7b43]">
                      +91 {settings.phone2}
                    </a>
                  </div>
                </div>

                <div className="space-y-2 border-b border-slate-200 pb-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f7b43]">
                    <MapPin className="w-4 h-4" />
                    <span>{isHi ? 'अस्पताल का पता' : 'Hospital Address'}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    {isHi ? settings.addressHi : settings.addressEn}
                  </p>
                  <p className="inline-flex items-start gap-1.5 text-xs text-slate-600 pt-1">
                    <Navigation className="w-3.5 h-3.5 text-[#0f7b43] shrink-0 mt-0.5" />
                    <span>
                      {isHi
                        ? 'प्रमुख पहचान: माँ रक्तमाला स्थान के पास, बाजार समिति रोड़ (झंझारपुर स्टेशन एवं NH-27 से आसान पहुँच)'
                        : 'Landmark: Near Maa Raktmala Sthan, Bazar Samiti Road — easy access from Jhanjharpur Station & NH-27.'}
                    </span>
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0e1d5b]">
                    <Clock className="w-4 h-4 text-[#0f7b43]" />
                    <span>{isHi ? 'OPD समय एवं Email' : 'OPD Hours & Email'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {isHi ? settings.opdHoursHi : settings.opdHoursEn}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f7b43] pt-1">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${settings.email}`} className="hover:underline">
                      {settings.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0f7b43] hover:bg-[#0c6637] text-white text-xs sm:text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={settings.facebookUrl || 'https://www.facebook.com/profile.php?id=61597988901064'}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-[#0e1d5b] hover:border-[#0e1d5b] text-xs font-semibold"
                >
                  Facebook
                </a>
                <a
                  href={settings.instagramUrl || 'https://www.instagram.com/healtonhospital/'}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-[#0e1d5b] hover:border-[#0f7b43] text-xs font-semibold"
                >
                  Instagram
                </a>
              </div>
            </div>

            {/* Right: Google Map Embed */}
            <div className="lg:col-span-7 flex flex-col rounded-xl border border-slate-200 overflow-hidden bg-white shadow-xs">
              <iframe
                title="Healton Hospital Jhanjharpur Location Map"
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full flex-1 min-h-80 lg:min-h-[420px] border-0 block"
              />
              <div className="px-5 py-3.5 bg-[#f4f6f9] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-600">
                  {isHi
                    ? 'Bazar Samiti Road, Near Maa Raktmala Sthan, Jhanjharpur – 847404'
                    : 'Bazar Samiti Road, Near Maa Raktmala Sthan, Jhanjharpur – 847404'}
                </span>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0e1d5b] hover:bg-[#162a7a] text-white text-xs font-semibold"
                >
                  {isHi ? 'Google Maps में खोलें' : 'Open in Google Maps'}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingSection
        lang={lang}
        settings={settings}
        preselectedDept={preselectedDept}
        onCreateAppointment={onCreateAppointment}
      />
    </div>
  );
}
