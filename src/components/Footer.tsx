import React from 'react';
import { CITY_HUBS, CONTACT_INFO } from '../data/medicalData';
import { AppRoute, routeHref } from '../utils/paths';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  theme?: 'light' | 'dark';
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ theme = 'light', onNavigate }) => {
  const go = (e: React.MouseEvent, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Organization & Registered Office */}
          <div className="footer-col-brand">
            <div className="footer-brand-lockup">
              <BrandLogo size={150} theme={theme} className="brand-logo-footer" />
            </div>
            <p className="footer-sub">{CONTACT_INFO.enterprise}</p>
            <p className="footer-summary">
              Free patient guidance and senior specialist access across private, charitable trust,
              and government hospitals in India.
            </p>
            <p className="footer-address">{CONTACT_INFO.address}</p>
          </div>

          {/* Column 2: Pages */}
          <div className="footer-col-links">
            <h4>Pages</h4>
            <a href={routeHref('/')} onClick={(e) => go(e, '/')}>
              Home Overview
            </a>
            <a href={routeHref('/services')} onClick={(e) => go(e, '/services')}>
              Facilitation Services
            </a>
            <a href={routeHref('/specialties')} onClick={(e) => go(e, '/specialties')}>
              Medical Specialties
            </a>
            <a href={routeHref('/how-it-works')} onClick={(e) => go(e, '/how-it-works')}>
              How Coordination Works
            </a>
            <a href={routeHref('/hubs')} onClick={(e) => go(e, '/hubs')}>
              India Hubs &amp; Global Care
            </a>
            <a href={routeHref('/about')} onClick={(e) => go(e, '/about')}>
              Heritage &amp; Ethics
            </a>
            <a href={routeHref('/contact')} onClick={(e) => go(e, '/contact')}>
              Request Guidance
            </a>
          </div>

          {/* Column 3: Active Metro Hubs */}
          <div className="footer-col-hubs">
            <h4>Care Network Hubs</h4>
            <ul className="footer-hub-list">
              {CITY_HUBS.map((hub) => (
                <li key={hub.city}>
                  <strong>{hub.city}</strong>
                  <span>{hub.specialists}</span>
                </li>
              ))}
            </ul>
            <p className="footer-hours">Urgent Triage &amp; WhatsApp Desk · Daily Coordination</p>
          </div>

          {/* Column 4: Direct Contact & Legal Disclaimer */}
          <div className="footer-col-contact">
            <h4>Direct Contact</h4>
            <a href={`tel:+${CONTACT_INFO.phoneRaw}`} className="footer-contact-row">
              {CONTACT_INFO.phoneDisplay} (Call)
            </a>
            <a
              href={`https://wa.me/${CONTACT_INFO.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-row"
            >
              WhatsApp Care Desk
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className="footer-contact-row">
              {CONTACT_INFO.email}
            </a>
            <p className="footer-disclaimer">
              Medical facilitation and patient navigation service. Not an emergency ambulance or
              clinical diagnostic facility—for immediate life-threatening crises, contact local
              emergency services alongside our coordination desk.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {CONTACT_INFO.brand} · {CONTACT_INFO.enterprise}.
          </span>
          <span>{CONTACT_INFO.domain}</span>
        </div>
      </div>
    </footer>
  );
};
