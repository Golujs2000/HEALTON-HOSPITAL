import {
  ArrowLeft,
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import BookingSection from './BookingSection';

export default function ContactPage({
  lang,
  settings,
  preselectedDept,
  onCreateAppointment,
  onBackHome,
}) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Healton Hospital Bazar Samiti Road Near Maa Raktmala Sthan Jhanjharpur Bihar 847404'
  )}`;

  const whatsappUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते हिल्टन हॉस्पिटल, मुझे अस्पताल के पते / इलाज के बारे में जानकारी चाहिए।'
      : 'Hello Healton Hospital, I need contact / appointment information.'
  )}`;

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0e1d5b]" />
            {lang === 'hi' ? 'मुख्य पेज (Home)' : 'Back to Home'}
          </button>

          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0f7b43]">
              {lang === 'hi' ? 'संपर्क एवं पता' : 'Contact & Directions'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0e1d5b]">
              {lang === 'hi'
                ? 'हिल्टन हॉस्पिटल से संपर्क करें'
                : 'Contact Healton Hospital, Jhanjharpur'}
            </h1>
            <p className="text-slate-600 text-base sm:text-lg">
              {lang === 'hi'
                ? '24×7 आपातकालीन सहायता, ओपीडी नंबर लगाने या रास्ता पूछने के लिए नीचे दिए नंबर पर कॉल करें।'
                : 'Reach us anytime for 24×7 emergency trauma care, OPD appointments, or diagnostic enquiries.'}
            </p>
          </div>

          {/* 3 Contact Cards */}
          <div className="grid md:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="h-11 w-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#0e1d5b]">
                {lang === 'hi' ? '24×7 हेल्पलाइन नंबर' : '24×7 Helpline Numbers'}
              </h2>
              <div className="space-y-1 text-base font-extrabold text-[#0f7b43]">
                <p>
                  <a href={`tel:${settings.phone1}`} className="hover:underline">
                    📞 {settings.phone1}
                  </a>
                </p>
                <p>
                  <a href={`tel:${settings.phone2}`} className="hover:underline">
                    📞 {settings.phone2}
                  </a>
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0e1d5b] hover:text-[#0f7b43]"
              >
                <MessageCircle className="w-4 h-4 text-[#0f7b43]" />
                {lang === 'hi' ? 'WhatsApp पर मैसेज करें' : 'Message on WhatsApp'}
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="h-11 w-11 rounded-xl bg-emerald-50 text-[#0f7b43] flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#0e1d5b]">
                {lang === 'hi' ? 'अस्पताल का पता' : 'Hospital Address'}
              </h2>
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                {lang === 'hi' ? settings.addressHi : settings.addressEn}
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0e1d5b] hover:text-[#0f7b43]"
              >
                {lang === 'hi' ? 'Google Map पर रास्ता देखें' : 'Open in Google Maps'}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="h-11 w-11 rounded-xl bg-blue-50 text-[#0e1d5b] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#0e1d5b]">
                {lang === 'hi' ? 'समय और ईमेल' : 'Hours & Email'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {lang === 'hi' ? settings.opdHoursHi : settings.opdHoursEn}
              </p>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f7b43]">
                <Mail className="w-4 h-4" />
                <a href={`mailto:${settings.email}`} className="hover:underline">
                  {settings.email}
                </a>
              </p>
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
