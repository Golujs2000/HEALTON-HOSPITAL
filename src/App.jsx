import { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OrthoSpineSpotlight from './components/OrthoSpineSpotlight';
import SpecialtiesGrid from './components/SpecialtiesGrid';
import DoctorsSection from './components/DoctorsSection';
import InteriorSection from './components/InteriorSection';
import FaqSection from './components/FaqSection';
import MapSection from './components/MapSection';
import BookingSection from './components/BookingSection';
import LocationFooter from './components/LocationFooter';
import MobileStickyBar from './components/MobileStickyBar';
import {
  generateTokenNumber,
  loadHospitalDataSync,
  saveHospitalData,
  trySyncFromLocalDevFile,
} from './utils/localFileStore';
import { applyRouteSeo, getPathForPage } from './utils/seo';

const DepartmentsPage = lazy(() => import('./components/DepartmentsPage'));
const DepartmentPage = lazy(() => import('./components/DepartmentPage'));
const AboutPage = lazy(() => import('./components/AboutPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));
const AppointmentPage = lazy(() => import('./components/AppointmentPage'));
const FacilitiesPage = lazy(() => import('./components/FacilitiesPage'));
const DoctorsPage = lazy(() => import('./components/DoctorsPage'));
const AdminLogin = lazy(() => import('./components/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));

function parsePathRoute() {
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const isHi = rawPath === '/hi' || rawPath.startsWith('/hi/');
  const isEn = rawPath === '/en' || rawPath.startsWith('/en/');
  let path = rawPath;
  if (isHi) path = rawPath.replace(/^\/hi/, '') || '/';
  else if (isEn) path = rawPath.replace(/^\/en/, '') || '/';
  const urlLang = isHi ? 'hi' : 'en';

  if (path === '/admin') return { page: 'login', deptId: null, lang: urlLang };
  if (path === '/about') return { page: 'about', deptId: null, lang: urlLang };
  if (path === '/department-treatment' || path === '/departments') {
    return { page: 'departments', deptId: null, lang: urlLang };
  }
  if (path === '/facilities') return { page: 'facilities', deptId: null, lang: urlLang };
  if (path === '/doctors') return { page: 'doctors', deptId: null, lang: urlLang };
  if (path === '/contact') return { page: 'contact', deptId: null, lang: urlLang };
  if (path === '/appointment') return { page: 'appointment', deptId: null, lang: urlLang };
  if (path.startsWith('/department/')) {
    return { page: 'dept', deptId: path.replace('/department/', ''), lang: urlLang };
  }
  return { page: 'home', deptId: null, lang: urlLang };
}

export default function App() {
  const initialRoute = parsePathRoute();
  const [lang, setLang] = useState(initialRoute.lang);
  const [data, setData] = useState(() => loadHospitalDataSync());
  const [selectedDept, setSelectedDept] = useState('');
  const [route, setRoute] = useState({ page: initialRoute.page, deptId: initialRoute.deptId });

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
    applyRouteSeo(route, lang);
  }, [route, lang]);

  useEffect(() => {
    function onPopState() {
      const next = parsePathRoute();
      setLang(next.lang);
      setRoute((prev) => {
        if (prev.page === 'admin' && next.page === 'login') return prev;
        return { page: next.page, deptId: next.deptId };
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

  function navigateTo(page, deptId = null, targetLang = lang) {
    setRoute({ page, deptId });
    const targetPath = getPathForPage(page, deptId, targetLang);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleToggleLang() {
    const nextLang = lang === 'en' ? 'hi' : 'en';
    setLang(nextLang);
    const targetPath = getPathForPage(route.page, route.deptId, nextLang);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  }

  function handleBookClick() {
    navigateTo('appointment');
  }

  if (route.page === 'login') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#f4f6f9]" />}>
        <AdminLogin
          expectedPin={data.settings.adminPin}
          onSuccess={() => setRoute({ page: 'admin', deptId: null })}
          onCancel={() => navigateTo('home')}
        />
      </Suspense>
    );
  }

  if (route.page === 'admin') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#f4f6f9]" />}>
        <AdminDashboard
          data={data}
          onUpdateData={handleUpdateData}
          onCreateAppointment={handleCreateAppointment}
          onBackToSite={() => navigateTo('home')}
          onLogout={() => setRoute({ page: 'login', deptId: null })}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        settings={data.settings}
        currentPage={route.page}
        currentDeptId={route.deptId}
        onNavigate={(p, deptId) => navigateTo(p, deptId)}
        onBookClick={handleBookClick}
      />

      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[50vh] bg-white" />}>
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
            <MapSection lang={lang} settings={data.settings} />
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
              onNavigate={(p, deptId) => navigateTo(p, deptId)}
              onBookClick={handleBookClick}
            />
            <OrthoSpineSpotlight
              lang={lang}
              onOpenDeptPage={(id) => navigateTo('dept', id)}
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
              onBookClick={handleBookClick}
            />
            <InteriorSection lang={lang} />
            <FaqSection lang={lang} />
            <BookingSection
              lang={lang}
              settings={data.settings}
              preselectedDept={selectedDept}
              onCreateAppointment={handleCreateAppointment}
            />
            <MapSection lang={lang} settings={data.settings} />
          </>
        )}
        </Suspense>
      </main>

      <LocationFooter
        lang={lang}
        settings={data.settings}
        onOpenAdmin={() => navigateTo('login')}
        onNavigate={(p, deptId) => navigateTo(p, deptId)}
      />
      <MobileStickyBar lang={lang} settings={data.settings} onBookClick={handleBookClick} />
    </div>
  );
}
