const BASE_URL = 'https://healton-hospital.web.app';

const ROUTE_SEO = {
  home: {
    title: 'Healton Hospital Jhanjharpur | हिल्टन हॉस्पिटल – Orthopaedic, Trauma & Multi-Speciality',
    description:
      'हिल्टन हॉस्पिटल, बाजार समिति रोड़, माँ रक्तमाला स्थान के पास, झंझारपुर, बिहार। 24×7 इमरजेंसी, हड्डी-जोड़, स्पाइन, जाँच घर (X-Ray, USG, ECG), स्त्री व बाल रोग। कॉल: 9325801907, 9661772013.',
    path: '/',
  },
  about: {
    title: 'About Healton Hospital Jhanjharpur | HEALTON HOSPITAL LLP',
    description:
      'Learn about Healton Hospital (HEALTON HOSPITAL LLP), Jhanjharpur, Bihar – 847404. Led by Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics), offering 24×7 emergency & patient-first care.',
    path: '/about',
  },
  departments: {
    title: 'Departments & Treatments | विभाग एवं इलाज – Healton Hospital Jhanjharpur',
    description:
      'Explore all departments at Healton Hospital Jhanjharpur: Orthopaedic, Trauma, Spine, Diagnostics (X-Ray, USG, ECG), General Medicine, Gyne & Obs, Child Care & Urology.',
    path: '/department-treatment',
  },
  doctors: {
    title: 'Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics) | Doctors – Healton Hospital Jhanjharpur',
    description:
      'Consult Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics) and our specialist medical team at Healton Hospital, Bazar Samiti Road, Jhanjharpur, Bihar – 847404.',
    path: '/doctors',
  },
  facilities: {
    title: '24×7 Emergency, OT, Pharmacy & Diagnostics | Facilities – Healton Hospital Jhanjharpur',
    description:
      'Modern facilities at Healton Hospital Jhanjharpur: 24×7 Emergency & Trauma, Super-Speciality OT, Digital X-Ray, USG, ECG, Pathology, In-House Pharmacy & Patient Concession.',
    path: '/facilities',
  },
  appointment: {
    title: 'Book OPD Appointment Online | पर्ची लगाएं – Healton Hospital Jhanjharpur',
    description:
      'Book your OPD token slip online in 20 seconds at Healton Hospital, Jhanjharpur, Bihar. Instant token number & WhatsApp confirmation. Call: 9325801907.',
    path: '/appointment',
  },
  contact: {
    title: 'Address & Helpline (9325801907 / 9661772013) | Contact – Healton Hospital Jhanjharpur',
    description:
      'Visit Healton Hospital at Bazar Samiti Road, Near Maa Raktmala Sthan, Jhanjharpur, Bihar – 847404. Email: healtonhealthcare@gmail.com. 24×7 Emergency open.',
    path: '/contact',
  },
  login: {
    title: 'Admin Login | Healton Hospital',
    description: 'Staff and reception administration portal for Healton Hospital.',
    path: '/admin',
    noindex: true,
  },
  admin: {
    title: 'Admin Dashboard | Healton Hospital',
    description: 'Staff and reception administration portal for Healton Hospital.',
    path: '/admin',
    noindex: true,
  },
};

const DEPT_SEO = {
  ortho: {
    title: 'Orthopaedic & Fracture Hospital in Jhanjharpur | हड्डी व जोड़ रोग – Healton Hospital',
    description:
      'Best orthopaedic, fracture, POP plaster, knee & hip joint replacement treatment in Jhanjharpur, Madhubani by Dr. Pawan Kumar (M.S. Orthopaedics).',
  },
  trauma: {
    title: '24×7 Accident & Trauma Emergency in Jhanjharpur | ट्रॉमा एवं खेल चोट – Healton Hospital',
    description:
      '24×7 road accident trauma care, ACL ligament repair, joint dislocation & sports injury treatment at Healton Hospital, Jhanjharpur.',
  },
  spine: {
    title: 'Spine, Slip Disc & Sciatica Treatment in Jhanjharpur | रीढ़ की हड्डी – Healton Hospital',
    description:
      'Expert treatment for slip disc, sciatica, cervical neck pain, back pain & spinal fractures at Healton Hospital, Jhanjharpur, Bihar.',
  },
  diagnostics: {
    title: 'Digital X-Ray, USG, ECG & Pathology Lab in Jhanjharpur | जाँच घर – Healton Hospital',
    description:
      'In-house Digital X-Ray, Ultrasound (USG), ECG, blood & urine pathology tests with home sample collection at Healton Hospital, Jhanjharpur.',
  },
  medicine: {
    title: 'General Medicine OPD (Fever, BP, Sugar) in Jhanjharpur | Healton Hospital',
    description:
      'Accurate diagnosis & treatment for fever, blood pressure (BP), diabetes (sugar), liver & seasonal infections at Healton Hospital, Jhanjharpur.',
  },
  maternity: {
    title: 'Gyne & Obs / Maternity Care in Jhanjharpur | स्त्री एवं प्रसूति रोग – Healton Hospital',
    description:
      'Complete Gynaecology & Obstetrics (Gyne & Obs) care: antenatal checkups, normal & caesarean delivery, PCOD & women’s health in Jhanjharpur.',
  },
  child: {
    title: 'Child Specialist & Vaccination in Jhanjharpur | बाल रोग – Healton Hospital',
    description:
      'Newborn care, childhood fever treatment, growth monitoring & complete vaccination at Healton Hospital Paediatrics OPD, Jhanjharpur.',
  },
  urology: {
    title: 'Urology & Kidney Stone Care in Jhanjharpur | मूत्र रोग – Healton Hospital',
    description:
      'Treatment for kidney stones, urinary tract infection (UTI), burning urination & prostate concerns at Healton Hospital, Jhanjharpur.',
  },
};

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function applyRouteSeo(route) {
  let meta = ROUTE_SEO[route.page] || ROUTE_SEO.home;
  let path = meta.path;

  if (route.page === 'dept' && route.deptId) {
    const deptMeta = DEPT_SEO[route.deptId];
    path = `/department/${route.deptId}`;
    if (deptMeta) {
      meta = { ...deptMeta, path };
    }
  }

  const canonicalUrl = `${BASE_URL}${path}`;
  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'robots', meta.noindex ? 'noindex, nofollow' : 'index, follow');
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertCanonical(canonicalUrl);
}
