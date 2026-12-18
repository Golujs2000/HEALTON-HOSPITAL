export const INITIAL_HOSPITAL_DATA = {
  settings: {
    hospitalNameHi: 'हिल्टन हॉस्पिटल',
    hospitalNameEn: 'HEALTON HOSPITAL',
    taglineHi: 'मल्टी-स्पेशियलिटी एवं सुपर-स्पेशियलिटी अस्पताल',
    taglineEn: 'Multi-Speciality & Super-Speciality Hospital',
    llpName: 'HEALTON HOSPITAL LLP',
    llpin: 'ACU-0143',
    phone1: '9325801907',
    phone2: '9661772013',
    whatsapp: '919325801907',
    email: 'healtonhealthcare@gmail.com',
    addressHi: 'बाजार समिति रोड़, माँ रक्तमाला स्थान के पास, झंझारपुर, बिहार – 847404',
    addressEn: 'Bazar Samiti Road, Near Maa Raktmala Sthan, Jhanjharpur, Bihar – 847404',
    opdHoursHi: 'सोमवार से शनिवार: सुबह 9:00 से शाम 7:00 बजे तक | रविवार: सुबह 10:00 से दोपहर 2:00 बजे तक',
    opdHoursEn: 'Mon – Sat: 9:00 AM – 7:00 PM | Sunday: 10:00 AM – 2:00 PM',
    emergencyTextHi: '24×7 आपातकालीन एवं ट्रॉमा सेवा उपलब्ध',
    emergencyTextEn: '24×7 Emergency & Trauma Care Available',
    noticeActive: true,
    noticeHi: 'सूचना: हड्डी, जोड़ एवं फ्रैक्चर ओपीडी प्रतिदिन उपलब्ध है • गरीब मरीजों के लिए विशेष छूट उपलब्ध।',
    noticeEn: 'Notice: Orthopaedic & Trauma OPD open daily • Special concession available for underprivileged patients.',
    adminPin: '1234',
  },
  doctors: [
    {
      id: 'doc-pawan',
      image: '/images/dr. pawan kumar.jpeg',
      nameHi: 'डॉ. पवन कुमार',
      nameEn: 'Dr. Pawan Kumar',
      degree: 'M.B.B.S., M.S. (Orthopaedics)',
      specialtyHi: 'हड्डी, जोड़, रीढ़ एवं ट्रॉमा सर्जन',
      specialtyEn: 'Orthopaedic, Joint & Trauma Surgeon',
      timingHi: 'प्रतिदिन: सुबह 9:00 – शाम 7:00',
      timingEn: 'Daily: 9:00 AM – 7:00 PM',
      available: true,
      pointsHi: [
        'हड्डी टूटना (फ्रैक्चर) व प्लास्टर का सही इलाज',
        'घुटना, कमर, गर्दन व जोड़ों के दर्द का उपचार',
        'रीढ़ की हड्डी (स्पाइन), स्लिप डिस्क व साइटिका',
        'दुर्घटना (ट्रॉमा), लिगामेंट व खेल चोट का ऑपरेशन',
      ],
      pointsEn: [
        'Fracture treatment, Plaster / POP & surgical fixation',
        'Knee, back, neck & joint pain management',
        'Spine disorders, Slip Disc & Sciatica care',
        'Accident trauma, Ligament (ACL) & sports injury surgery',
      ],
    },
  ],
  appointments: [
    {
      id: 'demo-101',
      token: 'HH-101',
      patientName: 'रामेश्वर यादव',
      phone: '9876543210',
      village: 'मधेपुर, झंझारपुर',
      department: 'हड्डी व जोड़ रोग (Orthopaedic)',
      preferredDate: new Date().toISOString().split('T')[0],
      notes: 'घुटने में सूजन और चलने में दर्द',
      status: 'confirmed',
      source: 'Walk-in',
      createdAt: new Date().toISOString(),
    },
  ],
};

export const FACILITIES_LIST = [
  {
    id: 'emergency',
    icon: 'Ambulance',
    image: '/images/facility-emergency.jpg',
    titleHi: '24×7 आपातकालीन सेवा',
    titleEn: '24×7 Emergency Service',
    descHi: 'दिन-रात एक्सीडेंट व इमरजेंसी इलाज',
    descEn: 'Round-the-clock trauma & emergency care',
    detailHi:
      'सड़क दुर्घटना, अचानक चोट लगने, तेज दर्द, बुखार या किसी भी गंभीर स्थिति में हमारे अस्पताल का इमरजेंसी वार्ड दिन-रात 24 घंटे खुला रहता है। तुरंत प्राथमिक उपचार, दर्द नियंत्रण, पट्टी, टांके और डॉक्टर की देखरेख उपलब्ध है।',
    detailEn:
      'Our emergency and trauma stabilization unit operates 24 hours a day, 7 days a week for road accidents, fractures, acute pain, and medical emergencies with immediate doctor supervision.',
  },
  {
    id: 'ot',
    icon: 'HeartPulse',
    image: '/images/facility-ot.jpg',
    titleHi: 'सुपर स्पेशियलिटी ऑपरेशन थिएटर',
    titleEn: 'Super-Speciality OT',
    descHi: 'आधुनिक मशीनों से सुरक्षित ऑपरेशन',
    descEn: 'Modern modular operation theatre',
    detailHi:
      'हड्डी जोड़ने, प्लेट/रॉड लगाने, जोड़ प्रत्यारोपण (Joint Replacement) और ट्रॉमा सर्जरी के लिए स्वच्छ, संक्रमण-रहित और आधुनिक उपकरणों से सुसज्जित ऑपरेशन थिएटर।',
    detailEn:
      'Clean, sterile, and well-equipped modular operation theatre designed for orthopaedic fracture fixation, joint replacement, and trauma surgeries.',
  },
  {
    id: 'diagnostics',
    icon: 'Microscope',
    image: '/images/facility-diagnostics.jpg',
    titleHi: 'एडवांस जाँच सुविधाएं',
    titleEn: 'Advanced Diagnostics',
    descHi: 'X-Ray, USG, ECG व पैथोलॉजी एक जगह',
    descEn: 'X-Ray, Ultrasound, ECG & Lab',
    detailHi:
      'अब जाँच के लिए बाहर जाने की जरूरत नहीं। अस्पताल के अंदर ही डिजिटल एक्स-रे (X-Ray), अल्ट्रासाउंड (USG), ईसीजी (ECG) और डॉ. लाल पैथलैब्स के माध्यम से खून व पेशाब की सभी जाँच उपलब्ध हैं।',
    detailEn:
      'Complete diagnostic support under one roof including Digital X-Ray, Ultrasound (USG), ECG, and authorised pathology blood/urine investigations.',
  },
  {
    id: 'pharmacy',
    icon: 'Pill',
    image: '/images/facility-pharmacy.jpg',
    titleHi: 'इन-हाउस फार्मेसी (दवाखाना)',
    titleEn: 'In-House Pharmacy',
    descHi: 'अस्पताल में ही सभी असली दवाइयाँ',
    descEn: 'Genuine medicines inside hospital',
    detailHi:
      'मरीजों और उनके परिजनों की सुविधा के लिए अस्पताल परिसर में ही 100% असली और सही कीमत पर सभी जरूरी दवाइयाँ, प्लास्टर सामग्री और सर्जिकल सामान उपलब्ध है।',
    detailEn:
      'Convenient on-campus pharmacy stocking genuine medicines, orthopaedic supports, casting materials, and surgical supplies at fair prices.',
  },
  {
    id: 'welfare',
    icon: 'HandHeart',
    image: '/images/facility-welfare.jpg',
    titleHi: 'गरीब मरीजों के लिए विशेष छूट',
    titleEn: 'Special Patient Concession',
    descHi: 'जरूरतमंद परिवारों के लिए कम खर्च में इलाज',
    descEn: 'Affordable care & fee concession',
    detailHi:
      'हिल्टन हॉस्पिटल का मानना है कि पैसे की कमी से किसी का इलाज नहीं रुकना चाहिए। गरीब, किसान और जरूरतमंद परिवारों को ओपीडी, जाँच और इलाज में विशेष छूट व सहायता दी जाती है।',
    detailEn:
      'We believe quality healthcare should be accessible to everyone. Special fee concessions and support are provided to underprivileged and needy families.',
  },
];

