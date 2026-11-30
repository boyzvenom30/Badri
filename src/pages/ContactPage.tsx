import React from 'react';
import { TriageBuilder } from '../components/TriageBuilder';
import { CONTACT_INFO } from '../data/medicalData';
import { assetUrl } from '../utils/paths';

interface ContactPageProps {
  preselectedSpecialty: string;
  preselectedService: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  preselectedSpecialty,
  preselectedService,
}) => {
  return (
    <>
      <section className="page-hero-band">
        <div className="container">
          <div className="page-hero-split">
            <div>
              <span className="section-kicker">Direct Coordination Office</span>
              <h1 className="page-hero-title">
                Speak with our desk or <em>prepare your care brief</em>
              </h1>
              <p className="page-hero-lead">
                Reach Mr. S. Badri&apos;s team directly in T. Nagar, Chennai via phone, WhatsApp, or
                email—or complete the guided intake summary below for immediate routing.
              </p>
            </div>
            <figure className="editorial-photo-frame page-hero-photo">
              <img
                src={assetUrl('images/contact-desk.jpg')}
                alt="Warm sunlit private patient reception area with linen seating and natural wood desk"
              />
            </figure>
          </div>

          <div className="contact-quick-strip">
            <a href={`tel:+${CONTACT_INFO.phoneRaw}`} className="contact-chip-card">
              <div>
                <span className="contact-chip-label">Phone &amp; WhatsApp</span>
                <strong>{CONTACT_INFO.phoneDisplay}</strong>
              </div>
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className="contact-chip-card">
              <div>
                <span className="contact-chip-label">Email Desk</span>
                <strong>{CONTACT_INFO.email}</strong>
              </div>
            </a>
            <div className="contact-chip-card">
              <div>
                <span className="contact-chip-label">Headquarters</span>
                <strong>T. Nagar, Chennai - 600017</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TriageBuilder
        preselectedSpecialty={preselectedSpecialty}
        preselectedService={preselectedService}
      />
    </>
  );
};
