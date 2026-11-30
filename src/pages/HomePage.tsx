import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppRoute } from '../components/Header';
import { SpotlightCard } from '../components/SpotlightCard';
import { CONTACT_INFO, HERO_METRICS } from '../data/medicalData';
import { assetUrl } from '../utils/paths';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 className="hero-title">
                Timely access to India&apos;s <em>senior medical specialists</em>, guided with quiet
                clarity.
              </h1>

              <p className="hero-description">
                During a serious diagnosis or urgent surgical decision, families should not have to
                navigate hospital queues alone. <strong>S. Badri&apos;s Medical Assist</strong>{' '}
                connects patients directly with over <strong>500 experienced doctors</strong> across
                private, charitable trust, and government hospitals—with{' '}
                <strong>no facilitation fee</strong>.
              </p>

              <div className="hero-cta-group">
                <button
                  type="button"
                  className="btn-olive-lg"
                  onClick={() => onNavigate('/contact')}
                >
                  <span>Arrange a Specialist Consult</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  className="btn-paper-lg"
                  onClick={() => onNavigate('/services')}
                >
                  <span>Explore Our Services</span>
                </button>

                <a href={`tel:+${CONTACT_INFO.phoneRaw}`} className="hero-phone-pill">
                  <span>Urgent Desk: {CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="hero-visual-stack">
              <figure className="editorial-photo-frame hero-photo-frame">
                <img
                  src={assetUrl('images/hero-consultation.jpg')}
                  alt="Senior Indian physician calmly consulting with a patient and family member"
                />
              </figure>

              <SpotlightCard className="hero-dossier-card" accent="sage">
                <div className="dossier-top">
                  <span className="dossier-label">Direct Care Coordination</span>
                  <span className="dossier-city">24–48 hr Typical Turnaround</span>
                </div>

                <ul className="clean-bullet-list">
                  <li>Senior consultants with 25+ years of clinical experience</li>
                  <li>Dedicated coordinators &amp; hospital PROs on campus</li>
                  <li>Standard fees paid directly to the doctor or hospital</li>
                  <li>e-Medical Visa &amp; arrival assistance for international patients</li>
                </ul>

                <div className="dossier-hubs">
                  <span>Active Hubs:</span>
                  <div>
                    {['Chennai', 'Hyderabad', 'Bengaluru', 'Mumbai', 'Delhi'].map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>

          <div className="metrics-row">
            {HERO_METRICS.map((item) => (
              <div key={item.label} className="metric-cell">
                <div className="metric-value">{item.value}</div>
                <div className="metric-label">{item.label}</div>
                <div className="metric-sub">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-sage-band">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="section-kicker">Where Would You Like To Begin?</span>
              <h2 className="section-title">
                Dedicated pathways for <em>every stage</em> of care
              </h2>
            </div>
            <p className="section-lead">
              Select a section below to open its dedicated page—from our six care services to our
              12+ medical specialties and ethical charter.
            </p>
          </div>

          <div className="home-routes-grid">
            <SpotlightCard
              className="route-gateway-card"
              accent="slate"
              onClick={() => onNavigate('/services')}
            >
              <span className="route-kicker">Care Services</span>
              <h3>Facilitation Services</h3>
              <p>
                Priority specialist slots, emergency routing, second opinions, PRO escorts, and
                budget-matched hospital matching.
              </p>
              <span className="route-link-label">
                Open Services Page <ArrowRight size={14} />
              </span>
            </SpotlightCard>

            <SpotlightCard
              className="route-gateway-card"
              accent="oatmeal"
              onClick={() => onNavigate('/specialties')}
            >
              <span className="route-kicker">Disciplines</span>
              <h3>12+ Medical Specialties</h3>
              <p>
                Cardiology, Neurology, Sankara Nethralaya–inspired Ophthalmology, Oncology,
                Orthopaedics, Nephrology, Vascular &amp; more.
              </p>
              <span className="route-link-label">
                Browse Specialties <ArrowRight size={14} />
              </span>
            </SpotlightCard>

            <SpotlightCard
              className="route-gateway-card"
              accent="rose"
              onClick={() => onNavigate('/hubs')}
            >
              <span className="route-kicker">Locations</span>
              <h3>India Hubs &amp; Global Care</h3>
              <p>
                T. Nagar Chennai headquarters plus Hyderabad, Bengaluru, Mumbai, New Delhi, and
                e-Medical Visa concierge.
              </p>
              <span className="route-link-label">
                Explore Hubs <ArrowRight size={14} />
              </span>
            </SpotlightCard>

            <SpotlightCard
              className="route-gateway-card"
              accent="olive"
              onClick={() => onNavigate('/about')}
            >
              <span className="route-kicker">Legacy</span>
              <h3>Our Heritage &amp; Ethics</h3>
              <p>
                Led by Mr. S. Badri under The Joyful Enterprise—inspired by Dr. S.S. Badrinath
                and committed to zero patient fees.
              </p>
              <span className="route-link-label">
                Read Our Story <ArrowRight size={14} />
              </span>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </>
  );
};
