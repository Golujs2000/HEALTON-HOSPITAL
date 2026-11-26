# HEALTON-HOSPITAL

Official React + Vite + Firebase web application for **Healton Hospital**, Jhanjharpur, Madhubani, Bihar.

## Features
- **Light Clinical Theme**: Clean white & slate UI using Healton Hospital's navy (`#0e1d5b`) and emerald green (`#0f7b43`) brand palette.
- **Specialties & Services**:
  - Orthopaedic & Trauma Care (Fracture treatment, Bone & Joint care, Ligament injuries, Joint replacement, Spine disorders, Sports injury, Orthopaedic surgery)
  - General Medicine OPD
  - Women's & Maternity Care
  - Child Healthcare (Paediatrics)
  - Diagnostic Facilities & Dr Lal PathLabs Authorised Collection Centre (X-Ray, ECG, Pathology, Urine Tests, Radiology, Home Sample Collection)
- **Lead Specialist**: Dr. Pawan Kumar (M.B.B.S., M.S. Orthopaedics)
- **Firebase Integration**: Cloud Firestore appointment & home lab collection booking (`src/firebase/appointmentService.js`) with Reception Desk management drawer and automatic local demo fallback when `.env` is not yet configured.

## Setup
```bash
npm install
cp .env.example .env
# Fill in your Firebase project credentials in .env
npm run dev
```

## Build & Deploy
```bash
npm run build
firebase deploy
```
