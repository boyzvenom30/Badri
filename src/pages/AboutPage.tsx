import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppRoute } from '../components/Header';
import { assetUrl } from '../utils/paths';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="page-hero-band">
        <div className="container page-hero-split">
          <div>
            <span className="section-kicker">Our Heritage &amp; Leadership</span>
            <h1 className="page-hero-title">
              Guided by duty, inspired by <em>India&apos;s great medical pioneers</em>
            </h1>
            <p className="page-hero-lead">
              An initiative of The Joyful Enterprise, built to stand beside patients and families
              during critical moments of healthcare need.
            </p>
          </div>
          <figure className="editorial-photo-frame page-hero-photo heritage-photo-frame">
            <img
              src={assetUrl('images/img_1124-YD0Ez6Xa9WcZqkGY.avif')}
              alt="S. Badri's Medical Assist heritage and leadership"
            />
          </figure>
        </div>
      </section>

      <section className="section-block section-olive-band">
        <div className="container">
          <div className="legacy-grid">
            <div className="legacy-story">
              <span className="olive-kicker">Lineage &amp; Purpose</span>
              <h2 className="section-title-light">
                Compassion translated into <em>swift medical access</em>
              </h2>
              <p>
                Led by <strong>Mr. S. Badri</strong> under{' '}
                <strong>The Joyful Enterprise</strong>, this initiative builds upon the clinical
                heritage of renowned ophthalmologist <strong>Dr. T.S. Surendran</strong> and
                draws lasting inspiration from <strong>Padma Bhushan Dr. S.S. Badrinath</strong>{' '}
                (Founder of Sankara Nethralaya) and <strong>Mrs. Indira Rajan</strong>.
              </p>
              <p>
                Our purpose is personal and clear: ensure every patient can reach trusted senior
                doctors quickly, preserve family dignity during health crises, and provide free
                guidance and assistance to underprivileged patients.
              </p>
              <div style={{ marginTop: '26px' }}>
                <button
                  type="button"
                  className="btn-paper-lg"
                  onClick={() => onNavigate('/contact')}
                >
                  <span>Connect With Our Desk</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="ethics-pillars">
              <div className="ethics-item">
                <div>
                  <h3>Zero Facilitation Fee</h3>
                  <p>
                    Patients do not pay us for specialist matching. Standard consultation and
                    hospital bills are settled directly with the care provider.
                  </p>
                </div>
              </div>
              <div className="ethics-item">
                <div>
                  <h3>Private, Trust &amp; Government Matching</h3>
                  <p>
                    Recommendations honor your family&apos;s budget—including charitable non-profit
                    trust hospitals alongside private centers.
                  </p>
                </div>
              </div>
              <div className="ethics-item">
                <div>
                  <h3>Direct Human Accountability</h3>
                  <p>
                    Speak directly with Mr. S. Badri&apos;s coordination office in T. Nagar,
                    Chennai—real people guiding your family step by step.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
