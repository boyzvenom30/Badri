import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';
import { CITY_HUBS } from '../data/medicalData';
import { assetUrl } from '../utils/paths';

interface HubsPageProps {
  onRequestInternational: () => void;
}

export const HubsPage: React.FC<HubsPageProps> = ({ onRequestInternational }) => {
  return (
    <>
      <section className="page-hero-band">
        <div className="container page-hero-split">
          <div>
            <span className="section-kicker">India Network &amp; International Desk</span>
            <h1 className="page-hero-title">
              Rooted in Chennai, <em>connected across India</em>
            </h1>
            <p className="page-hero-lead">
              Active specialist coordination across five metropolitan medical capitals—serving
              domestic families as well as international patients traveling to India for treatment.
            </p>
          </div>
          <figure className="editorial-photo-frame page-hero-photo">
            <img
              src={assetUrl('images/hubs-architecture.jpg')}
              alt="Sunlit limestone courtyard and calm reflecting pool of a modern Indian medical institute"
            />
          </figure>
        </div>
      </section>

      <section className="section-block section-sage-band">
        <div className="container">
          <div className="hubs-layout">
            <div className="hubs-grid">
              {CITY_HUBS.map((hub) => (
                <SpotlightCard
                  key={hub.city}
                  className={`hub-card ${hub.isHQ ? 'is-hq' : ''}`}
                  accent={hub.isHQ ? 'sage' : 'oatmeal'}
                >
                  <div className="hub-card-top">
                    <span className="hub-city">{hub.city}</span>
                    {hub.isHQ && <span className="hq-pill">HEADQUARTERS</span>}
                  </div>
                  <div className="hub-role">{hub.role}</div>
                  <div className="hub-count">{hub.specialists}</div>
                  <p className="hub-highlights">{hub.highlights}</p>
                </SpotlightCard>
              ))}
            </div>

            <div className="intl-slate-panel">
              <div className="intl-header">
                <span className="intl-kicker">International Patients &amp; NRIs</span>
                <h2>Global-to-India Medical Concierge</h2>
              </div>
              <p className="intl-desc">
                Families traveling from abroad receive single-point coordination covering medical
                travel paperwork, arrival comfort, and clinical translation.
              </p>
              <ul className="intl-clean-list">
                <li>Official hospital letters for e-Medical Visas</li>
                <li>Airport reception &amp; vetted patient-friendly stays</li>
                <li>Language interpretation &amp; medical dossier translation</li>
                <li>Post-discharge tele-follow-ups upon returning home</li>
              </ul>
              <button type="button" className="btn-paper-full" onClick={onRequestInternational}>
                <span>Request International Concierge</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
