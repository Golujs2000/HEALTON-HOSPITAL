import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SpecialtiesSection from './components/SpecialtiesSection';
import DoctorSection from './components/DoctorSection';
import AppointmentSection from './components/AppointmentSection';
import ReceptionDrawer from './components/ReceptionDrawer';
import Footer from './components/Footer';
import { listAppointments } from './firebase/appointmentService';

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [receptionOpen, setReceptionOpen] = useState(false);
  const [appointments, setAppointments] = useState([]);

  const refreshAppointments = useCallback(async () => {
    try {
      const items = await listAppointments();
      setAppointments(items);
    } catch {
      // Gracefully keep UI responsive if Firestore read rules require auth
    }
  }, []);

  useEffect(() => {
    refreshAppointments();
  }, [refreshAppointments]);

  const pendingCount = appointments.filter((a) => a.status === 'pending').length;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Header
        onOpenReception={() => {
          refreshAppointments();
          setReceptionOpen(true);
        }}
        pendingCount={pendingCount}
      />

      <main className="flex-1">
        <HeroSection />
        <SpecialtiesSection
          onSelectDepartmentForBooking={(deptName) => setSelectedDepartment(deptName)}
        />
        <DoctorSection />
        <AppointmentSection
          preselectedDepartment={selectedDepartment}
          onBooked={refreshAppointments}
        />
      </main>

      <Footer />

      <ReceptionDrawer
        open={receptionOpen}
        onClose={() => setReceptionOpen(false)}
        appointments={appointments}
        onRefresh={refreshAppointments}
      />
    </div>
  );
}
