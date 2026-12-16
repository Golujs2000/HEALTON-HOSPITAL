import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SpecialtiesGrid from './components/SpecialtiesGrid';
import DepartmentsPage from './components/DepartmentsPage';
import DepartmentPage from './components/DepartmentPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import AppointmentPage from './components/AppointmentPage';
import FacilitiesPage from './components/FacilitiesPage';
import DoctorsPage from './components/DoctorsPage';
import DoctorsSection from './components/DoctorsSection';
import InteriorSection from './components/InteriorSection';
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
import { applyRouteSeo } from './utils/seo';

function parsePathRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/admin') return { page: 'login', deptId: null };
  if (path === '/about') return { page: 'about', deptId: null };
  if (path === '/department-treatment' || path === '/departments') {
    return { page: 'departments', deptId: null };
  }
  if (path === '/facilities') return { page: 'facilities', deptId: null };
  if (path === '/doctors') return { page: 'doctors', deptId: null };
  if (path === '/contact') return { page: 'contact', deptId: null };
  if (path === '/appointment') return { page: 'appointment', deptId: null };
  if (path.startsWith('/department/')) {
    return { page: 'dept', deptId: path.replace('/department/', '') };
  }
  return { page: 'home', deptId: null };
}

function getPathForPage(page, deptId = null) {
  if (page === 'about') return '/about';
  if (page === 'departments') return '/department-treatment';
  if (page === 'facilities') return '/facilities';
  if (page === 'doctors') return '/doctors';
  if (page === 'contact') return '/contact';
  if (page === 'appointment') return '/appointment';
  if (page === 'dept' && deptId) return `/department/${deptId}`;
  if (page === 'login' || page === 'admin') return '/admin';
  return '/';
}

export default function App() {
  const [lang, setLang] = useState('hi');
  const [data, setData] = useState(() => loadHospitalDataSync());
  const [selectedDept, setSelectedDept] = useState('');
  const [route, setRoute] = useState(() => parsePathRoute());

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

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  useEffect(() => {
    function onPopState() {
      const next = parsePathRoute();
      setRoute((prev) => {
        if (prev.page === 'admin' && next.page === 'login') return prev;
        return next;
      });
    }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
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

  function navigateTo(page, deptId = null) {
    setRoute({ page, deptId });
    const targetPath = getPathForPage(page, deptId);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBookClick() {
    navigateTo('appointment');
  }

  if (route.page === 'login') {
    return (
      <AdminLogin
        expectedPin={data.settings.adminPin}
        onSuccess={() => setRoute({ page: 'admin', deptId: null })}
        onCancel={() => navigateTo('home')}
      />
    );
  }

  if (route.page === 'admin') {
    return (
      <AdminDashboard
        data={data}
        onUpdateData={handleUpdateData}
        onCreateAppointment={handleCreateAppointment}
        onBackToSite={() => navigateTo('home')}
        onLogout={() => setRoute({ page: 'login', deptId: null })}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
        settings={data.settings}
        currentPage={route.page}
        onNavigate={(p) => navigateTo(p)}
        onBookClick={handleBookClick}
      />

      <main className="flex-1">
        {route.page === 'departments' && (
          <DepartmentsPage
            lang={lang}
            onOpenDeptPage={(id) => navigateTo('dept', id)}
            onBookDept={(deptTitle) => {
              setSelectedDept(deptTitle);
              navigateTo('appointment');
            }}
            onBackHome={() => navigateTo('home')}
          />
        )}

        {route.page === 'dept' && (
          <>
            <DepartmentPage
              deptId={route.deptId}
              lang={lang}
              settings={data.settings}
              onBackHome={() => navigateTo('departments')}
              onSwitchDept={(id) => navigateTo('dept', id)}
              onBookDept={(deptTitle) => {
                setSelectedDept(deptTitle);
                document.getElementById('book-opd')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <BookingSection
              lang={lang}
              settings={data.settings}
              preselectedDept={selectedDept}
              onCreateAppointment={handleCreateAppointment}
            />
          </>
        )}

        {route.page === 'about' && (
          <AboutPage
            lang={lang}
            settings={data.settings}
            doctors={data.doctors}
            onBackHome={() => navigateTo('home')}
            onBook={() => navigateTo('appointment')}
          />
        )}

        {route.page === 'facilities' && (
          <FacilitiesPage
            lang={lang}
            settings={data.settings}
            onBackHome={() => navigateTo('home')}
            onBook={() => navigateTo('appointment')}
          />
        )}

        {route.page === 'doctors' && (
          <DoctorsPage
            lang={lang}
            doctors={data.doctors}
            settings={data.settings}
            onBackHome={() => navigateTo('home')}
            onBook={() => navigateTo('appointment')}
          />
        )}

        {route.page === 'contact' && (
          <ContactPage
            lang={lang}
            settings={data.settings}
            preselectedDept={selectedDept}
            onCreateAppointment={handleCreateAppointment}
            onBackHome={() => navigateTo('home')}
          />
        )}

        {route.page === 'appointment' && (
          <AppointmentPage
            lang={lang}
            settings={data.settings}
            preselectedDept={selectedDept}
            onCreateAppointment={handleCreateAppointment}
            onBackHome={() => navigateTo('home')}
          />
        )}

        {route.page === 'home' && (
          <>
            <HeroSection
              lang={lang}
              settings={data.settings}
              onOpenFacilities={() => navigateTo('facilities')}
              onBookClick={handleBookClick}
            />
            <SpecialtiesGrid
              lang={lang}
              onSelectDept={(deptTitle) => {
                setSelectedDept(deptTitle);
                navigateTo('appointment');
              }}
              onOpenDeptPage={(id) => navigateTo('dept', id)}
            />
            <DoctorsSection
              lang={lang}
              doctors={data.doctors}
              settings={data.settings}
              onOpenDoctorsPage={() => navigateTo('doctors')}
            />
            <InteriorSection lang={lang} />
            <BookingSection
              lang={lang}
              settings={data.settings}
              preselectedDept={selectedDept}
              onCreateAppointment={handleCreateAppointment}
            />
          </>
        )}
      </main>

      <LocationFooter
        lang={lang}
        settings={data.settings}
        onOpenAdmin={() => navigateTo('login')}
      />
      <MobileStickyBar lang={lang} settings={data.settings} onBookClick={handleBookClick} />
    </div>
  );
}
