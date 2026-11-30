import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ReactiveMedicalCanvas } from './components/ReactiveMedicalCanvas';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { HubsPage } from './pages/HubsPage';
import { ServicesPage } from './pages/ServicesPage';
import { SpecialtiesPage } from './pages/SpecialtiesPage';
import { AppRoute, normalizeRoute, routeHref } from './utils/paths';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = window.localStorage.getItem('badri_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [preselectedSpecialty, setPreselectedSpecialty] = useState('');
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('badri_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (route: AppRoute) => {
    const targetUrl = routeHref(route);
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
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
      <ReactiveMedicalCanvas theme={theme} />
      <div className="ambient-cursor-aura" aria-hidden="true" />

      <Header
        currentRoute={currentRoute}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      />

      <main className="main-content">{renderPage()}</main>

      <Footer theme={theme} onNavigate={navigate} />
    </div>
  );
}

export default App;
