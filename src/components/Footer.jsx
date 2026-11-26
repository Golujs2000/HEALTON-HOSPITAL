import { MapPin, PhoneCall, Mail, Clock, ShieldCheck } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-50 border-t border-slate-200 text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/healton-logo.jpg"
                alt="Healton Hospital"
                className="h-12 w-auto rounded-md object-contain"
              />
              <div>
                <p className="font-display text-lg font-extrabold text-[#0e1d5b]">
                  HEALTON HOSPITAL
                </p>
                <p className="text-xs font-semibold text-[#0f7b43]">
                  {HOSPITAL_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md">
              Providing reliable Orthopaedic &amp; Trauma Care, General Medicine, Women’s &amp;
              Maternity Care, Child Healthcare, and Dr Lal PathLabs Diagnostics in Jhanjharpur,
              Madhubani, Bihar.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#0f7b43]">
              <ShieldCheck className="w-4 h-4" />
              {HOSPITAL_INFO.specialNote}
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0e1d5b]">
              Hospital Address &amp; Contact
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                <span>{HOSPITAL_INFO.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#0f7b43] shrink-0" />
                <a
                  href={`tel:${HOSPITAL_INFO.phone}`}
                  className="font-semibold text-[#0e1d5b] hover:text-[#0f7b43]"
                >
                  {HOSPITAL_INFO.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0f7b43] shrink-0" />
                <a href={`mailto:${HOSPITAL_INFO.email}`} className="hover:text-[#0e1d5b]">
                  {HOSPITAL_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0f7b43] shrink-0 mt-0.5" />
                <span>{HOSPITAL_INFO.opdHours}</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0e1d5b]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#specialties" className="hover:text-[#0f7b43] transition-colors">
                  Orthopaedic &amp; Trauma Care
                </a>
              </li>
              <li>
                <a href="#diagnostics" className="hover:text-[#0f7b43] transition-colors">
                  X-Ray, ECG &amp; Pathology
                </a>
              </li>
              <li>
                <a href="#doctor" className="hover:text-[#0f7b43] transition-colors">
                  Dr. Pawan Kumar
                </a>
              </li>
              <li>
                <a href="#book-appointment" className="hover:text-[#0f7b43] transition-colors">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Healton Hospital, Jhanjharpur, Madhubani, Bihar. All rights
            reserved.
          </p>
          <p>24/7 Emergency &amp; Trauma Care • Quality Healthcare You Can Trust</p>
        </div>
      </div>
    </footer>
  );
}
