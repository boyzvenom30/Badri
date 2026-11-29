import React, { useMemo, useState } from 'react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { CITY_HUBS, CONTACT_INFO, MEDICAL_SPECIALTIES } from '../data/medicalData';
import { SpotlightCard } from './SpotlightCard';

interface TriageBuilderProps {
  preselectedSpecialty: string;
  preselectedService: string;
}

type UrgencyLevel = 'Routine Consultation' | 'Priority (24–48 Hrs)' | 'Critical / Emergency';
type CarePreference =
  | 'Charitable / Trust Hospital'
  | 'Standard Private Hospital'
  | 'Quaternary / International Care'
  | 'Open to Best Clinical Match';

export const TriageBuilder: React.FC<TriageBuilderProps> = ({
  preselectedSpecialty,
  preselectedService,
}) => {
  const [patientName, setPatientName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('Priority (24–48 Hrs)');
  const [specialty, setSpecialty] = useState(preselectedSpecialty || 'Cardiology & Cardiothoracic');
  const [city, setCity] = useState('Chennai');
  const [careTier, setCareTier] = useState<CarePreference>('Open to Best Clinical Match');
  const [summary, setSummary] = useState('');
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    if (preselectedSpecialty) setSpecialty(preselectedSpecialty);
  }, [preselectedSpecialty]);

  React.useEffect(() => {
    if (preselectedService) {
      setSummary((prev) =>
        prev.trim()
          ? prev
          : `Seeking coordination for: ${preselectedService}.`
      );
    }
  }, [preselectedService]);

  const formattedCaseBrief = useMemo(() => {
    return [
      `S. BADRI'S MEDICAL ASSIST — CARE REQUEST`,
      `Patient / Attendant: ${patientName.trim() || 'Not specified'}`,
      `Callback Number: ${contactPhone.trim() || 'Not specified'}`,
      `Urgency: ${urgency}`,
      `Specialty: ${specialty}`,
      `Preferred City: ${city}`,
      `Hospital Preference: ${careTier}`,
      `Notes: ${summary.trim() || 'Seeking specialist guidance & earliest available slot.'}`,
    ].join('\n');
  }, [patientName, contactPhone, urgency, specialty, city, careTier, summary]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(formattedCaseBrief)}`;
  }, [formattedCaseBrief]);

  const mailtoUrl = useMemo(() => {
    const subject = `[${urgency}] Specialist Guidance Request — ${specialty} (${city})`;
    return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      formattedCaseBrief
    )}`;
  }, [urgency, specialty, city, formattedCaseBrief]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedCaseBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="triage-desk" className="section-block section-warm-band">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="section-kicker">Patient Intake &amp; Coordination Desk</span>
            <h2 className="section-title">
              Arrange a <em>guided specialist</em> consultation
            </h2>
          </div>
          <p className="section-lead">
            Share a few essential details below. Your summary formats cleanly for direct WhatsApp
            or email dispatch to Mr. S. Badri&apos;s coordination team—with zero facilitation charges.
          </p>
        </div>

        <div className="triage-grid">
          <SpotlightCard className="triage-form-card" accent="oatmeal">
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="patient-name">Patient or Attendant Name</label>
                <input
                  id="patient-name"
                  type="text"
                  placeholder="e.g., Ramesh Krishnan"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-phone">Phone / WhatsApp Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="e.g., +91 98XXX XXXXX"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                />
              </div>

              <div className="field-group full-span">
                <label>Urgency Level</label>
                <div className="urgency-pills">
                  {(
                    [
                      'Routine Consultation',
                      'Priority (24–48 Hrs)',
                      'Critical / Emergency',
                    ] as UrgencyLevel[]
                  ).map((level) => (
                    <button
                      key={level}
                      type="button"
                      className={`urgency-pill ${urgency === level ? 'is-selected' : ''} ${
                        level === 'Critical / Emergency' ? 'is-critical' : ''
                      }`}
                      onClick={() => setUrgency(level)}
                    >
                      <span>{level}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="specialty-select">Medical Specialty</label>
                <select
                  id="specialty-select"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                >
                  {MEDICAL_SPECIALTIES.map((sp) => (
                    <option key={sp.id} value={sp.name}>
                      {sp.name}
                    </option>
                  ))}
                  <option value="Multi-Specialty / Need Guidance">
                    Multi-Specialty / Need Guidance
                  </option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="city-select">Preferred City</label>
                <select
                  id="city-select"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  {CITY_HUBS.map((hub) => (
                    <option key={hub.city} value={hub.city}>
                      {hub.city} {hub.isHQ ? '(HQ)' : ''}
                    </option>
                  ))}
                  <option value="International Travel to India">International Travel to India</option>
                </select>
              </div>

              <div className="field-group full-span">
                <label htmlFor="tier-select">Hospital &amp; Budget Alignment</label>
                <select
                  id="tier-select"
                  value={careTier}
                  onChange={(e) => setCareTier(e.target.value as CarePreference)}
                >
                  <option value="Open to Best Clinical Match">Open to Best Clinical Match</option>
                  <option value="Charitable / Trust Hospital">
                    Charitable / Non-Profit Trust Hospital (Cost-Sensitive)
                  </option>
                  <option value="Standard Private Hospital">
                    Standard Private Specialty Clinic / Hospital
                  </option>
                  <option value="Quaternary / International Care">
                    Quaternary Corporate Hospital / International Desk
                  </option>
                </select>
              </div>

              <div className="field-group full-span">
                <label htmlFor="clinical-summary">
                  Brief Condition Notes or Hospital Preference
                </label>
                <textarea
                  id="clinical-summary"
                  rows={3}
                  placeholder="Share symptoms, patient age, available reports, or any doctor/hospital preference..."
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="triage-preview-card" accent="sage">
            <div className="preview-header">
              <span className="dossier-label">Prepared Care Summary</span>
              <span className="fee-badge">Free Patient Guidance</span>
            </div>

            <pre className="case-brief-preview">{formattedCaseBrief}</pre>

            <div className="dispatch-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-olive-full"
              >
                <MessageCircle size={17} />
                <span>Send via WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
              </a>

              <div className="secondary-dispatch-row">
                <a href={mailtoUrl} className="btn-outline-full">
                  <Mail size={16} />
                  <span>Send via Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="btn-outline-full"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                </button>
              </div>
            </div>

            <p className="preview-footnote">
              Consultation and hospital treatment fees are paid directly to the respective medical
              providers. No intermediary fee is charged to patients.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
