import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';
import { MEDICAL_SPECIALTIES, MedicalSpecialty } from '../data/medicalData';
import { assetUrl } from '../utils/paths';

interface SpecialtiesPageProps {
  onSelectSpecialty: (specialtyName: string) => void;
}

const SPECIALTY_CATEGORIES = [
  'All',
  'Critical & Surgical',
  'Vision, Ortho & Neuro',
  'Organ & Metabolic',
  'Family & Preventive',
] as const;

export const SpecialtiesPage: React.FC<SpecialtiesPageProps> = ({ onSelectSpecialty }) => {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof SPECIALTY_CATEGORIES)[number]>('All');
  const [specialtySearch, setSpecialtySearch] = useState('');
  const [activeSpecialty, setActiveSpecialty] = useState<MedicalSpecialty>(MEDICAL_SPECIALTIES[0]);

  const filteredSpecialties = useMemo(() => {
    const q = specialtySearch.trim().toLowerCase();
    return MEDICAL_SPECIALTIES.filter((sp) => {
      const matchesCat = selectedCategory === 'All' || sp.category === selectedCategory;
      const matchesQuery =
        !q ||
        sp.name.toLowerCase().includes(q) ||
        sp.conditions.some((c) => c.toLowerCase().includes(q)) ||
        sp.hubs.some((h) => h.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, specialtySearch]);

  return (
    <>
      <section className="page-hero-band">
        <div className="container page-hero-split">
          <div>
            <span className="section-kicker">Multi-Disciplinary Panel</span>
            <h1 className="page-hero-title">
              Over twelve <em>super-specialty</em> clinical pathways
            </h1>
            <p className="page-hero-lead">
              Filter by discipline or search a condition, procedure, or Indian city to inspect
              specialist seniority, expected slot turnaround, and initiate a tailored referral.
            </p>
          </div>
          <figure className="editorial-photo-frame page-hero-photo">
            <img
              src={assetUrl('images/specialties-clinical.jpg')}
              alt="Precision clinical instruments including stethoscope and ophthalmic optics beside a clinical dossier"
            />
          </figure>
        </div>
      </section>

      <section className="section-block section-warm-band">
        <div className="container">
          <div className="specialty-controls">
            <div className="category-tabs" role="tablist" aria-label="Specialty categories">
              {SPECIALTY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`cat-tab ${selectedCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="specialty-search-box">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search condition, specialty, or city..."
                value={specialtySearch}
                onChange={(e) => setSpecialtySearch(e.target.value)}
                aria-label="Search medical specialties or conditions"
              />
            </div>
          </div>

          <div className="specialties-workspace">
            <div className="specialties-list-grid">
              {filteredSpecialties.length === 0 ? (
                <div className="empty-state">
                  No specialty matched &ldquo;{specialtySearch}&rdquo;. Clear search or request
                  multi-disciplinary guidance on our Contact page.
                </div>
              ) : (
                filteredSpecialties.map((sp) => {
                  const isFocused = activeSpecialty.id === sp.id;
                  return (
                    <SpotlightCard
                      key={sp.id}
                      className={`specialty-item-card ${isFocused ? 'is-focused' : ''}`}
                      accent="oatmeal"
                      onClick={() => setActiveSpecialty(sp)}
                    >
                      <div className="sp-item-header">
                        <span className="sp-cat">{sp.category}</span>
                        <span className="sp-wait">{sp.waitReduction}</span>
                      </div>
                      <h2 className="sp-name">{sp.name}</h2>
                      <p className="sp-exp">{sp.experienceFloor}</p>
                      <div className="sp-tags">
                        {sp.conditions.slice(0, 3).map((cond) => (
                          <span key={cond} className="sp-tag">
                            {cond}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  );
                })
              )}
            </div>

            <SpotlightCard className="specialty-inspector" accent="slate">
              <span className="dossier-label">Selected Discipline</span>
              <h2 className="inspector-title">{activeSpecialty.name}</h2>
              <p className="inspector-note">{activeSpecialty.note}</p>

              <div className="inspector-meta-grid">
                <div className="meta-box">
                  <span className="meta-label">Access Window</span>
                  <span className="meta-val">{activeSpecialty.waitReduction}</span>
                </div>
                <div className="meta-box">
                  <span className="meta-label">Panel Seniority</span>
                  <span className="meta-val">{activeSpecialty.experienceFloor}</span>
                </div>
              </div>

              <div className="inspector-block">
                <span className="meta-label">Conditions &amp; Procedures Coordinated</span>
                <div className="inspector-chips">
                  {activeSpecialty.conditions.map((c) => (
                    <span key={c} className="inspector-chip">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="inspector-block">
                <span className="meta-label">Available City Hubs</span>
                <div className="hub-chips">
                  {activeSpecialty.hubs.map((h) => (
                    <span key={h} className="hub-chip">
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn-olive-full"
                onClick={() => onSelectSpecialty(activeSpecialty.name)}
              >
                <span>Request {activeSpecialty.name.split('&')[0].trim()} Specialist</span>
                <ArrowRight size={16} />
              </button>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </>
  );
};
