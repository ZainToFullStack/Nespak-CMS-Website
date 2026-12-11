import React, { useState, useEffect } from 'react';
import { BrowserRouter, useLocation, useNavigate, Routes, Route } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { NespakHero } from './components/NespakHero';
import { ProjectStatsSlider } from './components/ProjectStatsSlider';
import { NespakSectors } from './components/NespakSectors';
import { SectorDetailPage } from './components/SectorDetailPage';
import { AdvancedNespakServices } from './components/AdvancedNespakServices';
// import { PerformanceMetricsSection } from './components/PerformanceMetricsSection';
import { ClientLogosSlider } from './components/ClientLogosSlider';
import { NespakSection } from './components/NespakSection';
import { OurServices } from './components/OurServices';
import { OurProjects } from './components/OurProjects';
import { Careers } from './components/Careers';
import { ClientEndorsements } from './components/ClientEndorsements';
import { ContactUs } from './components/ContactUs';
import { Footer } from './components/Footer';
import { DraggableSectionIndicator } from './components/DraggableSectionIndicator';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { SubPage } from './components/SubPage';
import { AdminApp } from './admin/AdminApp';
import { AdminAuthProvider } from './admin/contextt/AdminAuthContext';

const sections = [
  { id: 'hero', path: '/', number: '01', title: 'National Gateway', labelKey: 'engineeringConsultancy' },
  { id: 'about', path: '/about', number: '02', title: 'About NESPAK', labelKey: 'aboutUs' },
  { id: 'services', path: '/services', number: '03', title: 'Multidisciplinary Services', labelKey: 'services' },
  { id: 'projects', path: '/projects', number: '04', title: 'Landmark Projects', labelKey: 'projects' },
  { id: 'careers', path: '/careers', number: '05', title: 'Careers & GET 2026', labelKey: 'careers' },
  { id: 'endorsements', path: '/endorsements', number: '06', title: 'Institutional Trust', labelKey: 'endorsements' },
  { id: 'contact', path: '/contact', number: '07', title: 'Consultation & Inquiries', labelKey: 'contact' },
];

const AppContent: React.FC = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState<string>('hero');
  const hidePublicChrome = location.pathname.startsWith('/admin');

  // Sync route path changes with current section.
  // Handles nested sub-pages too: /about/who-we-are → activeSection='about'
  useEffect(() => {
    const currentPath = location.pathname;
    const exactMatch = sections.find((s) => s.path === currentPath);
    if (exactMatch) {
      setActiveSection(exactMatch.id);
    } else {
      const parent = currentPath.split('/').filter(Boolean)[0];
      const parentMatch = sections.find((s) => s.id === parent);
      if (parentMatch) {
        setActiveSection(parentMatch.id);
      } else {
        setActiveSection('hero');
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const handleNavigate = (id: string) => {
    const targetId = id === 'main-navbar' ? 'hero' : id;
    const sec = sections.find((s) => s.id === targetId);
    const path = sec ? sec.path : `/${targetId}`;
    navigate(path);
  };

  const currentIndex = sections.findIndex((s) => s.id === activeSection);
  const currentSectionData = sections[currentIndex >= 0 ? currentIndex : 0];

  const handleNextSection = () => {
    const nextIdx = (currentIndex + 1) % sections.length;
    handleNavigate(sections[nextIdx].id);
  };

  const handlePrevSection = () => {
    const prevIdx = (currentIndex - 1 + sections.length) % sections.length;
    handleNavigate(sections[prevIdx].id);
  };

  const renderLandingPage = () => (
    <>
      <div id="hero">
        <NespakHero onNavigate={handleNavigate} activeSection={activeSection} />
      </div>
      {/* <PerformanceMetricsSection /> */}
      <div id="about"><NespakSection isActive={true} /></div>
      <NespakSectors />
      {/* <ProjectStatsSlider /> */}
      <div id="services"><OurServices isActive={true} /></div>
      <ClientLogosSlider />
      <div id="projects"><OurProjects isActive={true} /></div>
      <AdvancedNespakServices />
      <ProjectStatsSlider />
      {/* <div id="careers"><Careers isActive={true} /></div> */}
      {/* <div id="endorsements"><ClientEndorsements isActive={true} /></div> */}
      <div id="contact"><ContactUs isActive={true} /></div>
    </>
  );

  const renderFocusedSection = () => {
    switch (activeSection) {
      case 'about': return <NespakSection isActive={true} />;
      case 'services': return <OurServices isActive={true} />;
      case 'projects': return <OurProjects isActive={true} />;
      case 'careers': return <Careers isActive={true} />;
      case 'endorsements': return <ClientEndorsements isActive={true} />;
      case 'contact': return <ContactUs isActive={true} />;
      default: return null;
    }
  };

  const isLandingPage = activeSection === 'hero' && location.pathname === '/';

  return (
    <div
      id="app-root-container"
      className="relative min-h-screen w-full bg-slate-950 dark:bg-slate-950 text-slate-100 font-sans selection:bg-red-700 selection:text-white antialiased transition-colors duration-300"
    >
      {!hidePublicChrome && <Navbar onNavigate={handleNavigate} activeSection={activeSection} />}

      <Routes>
        {/* Admin panel routes must be matched before the generic public sub-page route. */}
        <Route path="/admin/*" element={<AdminApp />} />

        {/* Landing */}
        <Route path="/" element={renderLandingPage()} />

        {/* Parent section pages */}
        <Route path="/about" element={<NespakSection isActive={true} />} />
        <Route path="/services" element={<OurServices isActive={true} />} />
        <Route path="/projects" element={<OurProjects isActive={true} />} />
        <Route path="/careers" element={<Careers isActive={true} />} />
        <Route path="/endorsements" element={<ClientEndorsements isActive={true} />} />
        <Route path="/contact" element={<ContactUs isActive={true} />} />

        {/* ✅ Sector detail pages — /sectors/<slug> (must be BEFORE the generic :parent/:child) */}
        <Route path="/sectors" element={<NespakSectors />} />
        <Route path="/sectors/:slug" element={<SectorDetailPage />} />

        {/* Nested sub-pages — includes /careers/open-positions, /about/who-we-are, etc. */}
        <Route path="/:parent/:child" element={<SubPage />} />

        {/* Fallback */}
        <Route path="*" element={renderLandingPage()} />
      </Routes>

      {!hidePublicChrome && <Footer onNavigate={handleNavigate} />}
      {!hidePublicChrome && <ScrollToTopButton />}
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <AdminAuthProvider>
            <AppContent />
          </AdminAuthProvider>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
