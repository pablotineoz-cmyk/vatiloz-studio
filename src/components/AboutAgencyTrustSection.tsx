import { useLanguage } from '../i18n/LanguageContext';

interface AboutAgencyTrustSectionProps {
  onPartnerClick: () => void;
}

export function AboutAgencyTrustSection({ onPartnerClick }: AboutAgencyTrustSectionProps) {
  const { t } = useLanguage();

  return (
    <>
      {/* 07 // ABOUT VATILOZ */}
      <section id="about" className="studio-section about-section">
        <div className="section-container">
          <div className="about-layout">
            <div className="about-headline-col">
              <div className="section-index">{t.about.index}</div>
              <h2 className="about-title">
                <span>{t.about.titleLine1}</span>
                <span className="hero-accent">{t.about.titleLine2}</span>
              </h2>
            </div>

            <div className="about-copy-col">
              <p className="about-lead">{t.about.p1}</p>
              <p className="about-body">{t.about.p2}</p>
              <p className="about-body">{t.about.p3}</p>

              <div className="about-meta-grid">
                <div className="about-meta-item">
                  <span className="about-meta-label">{t.about.roleLabel}</span>
                  <span className="about-meta-val">{t.about.roleValue}</span>
                </div>
                <div className="about-meta-item">
                  <span className="about-meta-label">{t.about.focusLabel}</span>
                  <span className="about-meta-val">{t.about.focusValue}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 // WHITE-LABEL / AGENCY PARTNERSHIP */}
      <section id="agency" className="studio-section agency-section">
        <div className="section-container">
          <div className="agency-card">
            <div className="agency-card__left">
              <div className="section-index">{t.agency.index}</div>
              <h2 className="section-title">{t.agency.title}</h2>
              <p className="agency-desc">{t.agency.description}</p>
              <div className="agency-action">
                <button
                  type="button"
                  className="mag-btn mag-btn--primary"
                  onClick={onPartnerClick}
                >
                  <span className="mag-btn__content">
                    <span className="mag-btn__dot" />
                    <span>{t.agency.cta}</span>
                  </span>
                </button>
              </div>
            </div>

            <div className="agency-card__right">
              <ul className="agency-offer-list">
                {t.agency.offers.map((offer, idx) => (
                  <li key={offer} className="agency-offer-item">
                    <span className="agency-offer-num">0{idx + 1}</span>
                    <span>{offer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 09 // WHAT WE BRING TO EVERY PROJECT */}
      <section id="trust" className="studio-section trust-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <div className="section-index">{t.trust.index}</div>
              <h2 className="section-title">{t.trust.title}</h2>
            </div>
          </div>

          <div className="trust-grid">
            {t.trust.pillars.map((pillar) => (
              <div key={pillar.num} className="trust-card">
                <div className="trust-card__num">{pillar.num}</div>
                <h3 className="trust-card__title">{pillar.title}</h3>
                <p className="trust-card__desc">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
