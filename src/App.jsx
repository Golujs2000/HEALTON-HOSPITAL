import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OrthoSpineSpotlight from './components/OrthoSpineSpotlight';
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
import FaqSection from './components/FaqSection';
import MapSection from './components/MapSection';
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

function getPathForPage(page, deptId = null, lang = 'en') {
  let basePath = '/';
  if (page === 'about') basePath = '/about';
  else if (page === 'departments') basePath = '/department-treatment';
  else if (page === 'facilities') basePath = '/facilities';
  else if (page === 'doctors') basePath = '/doctors';
  else if (page === 'contact') basePath = '/contact';
  else if (page === 'appointment') basePath = '/appointment';
  else if (page === 'dept' && deptId) basePath = `/department/${deptId}`;
  else if (page === 'login' || page === 'admin') return '/admin';

  if (lang === 'hi') {
    return basePath === '/' ? '/hi' : `/hi${basePath}`;
  }
  return basePath;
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
        onToggleLang={handleToggleLang}
        settings={data.settings}
        currentPage={route.page}
        currentDeptId={route.deptId}
        onNavigate={(p, deptId) => navigateTo(p, deptId)}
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