export const SPECIALTIES_LIST = [
  {
    id: 'ortho',
    icon: 'Bone',
    image: '/images/dept-ortho.jpg',
    titleHi: 'हड्डी व जोड़ रोग (ऑर्थोपेडिक)',
    titleEn: 'Orthopaedic (Bone & Joint)',
    overviewHi:
      'डॉ. पवन कुमार (M.B.B.S., M.S. Orthopaedics) के नेतृत्व में टूटी हड्डी, जोड़ों के दर्द, रीढ़ की हड्डी और गठिया का आधुनिक एवं सुरक्षित इलाज।',
    overviewEn:
      'Comprehensive bone, joint, spine, and arthritis care led by Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics) with modern surgical and non-surgical treatments.',
    detailedDescHi:
      'हिल्टन हॉस्पिटल का ऑर्थोपेडिक (हड्डी व जोड़) विभाग झंझारपुर और पूरे मधुबनी जिले के मरीजों के लिए एक भरोसेमंद केंद्र है। यहाँ हर मरीज की पहले ध्यान से जाँच और डिजिटल एक्स-रे किया जाता है। छोटे फ्रैक्चर के लिए आरामदायक प्लास्टर (POP / फाइबर कास्ट) लगाया जाता है, और गंभीर हड्डी टूटने पर आधुनिक ऑपरेशन थिएटर में प्लेट या रॉड से सुरक्षित ऑपरेशन किया जाता है। हमारा उद्देश्य कम खर्च में मरीज को फिर से अपने पैरों पर खड़ा करना है।',
    detailedDescEn:
      'The Orthopaedic Department at Healton Hospital is a trusted centre for patients across Jhanjharpur and Madhubani district. Every patient undergoes thorough clinical evaluation and digital X-ray imaging before treatment. Simple fractures are managed conservatively with comfortable POP or fibre casts, while complex fractures are treated in our modular operation theatre using modern fixation techniques so patients regain full mobility safely.',
    careProcessHi: [
      'डॉ. पवन कुमार द्वारा हड्डी व जोड़ की विस्तृत जाँच',
      'अस्पताल के अंदर ही तुरंत डिजिटल एक्स-रे (X-Ray)',
      'सही सलाह: दवा, प्लास्टर या आधुनिक ऑपरेशन',
      'ठीक होने तक नियमित फॉलो-अप और कसरत की जानकारी',
    ],
    careProcessEn: [
      'Detailed clinical evaluation by Dr. Pawan Kumar',
      'Immediate in-house Digital X-Ray & blood tests if needed',
      'Personalized plan: medication, POP plaster, or surgery',
      'Guided follow-up visits and physiotherapy recovery',
    ],
    itemsHi: [
      'हड्डी टूटना (फ्रैक्चर) व प्लास्टर / POP',
      'घुटना, कंधा, कूल्हा व कमर दर्द का इलाज',
      'रीढ़ की हड्डी (स्पाइन), स्लिप डिस्क, साइटिका',
      'गठिया (आर्थराइटिस) व जोड़ बदलना',
    ],
    itemsEn: [
      'Fracture treatment & Plaster / POP',
      'Knee, shoulder, hip & back pain care',
      'Spine disorders, Slip Disc & Sciatica',
      'Arthritis & Joint replacement surgery',
    ],
    symptomsHi: [
      'चलने-फिरने या सीढ़ी चढ़ने में घुटने में तेज दर्द',
      'कमर से पैर तक झनझनाहट या नस दबना (साइटिका)',
      'गिरने या चोट लगने से हाथ-पैर में सूजन व हड्डी टूटना',
      'सुबह उठने पर जोड़ों में अकड़न या गठिया की समस्या',
    ],
    symptomsEn: [
      'Knee pain while walking or climbing stairs',
      'Lower back pain radiating to legs (Sciatica / Slip Disc)',
      'Swelling or suspected bone fracture after a fall',
      'Morning joint stiffness or chronic arthritis',
    ],
    treatments: [
      {
        titleHi: 'फ्रैक्चर व प्लास्टर (POP / स्लैब)',
        titleEn: 'Fracture Management & Plaster',
        descHi: 'एक्स-रे द्वारा सही जाँच करके बिना ऑपरेशन (प्लास्टर) या आधुनिक प्लेट/रॉड ऑपरेशन द्वारा हड्डी जोड़ना।',
        descEn: 'Accurate X-ray evaluation followed by Plaster/POP immobilization or modern plate/nail fixation.',
      },
      {
        titleHi: 'जोड़ प्रत्यारोपण (Joint Replacement)',
        titleEn: 'Knee & Hip Joint Replacement',
        descHi: 'बहुत पुराने घुटने व कूल्हे के दर्द के लिए आधुनिक जोड़ बदलने का ऑपरेशन ताकि मरीज फिर से आराम से चल सके।',
        descEn: 'Advanced knee and hip replacement surgery for severe arthritis to restore pain-free mobility.',
      },
      {
        titleHi: 'रीढ़ की हड्डी (स्पाइन एवं स्लिप डिस्क)',
        titleEn: 'Spine, Slip Disc & Sciatica Care',
        descHi: 'गर्दन व कमर की नस दबने, स्लिप डिस्क और साइटिका का दवा, बेल्ट, फिजियोथेरेपी व जरूरत पड़ने पर सर्जरी से इलाज।',
        descEn: 'Targeted treatment for cervical pain, slip disc, and sciatica through medication, rehab, and spine care.',
      },
      {
        titleHi: 'गठिया व जोड़ों की सूजन का इलाज',
        titleEn: 'Arthritis & Joint Pain Clinic',
        descHi: 'कंधे का जाम होना (फ्रोज़न शोल्डर), यूरिक एसिड व उम्र से जुड़े जोड़ों के दर्द का नियमित उपचार।',
        descEn: 'Dedicated management for osteoarthritis, frozen shoulder, gout, and chronic joint inflammation.',
      },
    ],
  },
  {
    id: 'trauma',
    icon: 'Activity',
    image: '/images/dept-trauma.jpg',
    titleHi: 'दुर्घटना एवं खेल चोट (ट्रॉमा)',
    titleEn: 'Trauma & Sports Injury',
    overviewHi:
      'सड़क दुर्घटना, ऊंचाई से गिरने या खेल के दौरान लगी गंभीर चोटों के लिए 24×7 तुरंत इमरजेंसी और ट्रॉमा ऑपरेशन की सुविधा।',
    overviewEn:
      '24×7 emergency trauma stabilization, accident injury surgery, and ligament reconstruction for fast and safe recovery.',
    detailedDescHi:
      'दुर्घटना या खेल में लगी चोट में शुरुआती कुछ घंटे सबसे कीमती होते हैं। हिल्टन हॉस्पिटल में 24×7 ट्रॉमा इमरजेंसी टीम हमेशा तैयार रहती है। सड़क दुर्घटना, हाथ-पैर कुचलने, कंधे या कूल्हे के उतरने और घुटने के लिगामेंट (ACL) फटने जैसी स्थितियों में तुरंत दर्द निवारण, टांके, एक्स-रे और विशेषज्ञ ऑपरेशन की सुविधा उपलब्ध है।',
    detailedDescEn:
      'In accident and sports injuries, timely emergency care makes all the difference. Healton Hospital maintains a 24×7 Trauma Emergency unit equipped for immediate pain relief, wound stabilization, X-ray diagnosis, joint dislocation reduction, and ligament (ACL) injury repair.',
    careProcessHi: [
      'इमरजेंसी में पहुंचते ही तुरंत प्राथमिक उपचार व दर्द नियंत्रण',
      'घाव की सफाई, टांके और डिजिटल एक्स-रे जाँच',
      'जरूरत के अनुसार प्लास्टर, इमोबिलाइजेशन या ऑपरेशन',
      'दर्द प्रबंधन और पूरी तरह ठीक होने तक पुनर्वास सहायता',
    ],
    careProcessEn: [
      'Immediate triage, bleeding control & pain stabilization',
      'Wound care, suturing & urgent Digital X-Ray',
      'Splinting, joint reduction, or emergency trauma surgery',
      'Structured pain management & movement rehabilitation',
    ],
    itemsHi: [
      'सड़क दुर्घटना (एक्सीडेंट) में लगी चोट',
      'हड्डी व जोड़ की गंभीर चोट का तुरंत इलाज',
      'ACL / लिगामेंट और मांसपेशी की चोट',
      'दर्द प्रबंधन एवं फिजियोथेरेपी पुनर्वास',
    ],
    itemsEn: [
      'Road accident & emergency injury care',
      'Complex bone & joint trauma management',
      'ACL / Ligament & sports injury treatment',
      'Pain management & rehabilitation',
    ],
    symptomsHi: [
      'सड़क दुर्घटना के बाद खून बहना, घाव या हड्डी खिसकना',
      'खेलते या दौड़ते समय घुटने/टखने की नस मुड़ना (लिगामेंट चोट)',
      'कंधा या कूल्हा अपनी जगह से उतर जाना (Dislocation)',
      'काम के दौरान हाथ-पैर में गंभीर चोट लगना',
    ],
    symptomsEn: [
      'Road accident wounds, bleeding, or severe limb trauma',
      'Twisted knee or ankle while running or playing (ACL/Ligament tear)',
      'Shoulder or hip joint dislocation',
      'Workplace or machinery-related limb injuries',
    ],
    treatments: [
      {
        titleHi: '24×7 एक्सीडेंट व ट्रॉमा इमरजेंसी',
        titleEn: '24×7 Accident & Trauma Stabilization',
        descHi: 'दुर्घटना के तुरंत बाद दर्द नियंत्रण, टांके, पट्टी, एक्स-रे और इमरजेंसी ऑपरेशन की व्यवस्था।',
        descEn: 'Immediate trauma resuscitation, wound suturing, pain relief, X-ray, and emergency surgical care.',
      },
      {
        titleHi: 'लिगामेंट एवं ACL चोट का इलाज',
        titleEn: 'ACL & Ligament Injury Repair',
        descHi: 'घुटने की लचक, लिगामेंट फटने और मांसपेशी खिंचाव का सटीक इलाज व रिहैबिलिटेशन।',
        descEn: 'Specialized diagnosis and repair for torn knee ligaments (ACL/PCL) and meniscus injuries.',
      },
      {
        titleHi: 'जोड़ उतरने (Dislocation) का उपचार',
        titleEn: 'Joint Dislocation Reduction',
        descHi: 'उतरे हुए कंधे, कोहनी या कूल्हे को सुरक्षित तरीके से बिना दर्द के वापस अपनी जगह बिठाना।',
        descEn: 'Safe, painless closed reduction and stabilization of dislocated joints.',
      },
      {
        titleHi: 'दर्द प्रबंधन व पुनर्वास',
        titleEn: 'Pain Management & Rehabilitation',
        descHi: 'ऑपरेशन या प्लास्टर हटने के बाद हाथ-पैर की ताकत वापस लाने के लिए सही कसरत व देखभाल।',
        descEn: 'Post-trauma rehabilitation plans to restore strength, flexibility, and normal daily movement.',
      },
    ],
  },
  {
    id: 'spine',
    icon: 'Layers',
    image: '/images/dept-spine.jpg',
    titleHi: 'रीढ़ की हड्डी एवं कमर दर्द (स्पाइन)',
    titleEn: 'Spine & Back Pain Care',
    overviewHi:
      'कमर दर्द, गर्दन दर्द (सर्वाइकल), स्लिप डिस्क, साइटिका (नस दबना) और रीढ़ की हड्डी की चोट का बिना ऑपरेशन व आधुनिक सर्जरी द्वारा सही इलाज।',
    overviewEn:
      'Specialized Spine care for slip disc, sciatica, cervical spondylosis, chronic back/neck pain, and spinal injuries led by Dr. Pawan Kumar.',
    detailedDescHi:
      'आजकल भारी काम, झुककर काम करने, लगातार बैठने या चोट लगने से कमर दर्द, स्लिप डिस्क और साइटिका (कमर से पैर तक झनझनाहट व दर्द) की समस्या आम हो गई है। हिल्टन हॉस्पिटल के स्पाइन विभाग में ज्यादातर मरीजों का इलाज सही दवा, स्पाइन बेल्ट और फिजियोथेरेपी कसरत से ही किया जाता है, और गंभीर नस दबने पर सुरक्षित स्पाइन उपचार उपलब्ध है।',
    detailedDescEn:
      'Back pain, cervical stiffness, slip disc, and sciatica can severely affect daily work and walking. At Healton Hospital’s Spine unit, most patients recover with accurate diagnosis, targeted medication, posture & physiotherapy rehabilitation—while complex nerve compression or spinal fractures receive expert surgical care.',
    careProcessHi: [
      'डॉ. पवन कुमार द्वारा कमर, गर्दन व नसों की विस्तृत जाँच',
      'जरूरत के अनुसार डिजिटल एक्स-रे (X-Ray) व अन्य जाँच',
      'दवा, कमर बेल्ट व फिजियोथेरेपी द्वारा दर्द से राहत',
      'दोबारा कमर दर्द न हो इसके लिए सही उठने-बैठने व कसरत की सलाह',
    ],
    careProcessEn: [
      'Detailed spine & nerve examination by Dr. Pawan Kumar',
      'Digital Spine X-Ray and diagnostic evaluation',
      'Conservative care: medication, braces & physiotherapy',
      'Posture guidance and exercises to prevent recurrence',
    ],
    itemsHi: [
      'स्लिप डिस्क (Slip Disc) व साइटिका का इलाज',
      'कमर दर्द एवं गर्दन दर्द (सर्वाइकल स्पॉन्डिलाइटिस)',
      'हाथ-पैर में झनझनाहट या नस दबने का उपचार',
      'रीढ़ की हड्डी में चोट या फ्रैक्चर की देखभाल',
    ],
    itemsEn: [
      'Slip Disc & Sciatica management',
      'Lower back pain & Cervical Spondylosis',
      'Nerve compression, numbness & tingling care',
      'Spinal trauma & vertebral fracture treatment',
    ],
    symptomsHi: [
      'कमर से कूल्हे और पैर के नीचे तक जाने वाला तेज दर्द (साइटिका)',
      'गर्दन में जकड़न, चक्कर आना या हाथों में सुन्नपन/झनझनाहट',
      'झुकने, वजन उठाने या थोड़ी देर खड़े रहने में कमर में तेज दर्द',
      'गिरने या चोट लगने के बाद रीढ़ की हड्डी में दर्द या कमजोरी',
    ],
    symptomsEn: [
      'Sharp pain radiating from lower back down the leg (Sciatica)',
      'Neck stiffness, dizziness, or numbness/tingling in arms',
      'Pain while bending, lifting, or standing for long periods',
      'Back pain or limb weakness following a fall or spine injury',
    ],
    treatments: [
      {
        titleHi: 'स्लिप डिस्क व साइटिका (Slip Disc & Sciatica)',
        titleEn: 'Slip Disc & Sciatica Clinic',
        descHi: 'दबी हुई नस को आराम देने के लिए सही दवा, बेड रेस्ट गाइडेंस, कमर बेल्ट और कसरत द्वारा बिना ऑपरेशन इलाज।',
        descEn: 'Non-surgical nerve decompression plans with targeted medication, lumbar support, and guided rehab.',
      },
      {
        titleHi: 'गर्दन व सर्वाइकल दर्द (Cervical Care)',
        titleEn: 'Cervical Spondylosis Treatment',
        descHi: 'गर्दन दर्द, कंधे में खिंचाव और हाथों की झनझनाहट के लिए सर्वाइकल कॉलर, दवा व फिजियोथेरेपी।',
        descEn: 'Effective relief for neck stiffness, shoulder radiation, and cervical nerve irritation.',
      },
      {
        titleHi: 'रीढ़ की हड्डी का फ्रैक्चर व चोट',
        titleEn: 'Spinal Trauma & Fracture Care',
        descHi: 'ऊंचाई से गिरने या दुर्घटना में रीढ़ की हड्डी की चोट का तुरंत एक्स-रे, ब्रेस और विशेषज्ञ उपचार।',
        descEn: 'Urgent evaluation, spinal bracing, and surgical stabilization for vertebral fractures.',
      },
      {
        titleHi: 'कमर दर्द पुनर्वास एवं फिजियोथेरेपी',
        titleEn: 'Back Pain Rehab & Posture Care',
        descHi: 'पुरानी कमर दर्द की समस्या को जड़ से कम करने के लिए मांसपेशियों को मजबूत करने वाली आसान कसरत।',
        descEn: 'Structured core-strengthening and posture correction to prevent chronic back pain.',
      },
    ],
  },
  {
    id: 'diagnostics',
    icon: 'ScanLine',
    image: '/images/facility-diagnostics.jpg',
    titleHi: 'जाँच सुविधाएं (डायग्नोस्टिक्स)',
    titleEn: 'Diagnostic & Lab Services',
    overviewHi:
      'अस्पताल के अंदर ही डिजिटल एक्स-रे, अल्ट्रासाउंड, ईसीजी और डॉ. लाल पैथलैब्स अधिकृत खून-पेशाब की जाँच एवं होम कलेक्शन।',
    overviewEn:
      'In-house Digital X-Ray, Ultrasound (USG), ECG, and authorised pathology lab testing with accurate computerized reports.',
    detailedDescHi:
      'सही इलाज के लिए सही जाँच सबसे जरूरी है। अब झंझारपुर के लोगों को जाँच के लिए अलग-अलग जगह भटकने की जरूरत नहीं है। हिल्टन हॉस्पिटल में एक ही छत के नीचे साफ डिजिटल एक्स-रे, अल्ट्रासाउंड (USG), ईसीजी और डॉ. लाल पैथलैब्स के माध्यम से भरोसेमंद खून व पेशाब की जाँच की जाती है। सभी रिपोर्ट डॉक्टर द्वारा देखकर समझाई जाती हैं।',
    detailedDescEn:
      'Accurate diagnosis is the foundation of effective treatment. Healton Hospital offers in-house Digital X-Ray, Ultrasound (USG), ECG, and authorised pathology blood/urine investigations under one roof, with computerized reports reviewed directly by our doctors and home sample collection available.',
    careProcessHi: [
      'रिसेप्शन पर जाँच की पर्ची बनवाएं या घर से सैंपल बुक करें',
      'बिना लंबी लाइन के आधुनिक मशीनों से जाँच',
      'कंप्यूटराइज्ड और भरोसेमंद रिपोर्ट समय पर प्राप्त करें',
      'हमारे डॉक्टर द्वारा रिपोर्ट की मुफ्त समीक्षा व सलाह',
    ],
    careProcessEn: [
      'Register at diagnostics desk or book home sample collection',
      'Quick testing on calibrated digital X-Ray, USG & ECG units',
      'Receive accurate computerized lab & imaging reports',
      'Direct clinical review of reports by hospital physicians',
    ],
    itemsHi: [
      'डिजिटल एक्स-रे (X-Ray) व ईसीजी (ECG)',
      'अल्ट्रासाउंड (Ultrasound / USG)',
      'खून, पेशाब व सभी पैथोलॉजी जाँच',
      'डॉ. लाल पैथलैब्स सैंपल कलेक्शन व होम विजिट',
    ],
    itemsEn: [
      'Digital X-Ray & ECG screening',
      'Ultrasound (USG) imaging',
      'Blood, Urine & Pathology tests',
      'Authorised Lab & Home sample collection',
    ],
    symptomsHi: [
      'हड्डी टूटने या छाती में संक्रमण की जाँच के लिए एक्स-रे',
      'दिल की धड़कन या सीने में दर्द के लिए तुरंत ईसीजी (ECG)',
      'पेट दर्द, पथरी या गर्भावस्था जाँच के लिए अल्ट्रासाउंड',
      'बुखार, शुगर, थायराइड, लीवर, किडनी के लिए खून व पेशाब जाँच',
    ],
    symptomsEn: [
      'Suspected bone fracture or chest infection needing X-Ray',
      'Chest discomfort or palpitations requiring ECG',
      'Abdominal pain, stones, or pregnancy check via Ultrasound',
      'Fever, diabetes, thyroid, liver, or kidney blood & urine panels',
    ],
    treatments: [
      {
        titleHi: 'डिजिटल एक्स-रे (Digital X-Ray)',
        titleEn: 'High-Clarity Digital X-Ray',
        descHi: 'साफ और तुरंत मिलने वाली एक्स-रे फिल्म जिससे डॉक्टर बारीकी से हड्डी व छाती की स्थिति देख सकें।',
        descEn: 'Fast, crisp digital X-ray imaging for accurate bone, joint, spine, and chest diagnosis.',
      },
      {
        titleHi: 'ईसीजी (ECG) व दिल की जाँच',
        titleEn: 'ECG Cardiac Screening',
        descHi: 'दिल की धड़कन, बीपी और सीने के दर्द की तुरंत जाँच रिपोर्ट।',
        descEn: 'Quick electrocardiogram screening for heart rhythm and chest pain evaluation.',
      },
      {
        titleHi: 'अल्ट्रासाउंड (Ultrasound / USG)',
        titleEn: 'Ultrasound (USG) Imaging',
        descHi: 'पेट, गुर्दे की पथरी, लीवर व गर्भवती महिलाओं की सुरक्षित अल्ट्रासाउंड जाँच।',
        descEn: 'Safe diagnostic ultrasound for abdominal organs, kidney stones, and antenatal care.',
      },
      {
        titleHi: 'खून व पेशाब की जाँच + होम कलेक्शन',
        titleEn: 'Blood, Urine Tests & Home Collection',
        descHi: 'डॉ. लाल पैथलैब्स अधिकृत सैंपल कलेक्शन सेंटर — घर बैठे भी सैंपल लेने की सुविधा।',
        descEn: 'Authorised pathology blood and urine testing with convenient home sample collection.',
      },
    ],
  },
  {
    id: 'medicine',
    icon: 'Stethoscope',
    image: '/images/dept-medicine.jpg',
    titleHi: 'जनरल मेडिसिन (सामान्य रोग)',
    titleEn: 'General Medicine OPD',
    overviewHi:
      'बुखार, बीपी, शुगर, पेट के रोग, सांस की तकलीफ और मौसमी बीमारियों का अनुभवी डॉक्टर द्वारा सही परामर्श और इलाज।',
    overviewEn:
      'Complete primary and chronic medical care for fever, hypertension, diabetes, infections, and adult health issues.',
    detailedDescHi:
      'गांव और शहर के परिवारों में बुखार, बीपी (ब्लड प्रेशर), शुगर (डायबिटीज), गैस-एसिडिटी और मौसमी संक्रमण आम समस्याएं हैं। हमारे जनरल मेडिसिन विभाग में कम से कम जरूरी दवाओं के साथ बीमारी की जड़ तक पहुँचकर इलाज किया जाता है, ताकि मरीज जल्दी स्वस्थ हो और बेवजह खर्च न हो।',
    detailedDescEn:
      'Our General Medicine OPD provides thorough primary and chronic disease care for adults and senior citizens. From persistent fevers and seasonal infections to long-term management of Blood Pressure (BP), Diabetes, and digestive disorders, our focus is accurate diagnosis and rational, affordable medication.',
    careProcessHi: [
      'लक्षण, बुखार, बीपी और पल्स की शुरुआती जाँच',
      'जरूरत होने पर खून, पेशाब या शुगर की जाँच',
      'सही दवा और खान-पान की आसान सलाह',
      'नियमित बीपी-शुगर नियंत्रण के लिए फॉलो-अप',
    ],
    careProcessEn: [
      'Vital check (Temperature, BP, Pulse & Oxygen)',
      'Targeted blood/urine screening if indicated',
      'Clear prescription and easy-to-follow diet guidance',
      'Ongoing follow-up for chronic BP & diabetes control',
    ],
    itemsHi: [
      'बुखार, खांसी, जुकाम व मौसमी बीमारी',
      'बीपी (BP) व शुगर (डायबिटीज) की जाँच-इलाज',
      'पेट दर्द, गैस, पीलिया व कमजोरी का इलाज',
      'बुजुर्गों के लिए नियमित स्वास्थ्य जांच',
    ],
    itemsEn: [
      'Fever, cold, cough & seasonal infections',
      'Blood pressure (BP) & Diabetes care',
      'Stomach, liver & general weakness treatment',
      'Senior citizen regular health checkups',
    ],
    symptomsHi: [
      'लगातार बुखार, ठंड लगना, टाइफाइड या डेंगू के लक्षण',
      'ब्लड प्रेशर (BP) बढ़ना-घटना, चक्कर आना या सिरदर्द',
      'डायबिटीज (शुगर), बार-बार प्यास लगना या कमजोरी',
      'पेट में गैस, एसिडिटी, उल्टी, दस्त या पीलिया',
    ],
    symptomsEn: [
      'Persistent fever, chills, typhoid, or seasonal viral illness',
      'High/low blood pressure, dizziness, or frequent headaches',
      'High blood sugar, fatigue, or uncontrolled diabetes',
      'Acidity, stomach infection, jaundice, or breathing difficulty',
    ],
    treatments: [
      {
        titleHi: 'बुखार एवं संक्रमण रोग क्लिनिक',
        titleEn: 'Fever & Infection Management',
        descHi: 'वायरल बुखार, टाइफाइड, मलेरिया, खांसी और सांस की तकलीफ का सही जाँच के बाद इलाज।',
        descEn: 'Evidence-based treatment for viral fever, typhoid, respiratory infections, and seasonal illnesses.',
      },
      {
        titleHi: 'बीपी व शुगर (डायबिटीज) नियंत्रण',
        titleEn: 'BP & Diabetes Care Clinic',
        descHi: 'लंबे समय तक बीपी और शुगर को नियंत्रित रखने के लिए सही दवा और खान-पान की सलाह।',
        descEn: 'Regular monitoring, medication adjustment, and lifestyle guidance for BP and diabetes.',
      },
      {
        titleHi: 'पेट, लीवर व पाचन रोग उपचार',
        titleEn: 'Gastro & Liver Care',
        descHi: 'गैस, अल्सर, पीलिया, भूख न लगना और पेट के संक्रमण का असरदार इलाज।',
        descEn: 'Diagnosis and treatment for acidity, gastritis, jaundice, and digestive disorders.',
      },
    ],
  },
  {
    id: 'maternity',
    icon: 'HeartHandshake',
    image: '/images/dept-maternity.jpg',
    titleHi: 'स्त्री एवं प्रसूति रोग (Gyne & Obs)',
    titleEn: 'Gynaecology & Obstetrics (Gyne & Obs)',
    overviewHi:
      'गर्भवती महिलाओं की पूरी देखभाल, सामान्य एवं सिजेरियन प्रसव (डिलीवरी), और महिलाओं के सभी स्त्री रोगों (Gyne & Obs) का सुरक्षित व सम्मानजनक इलाज।',
    overviewEn:
      'Complete Gynaecology & Obstetrics (Gyne & Obs) care including antenatal pregnancy checkups, normal & caesarean delivery support, and women’s reproductive health.',
    detailedDescHi:
      'हिल्टन हॉस्पिटल का स्त्री एवं प्रसूति रोग (Gyne & Obs) विभाग माँ और होने वाले बच्चे दोनों की सुरक्षा को सबसे ऊपर रखता है। यहाँ गर्भावस्था के पहले महीने से लेकर सुरक्षित डिलीवरी (सामान्य व ऑपरेशन द्वारा) और प्रसव के बाद की पूरी देखभाल की जाती है। इसके साथ ही महिलाओं की अन्य समस्याओं जैसे अनियमित मासिक धर्म, सफेद पानी, गर्भाशय (बच्चादानी) की गाँठ, पीसीओडी (PCOD) और खून की कमी का भरोसेमंद इलाज उपलब्ध है।',
    detailedDescEn:
      'The Gynaecology & Obstetrics (Gyne & Obs) department at Healton Hospital prioritizes the safety and comfort of women at every stage of life. From first-trimester antenatal monitoring, anaemia & BP care, ultrasound guidance, and safe normal or caesarean (C-section) delivery support to treatment for irregular periods, PCOD, fibroids, and pelvic infections, patients receive respectful specialist care.',
    careProcessHi: [
      'गर्भावस्था या स्त्री रोग की शुरुआती जाँच, वजन, बीपी और हीमोग्लोबिन टेस्ट',
      'सुरक्षित अल्ट्रासाउंड (USG) और बच्चे के विकास / गर्भाशय की जांच',
      'आयरन, कैल्शियम, टीकाकरण, दवा और पोषण मार्गदर्शन',
      'सुरक्षित प्रसव (सामान्य/सिजेरियन डिलीवरी) एवं प्रसव के बाद देखभाल',
    ],
    careProcessEn: [
      'Antenatal or gynaecological checkup: weight, BP & haemoglobin test',
      'Safe Ultrasound (USG) for baby growth or pelvic evaluation',
      'Supplements, maternal vaccination, medication & diet plan',
      'Safe normal/caesarean delivery support & postnatal care',
    ],
    itemsHi: [
      'गर्भवती महिलाओं की नियमित जाँच (ANC)',
      'सामान्य एवं सिजेरियन (C-Section) डिलीवरी देखभाल',
      'अनियमित पीरियड्स, सफेद पानी व PCOD का इलाज',
      'गर्भाशय (बच्चादानी) की समस्या व खून की कमी (एनीमिया)',
    ],
    itemsEn: [
      'Regular antenatal & pregnancy checkups (ANC)',
      'Normal & Caesarean (C-Section) maternity care',
      'Irregular periods, PCOD & pelvic infection treatment',
      'Uterine health, anaemia & pregnancy counseling',
    ],
    symptomsHi: [
      'गर्भावस्था के दौरान नियमित चेकअप, खून की कमी, सूजन या बीपी की जाँच',
      'मासिक धर्म (पीरियड्स) में अनियमितता, अधिक रक्तस्राव या तेज दर्द',
      'सफेद पानी की समस्या, खुजली या कमर-पेट के निचले हिस्से में दर्द',
      'गर्भधारण से जुड़ी सलाह, हाई-रिस्क प्रेग्नेंसी और अल्ट्रासाउंड मार्गदर्शन',
    ],
    symptomsEn: [
      'Routine pregnancy checkups, anaemia, swelling, or BP monitoring',
      'Irregular or painful menstrual cycles, or heavy bleeding',
      'Vaginal discharge, pelvic infection, or lower abdominal pain',
      'Pre-conception, high-risk pregnancy & maternity nutrition counseling',
    ],
    treatments: [
      {
        titleHi: 'गर्भावस्था जाँच (Obstetrics / Antenatal Care)',
        titleEn: 'Obstetrics & Antenatal Pregnancy Care',
        descHi: 'माँ और गर्भ में पल रहे बच्चे की सेहत के लिए हर महीने नियमित जाँच, आयरन-कैल्शियम, टीकाकरण और हाई-रिस्क प्रेग्नेंसी की देखभाल।',
        descEn: 'Month-by-month pregnancy monitoring, supplements, maternal immunization, and high-risk pregnancy management.',
      },
      {
        titleHi: 'सुरक्षित प्रसव एवं जच्चा-बच्चा देखभाल (Delivery Care)',
        titleEn: 'Normal & Caesarean Delivery Care',
        descHi: 'सामान्य प्रसव व जरूरत पड़ने पर सुरक्षित सिजेरियन (ऑपरेशन) डिलीवरी तथा डिलीवरी के बाद माँ व नवजात की पूरी देखभाल।',
        descEn: 'Safe normal and C-section delivery support with dedicated postnatal care for both mother and newborn.',
      },
      {
        titleHi: 'स्त्री रोग उपचार (Gynaecology Clinic)',
        titleEn: 'Gynaecology & Women’s Health Clinic',
        descHi: 'अनियमित मासिक धर्म, पीसीओडी (PCOD), सफेद पानी, संक्रमण, गर्भाशय की गाँठ व खून की कमी (एनीमिया) का सही इलाज।',
        descEn: 'Confidential diagnosis and treatment for menstrual disorders, PCOD, infections, fibroids, and anaemia.',
      },
      {
        titleHi: 'निःसंतानता एवं गर्भधारण परामर्श',
        titleEn: 'Fertility & Pre-Conception Counseling',
        descHi: 'गर्भधारण में आ रही समस्याओं की जाँच, सही सलाह और जरूरी दवा व अल्ट्रासाउंड मार्गदर्शन।',
        descEn: 'Initial fertility evaluation, hormonal screening, and pre-conception medical guidance.',
      },
    ],
  },
  {
    id: 'child',
    icon: 'Baby',
    image: '/images/dept-child.jpg',
    titleHi: 'बाल रोग एवं नवजात शिशु (पीडियाट्रिक्स)',
    titleEn: 'Child Care & Paediatrics',
    overviewHi:
      'नवजात शिशुओं से लेकर बड़े बच्चों तक के लिए कोमल और भरोसेमंद इलाज, टीकाकरण और सही विकास की सलाह।',
    overviewEn:
      'Gentle, attentive medical care for newborns, infants, and growing children, including immunization and nutrition.',
    detailedDescHi:
      'बच्चे अपनी तकलीफ बोलकर नहीं बता सकते, इसलिए उनकी जाँच बहुत धैर्य और अनुभव से होनी चाहिए। हिल्टन हॉस्पिटल में नवजात शिशु (नए जन्मे बच्चे) से लेकर 14 साल तक के बच्चों के बुखार, खांसी-जुकाम, निमोनिया, उल्टी-दस्त और कमजोरी का सही इलाज एवं संपूर्ण टीकाकरण किया जाता है।',
    detailedDescEn:
      'Children require gentle, patient-focused evaluation. Our Paediatrics & Child Care department treats newborn jaundice, feeding concerns, childhood fevers, respiratory infections, stomach upsets, and provides complete immunization and growth-monitoring guidance.',
    careProcessHi: [
      'बच्चे का वजन, तापमान और सांस की ध्यानपूर्वक जाँच',
      'माता-पिता से लक्षणों की पूरी जानकारी लेना',
      'बच्चों के अनुकूल सुरक्षित सिरप और दवाएं',
      'टीकाकरण (वैक्सीन) और पोषण चार्ट की सलाह',
    ],
    careProcessEn: [
      'Gentle check of child’s weight, fever & breathing',
      'Detailed discussion with parents on symptoms',
      'Age-appropriate, safe paediatric medicines',
      'Vaccination schedule and nutrition guidance',
    ],
    itemsHi: [
      'नवजात शिशु (नए जन्मे बच्चे) की देखभाल',
      'बच्चों का बुखार, निमोनिया, उल्टी-दस्त इलाज',
      'बच्चों का संपूर्ण टीकाकरण (वैक्सीन)',
      'बच्चों के सही विकास व वजन की सलाह',
    ],
    itemsEn: [
      'Newborn & infant medical care',
      'Child fever, cough & infection treatment',
      'Complete childhood vaccination guidance',
      'Child growth & nutrition consultation',
    ],
    symptomsHi: [
      'नवजात बच्चे को पीलिया, दूध न पीना या सांस तेज चलना',
      'बच्चों में तेज बुखार, खांसी, निमोनिया या उल्टी-दस्त',
      'बच्चे का वजन न बढ़ना या कमजोरी रहना',
      'उम्र के अनुसार नियमित टीकाकरण (वैक्सीन) लगवाना',
    ],
    symptomsEn: [
      'Newborn jaundice, poor feeding, or fast breathing',
      'Childhood fever, cough, pneumonia, or stomach infection',
      'Slow weight gain or nutritional concerns',
      'Scheduled childhood vaccinations and growth checkups',
    ],
    treatments: [
      {
        titleHi: 'नवजात शिशु देखभाल (Newborn Care)',
        titleEn: 'Newborn & Infant Clinic',
        descHi: 'जन्म के बाद बच्चे की सेहत, दूध पिलाने की सही जानकारी और शुरुआती समस्याओं का इलाज।',
        descEn: 'Complete checkups, feeding guidance, and early care for newborn babies.',
      },
      {
        titleHi: 'बच्चों का बुखार, खांसी व दस्त इलाज',
        titleEn: 'Paediatric Illness Treatment',
        descHi: 'बच्चों के मौसमी बुखार, सीने में जकड़न, उल्टी-दस्त और पानी की कमी का तुरंत उपचार।',
        descEn: 'Prompt treatment for childhood infections, dehydration, cough, and seasonal fever.',
      },
      {
        titleHi: 'टीकाकरण एवं पोषण परामर्श',
        titleEn: 'Vaccination & Growth Monitoring',
        descHi: 'बच्चों को बीमारियों से बचाने वाले सभी टीके और सही खान-पान की सलाह।',
        descEn: 'Immunization schedule support and height/weight growth tracking for healthy children.',
      },
    ],
  },
  {
    id: 'urology',
    icon: 'Droplets',
    image: '/images/dept-urology.jpg',
    titleHi: 'मूत्र रोग (यूरोलॉजी)',
    titleEn: 'Urology & Urinary Care',
    overviewHi:
      'पेशाब में जलन, गुर्दे की पथरी (किडनी स्टोन), पेशाब रुकने और प्रोस्टेट से जुड़ी समस्याओं का सही जाँच व इलाज।',
    overviewEn:
      'Diagnosis and management for urinary infections, kidney stones, prostate issues, and bladder health.',
    detailedDescHi:
      'पेशाब में जलन, बार-बार पेशाब लगना या कमर के पास तेज दर्द (किडनी स्टोन) को अनदेखा करने से किडनी को नुकसान हो सकता है। हिल्टन हॉस्पिटल में पेशाब की जाँच (Urine Routine & Culture), अल्ट्रासाउंड और एक्स-रे द्वारा सही कारण पता लगाकर समय पर इलाज किया जाता है।',
    detailedDescEn:
      'Ignoring urinary burning, recurrent infections, or flank pain from kidney stones can lead to complications. At Healton Hospital, we combine urine testing, ultrasound, and imaging to accurately diagnose urinary tract infections (UTI), kidney/bladder stones, and prostate concerns.',
    careProcessHi: [
      'लक्षणों की जाँच और पेशाब (Urine) टेस्ट',
      'पथरी या प्रोस्टेट देखने के लिए अल्ट्रासाउंड (USG)',
      'दवा और पानी-खानपान द्वारा पथरी व संक्रमण का इलाज',
      'दोबारा पथरी न बने इसके लिए बचाव के उपाय',
    ],
    careProcessEn: [
      'Clinical evaluation and urine pathology testing',
      'Ultrasound (USG) for kidney stones or prostate size',
      'Targeted medication and hydration management',
      'Preventive guidance to avoid stone recurrence',
    ],
    itemsHi: [
      'पेशाब में जलन, दर्द या बार-बार पेशाब आना',
      'गुर्दे (किडनी) और पेशाब की थैली की पथरी',
      'प्रोस्टेट व मूत्र मार्ग संक्रमण का इलाज',
    ],
    itemsEn: [
      'Urinary tract infection & burning sensation',
      'Kidney & urinary bladder stone management',
      'Prostate & urological consultations',
    ],
    symptomsHi: [
      'पेशाब करते समय तेज जलन, दर्द या खून आना',
      'पेट या कमर के एक तरफ तेज दर्द उठना (पथरी के लक्षण)',
      'रात में बार-बार पेशाब आना या पेशाब खुलकर न होना',
    ],
    symptomsEn: [
      'Burning sensation, pain, or blood during urination',
      'Sharp flank or lower abdominal pain (possible kidney stone)',
      'Frequent nighttime urination or weak urine flow',
    ],
    treatments: [
      {
        titleHi: 'गुर्दे व मूत्राशय की पथरी (Kidney Stone)',
        titleEn: 'Kidney & Bladder Stone Care',
        descHi: 'अल्ट्रासाउंड और एक्स-रे द्वारा पथरी की जाँच करके दवा व उचित उपचार द्वारा समाधान।',
        descEn: 'Ultrasound-guided stone evaluation and medical or procedural management.',
      },
      {
        titleHi: 'मूत्र संक्रमण (UTI) व जलन का इलाज',
        titleEn: 'Urinary Tract Infection (UTI) Clinic',
        descHi: 'पेशाब की जाँच (Urine Test) के बाद संक्रमण और जलन का सटीक उपचार।',
        descEn: 'Urine culture-guided treatment for recurrent urinary infections and discomfort.',
      },
      {
        titleHi: 'प्रोस्टेट एवं पुरुष मूत्र रोग परामर्श',
        titleEn: 'Prostate & Bladder Health',
        descHi: 'बुजुर्गों में पेशाब रुकने या बार-बार आने की समस्या का जांच एवं इलाज।',
        descEn: 'Evaluation and medical care for enlarged prostate and bladder control concerns.',
      },
    ],
  },
];
