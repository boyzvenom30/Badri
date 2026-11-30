import React, { useState } from 'react';
import { Menu, Moon, PhoneCall, Sun, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/medicalData';
import { AppRoute, routeHref } from '../utils/paths';
import { BrandLogo } from './BrandLogo';

export type { AppRoute };

interface HeaderProps {
  currentRoute: AppRoute;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (route: AppRoute) => void;
}

const NAV_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'Services', route: '/services' },
  { label: 'Specialties', route: '/specialties' },
  { label: 'How It Works', route: '/how-it-works' },
  { label: 'India Hubs', route: '/hubs' },
  { label: 'Heritage', route: '/about' },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  theme,
  onToggleTheme,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="site-header">
      <div className="container header-grid-bar">
        {/* Left: Brand Logo */}
        <a
          href={routeHref('/')}
          className="brand-lockup"
          aria-label="The S Badri Medical Assist — Home"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
        >
          <BrandLogo size={104} theme={theme} className="brand-logo-header" />
        </a>

        {/* Middle: Centered Navigation Links */}
        <nav className="desktop-nav-center" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.route}
              href={routeHref(item.route)}
              className={`nav-link ${currentRoute === item.route ? 'is-active' : ''}`}
              aria-current={currentRoute === item.route ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLink(item.route);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle, Phone & Contact Page CTA */}
        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <a href={`tel:+${CONTACT_INFO.phoneRaw}`} className="header-phone-link">
            <PhoneCall size={14} />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>

          <a
            href={routeHref('/contact')}
            className={`btn-olive-sm ${currentRoute === '/contact' ? 'is-active-cta' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/contact');
            }}
          >
            Request Guidance
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {NAV_LINKS.map((item) => (
              <a
                key={item.route}
                href={routeHref(item.route)}
                className={`mobile-nav-link ${currentRoute === item.route ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.route);
                }}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn-outline-full"
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
            </button>
            <button
              type="button"
              className="btn-olive-full"
              onClick={() => handleLink('/contact')}
            >
              Request Care Guidance
            </button>
            <a href={`tel:+${CONTACT_INFO.phoneRaw}`} className="btn-outline-full">
              <PhoneCall size={16} />
              Call {CONTACT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
