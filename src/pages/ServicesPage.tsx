import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppRoute } from '../components/Header';
import { SpotlightCard } from '../components/SpotlightCard';
import { SERVICE_PILLARS } from '../data/medicalData';
import { assetUrl } from '../utils/paths';

interface ServicesPageProps {
  onSelectService: (serviceTitle: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onSelectService, onNavigate }) => {
  return (
    <>
      <section className="page-hero-band">
        <div className="container page-hero-split">
          <div>
            <span className="section-kicker">Core Facilitation Services</span>
            <h1 className="page-hero-title">
              Thoughtful, end-to-end <em>patient navigation</em> across India
            </h1>
            <p className="page-hero-lead">
              From bypassing multi-week outpatient waiting lists to coordinating emergency
              admissions, second surgical opinions, and international medical travel—every service
              carries zero facilitation charges for patients.
            </p>
          </div>
          <figure className="editorial-photo-frame page-hero-photo">
            <img
              src={assetUrl('images/services-navigation.jpg')}
              alt="Care coordinator welcoming and guiding a patient and family through a bright hospital atrium"
            />
          </figure>
        </div>
      </section>

      <section className="section-block section-sage-band">
        <div className="container">
          <div className="services-grid">
            {SERVICE_PILLARS.map((svc) => (
              <SpotlightCard key={svc.id} className="service-card" accent={svc.accent}>
                <div className="service-card-top">
                  <span className="service-category-pill">{svc.categoryLabel}</span>
                </div>

                <h2 className="service-title">{svc.title}</h2>
                <p className="service-tagline">{svc.tagline}</p>
                <p className="service-desc">{svc.description}</p>

                <div className="service-sla">
                  <span className="sla-label">Response &amp; Scope</span>
                  <span className="sla-val">{svc.sla}</span>
                </div>

                <ul className="clean-bullet-list service-deliverables-list">
                  {svc.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="service-action-btn"
                  onClick={() => onSelectService(svc.title)}
                >
                  <span>Request This Service</span>
                  <ArrowRight size={15} />
                </button>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <SpotlightCard className="page-cta-banner" accent="oatmeal">
            <div>
              <span className="section-kicker">Need Help Choosing?</span>
              <h2 className="section-title">
                Not sure which <em>specialist or hospital</em> fits your case?
              </h2>
              <p className="section-lead">
                Browse our 12+ medical disciplines or send a short summary directly to our T. Nagar
                coordination office.
              </p>
            </div>
            <div className="page-cta-actions">
              <button
                type="button"
                className="btn-olive-lg"
                onClick={() => onNavigate('/contact')}
              >
                <span>Open Intake Desk</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn-paper-lg"
                onClick={() => onNavigate('/specialties')}
              >
                <span>View Specialties</span>
              </button>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </>
  );
};
