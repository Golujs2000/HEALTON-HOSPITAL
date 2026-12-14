import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SpecialtiesGrid from './components/SpecialtiesGrid';
import DoctorsSection from './components/DoctorsSection';
import BookingSection from './components/BookingSection';
import LocationFooter from './components/LocationFooter';
import MobileStickyBar from './components/MobileStickyBar';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import {
  generateTokenNumber,
  loadHospitalDataSync,
  saveHospitalData,
  trySyncFromLocalDevFile,
} from './utils/localFileStore';

export default function App() {
  const [lang, setLang] = useState('hi');
  const [data, setData] = useState(() => loadHospitalDataSync());
  const [selectedDept, setSelectedDept] = useState('');
  const [viewMode, setViewMode] = useState('public'); // 'public' | 'login' | 'admin'

  useEffect(() => {
    let active = true;
    trySyncFromLocalDevFile().then((diskData) => {
      if (active && diskData) {
        setData(diskData);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  function handleUpdateData(nextData) {
    setData(nextData);
    saveHospitalData(nextData);
  }

  function handleCreateAppointment(payload) {
    const newRecord = {
      id: `appt-${Date.now()}`,
      token: generateTokenNumber(data.appointments),
      ...payload,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    const nextData = {
      ...data,
      appointments: [newRecord, ...data.appointments],
    };
    handleUpdateData(nextData);
    return newRecord;
  }

  if (viewMode === 'login') {
    return (
      <AdminLogin
        expectedPin={data.settings.adminPin}
        onSuccess={() => setViewMode('admin')}
        onCancel={() => setViewMode('public')}
      />
    );
  }

  if (viewMode === 'admin') {
    return (
      <AdminDashboard
        data={data}
        onUpdateData={handleUpdateData}
        onCreateAppointment={handleCreateAppointment}
        onBackToSite={() => setViewMode('public')}
        onLogout={() => setViewMode('login')}
      />
    );
  }

  const pendingCount = data.appointments.filter((a) => a.status === 'pending').length;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
        settings={data.settings}
        onOpenAdmin={() => setViewMode('login')}
        pendingCount={pendingCount}
      />

      <main className="flex-1">
        <HeroSection lang={lang} settings={data.settings} />
        <SpecialtiesGrid
          lang={lang}
          onSelectDept={(deptTitle) => setSelectedDept(deptTitle)}
        />
        <DoctorsSection lang={lang} doctors={data.doctors} settings={data.settings} />
        <BookingSection
          lang={lang}
          settings={data.settings}
          preselectedDept={selectedDept}
          onCreateAppointment={handleCreateAppointment}
        />
      </main>

      <LocationFooter lang={lang} settings={data.settings} />
      <MobileStickyBar lang={lang} settings={data.settings} />
    </div>
  );
}
