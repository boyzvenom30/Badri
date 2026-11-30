import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppRoute } from '../components/Header';
import { SpotlightCard } from '../components/SpotlightCard';
import { CARE_JOURNEY } from '../data/medicalData';
import { assetUrl } from '../utils/paths';

interface HowItWorksPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="page-hero-band">
        <div className="container page-hero-split">
          <div>
            <span className="section-kicker">How Coordination Works</span>
            <h1 className="page-hero-title">
              Four calm steps from <em>uncertainty to care</em>
            </h1>
            <p className="page-hero-lead">
              A transparent, human-led pathway designed for patients and caregivers—eliminating long
              waitlists and hidden intermediary commissions.
            </p>
          </div>
          <figure className="editorial-photo-frame page-hero-photo">
            <img
              src={assetUrl('images/how-journey.jpg')}
              alt="Care coordinator reviewing a structured treatment schedule and folder with a family caregiver"
            />
          </figure>
        </div>
      </section>

      <section className="section-block section-warm-band">
        <div className="container">
          <div className="journey-grid">
            {CARE_JOURNEY.map((step) => (
              <SpotlightCard key={step.title} className="journey-card" accent="rose">
                <div className="journey-top">
                  <span className="journey-duration">{step.duration}</span>
                </div>
                <h2 className="journey-title">{step.title}</h2>
                <p className="journey-detail">{step.detail}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="how-checklist-grid">
            <SpotlightCard className="how-panel" accent="sage">
              <span className="dossier-label">What To Keep Ready</span>
              <h2 className="how-panel-title">Helpful clinical context for faster matching</h2>
              <ul className="clean-bullet-list">
                <li>Patient age, primary symptoms, and current city or travel readiness</li>
                <li>Recent lab reports, MRI/CT summaries, or discharge notes (if any)</li>
                <li>Budget preference (Charitable Trust, Standard Private, or Quaternary)</li>
              </ul>
            </SpotlightCard>

            <SpotlightCard className="how-panel" accent="oatmeal">
              <span className="dossier-label">Direct Provider Billing</span>
              <h2 className="how-panel-title">Why our guidance stays ₹0 for patients</h2>
              <p className="service-desc">
                Patients settle consultation charges, diagnostic bills, and surgical packages
                directly at the hospital or clinic billing counter. Our enterprise never marks up
                hospital invoices, and free coordination is extended unconditionally to
                underprivileged families.
              </p>
              <button
                type="button"
                className="btn-olive-lg"
                onClick={() => onNavigate('/contact')}
              >
                <span>Start Your Care Request</span>
                <ArrowRight size={16} />
              </button>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </>
  );
};
