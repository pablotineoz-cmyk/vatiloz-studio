import { useLanguage } from '../i18n/LanguageContext';

interface ProcessAndLabSectionProps {
  onEnterUniverse: () => void;
}

export function ProcessAndLabSection({ onEnterUniverse }: ProcessAndLabSectionProps) {
  const { t } = useLanguage();

  return (
    <>
      {/* 05 // COMMERCIAL PROCESS */}
      <section id="process" className="studio-section process-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <div className="section-index">{t.process.index}</div>
              <h2 className="section-title">{t.process.title}</h2>
              <p className="section-lead">{t.process.subtitle}</p>
            </div>
          </div>

          <div className="process-timeline">
            {t.process.steps.map((step) => (
              <div key={step.num} className="process-step">
                <div className="process-step__marker">
                  <span className="process-step__num">{step.num}</span>
                  <span className="process-step__line" aria-hidden="true" />
                </div>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 // DIGITAL LAB (EXPERIMENTAL R&D) */}
      <section id="lab" className="studio-section lab-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <div className="section-index">{t.lab.index}</div>
              <h2 className="section-title">{t.lab.title}</h2>
              <p className="section-lead">{t.lab.subtitle}</p>
            </div>
            <span className="nature-badge">{t.lab.badge}</span>
          </div>

          <div className="lab-grid">
            {t.lab.items.map((item) => (
              <article key={item.id} className="lab-card">
                <div className="lab-card__top">
                  <span className="lab-card__code">{item.code}</span>
                  <span className="lab-card__disc">{item.discipline}</span>
                </div>
                <h3 className="lab-card__title">{item.title}</h3>
                <p className="lab-card__desc">{item.description}</p>
                <div className="lab-card__stack">{item.stack}</div>
              </article>
            ))}
          </div>

          <div className="lab-universe-banner">
            <div className="lab-universe-banner__copy">
              <div className="section-index">{t.universe.title}</div>
              <p className="lab-universe-banner__desc">{t.lab.enterUniverseDesc}</p>
            </div>
            <button
              type="button"
              className="mag-btn mag-btn--primary"
              onClick={onEnterUniverse}
            >
              <span className="mag-btn__content">
                <span className="mag-btn__dot" />
                <span>{t.lab.enterUniverse}</span>
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
