import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { AppRoute, Header } from './components/Header';
import { ReactiveMedicalCanvas } from './components/ReactiveMedicalCanvas';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { HubsPage } from './pages/HubsPage';
import { ServicesPage } from './pages/ServicesPage';
import { SpecialtiesPage } from './pages/SpecialtiesPage';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/services',
  '/specialties',
  '/how-it-works',
  '/hubs',
  '/about',
  '/contact',
];

function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES.includes(cleaned as AppRoute) ? cleaned : '/services') as AppRoute;
}

export function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [preselectedSpecialty, setPreselectedSpecialty] = useState('');
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (route: AppRoute) => {
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigate('/contact');
  };

  const handleSelectSpecialty = (specialtyName: string) => {
    setPreselectedSpecialty(specialtyName);
    navigate('/contact');
  };

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage onSelectService={handleSelectService} onNavigate={navigate} />;
      case '/specialties':
        return <SpecialtiesPage onSelectSpecialty={handleSelectSpecialty} />;
      case '/how-it-works':
        return <HowItWorksPage onNavigate={navigate} />;
      case '/hubs':
        return (
          <HubsPage
            onRequestInternational={() =>
              handleSelectService('International Patient & Visa Concierge')
            }
          />
        );
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return (
          <ContactPage
            preselectedSpecialty={preselectedSpecialty}
            preselectedService={preselectedService}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      <ReactiveMedicalCanvas />
      <div className="ambient-cursor-aura" aria-hidden="true" />

      {/* Separate Head Section */}
      <Header currentRoute={currentRoute} onNavigate={navigate} />

      {/* Routed Page Content */}
      <main className="main-content">{renderPage()}</main>

      {/* Separate Tail Section */}
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
