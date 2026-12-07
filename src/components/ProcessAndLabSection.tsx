import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface ProcessAndLabSectionProps {
  onEnterUniverse: () => void;
}

export function ProcessAndLabSection({ onEnterUniverse }: ProcessAndLabSectionProps) {
  const { lang, t } = useLanguage();
  const [showLab, setShowLab] = useState(false);

  return (
    <>
      {/* 05 // COMMERCIAL PROCESS */}
      <section id="process" className="studio-section studio-section--compact process-section">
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

      {/* 06 // DIGITAL LAB (COMPACT SECONDARY ENTRY) */}
      <section id="lab" className="studio-section studio-section--compact lab-section">
        <div className="section-container">
          <div className="lab-universe-banner">
            <div className="lab-universe-banner__copy">
              <div className="section-index">
                {t.lab.index} · {t.lab.badge}
              </div>
              <h2 className="lab-compact-title">{t.lab.title}</h2>
              <p className="lab-universe-banner__desc">{t.lab.enterUniverseDesc}</p>
            </div>

            <div className="lab-compact-actions">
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

              <button
                type="button"
                className="mag-btn mag-btn--secondary"
                aria-expanded={showLab}
                onClick={() => setShowLab((prev) => !prev)}
              >
                <span className="mag-btn__content">
                  <span className="mag-btn__dot" />
                  <span>
                    {showLab
                      ? lang === 'es'
                        ? 'OCULTAR LAB'
                        : 'HIDE LAB'
                      : lang === 'es'
                        ? `VER EXPERIMENTOS (${t.lab.items.length})`
                        : `EXPLORE R&D LAB (${t.lab.items.length})`}
                  </span>
                </span>
              </button>
            </div>
          </div>

          {showLab && (
            <div className="lab-grid lab-grid--expanded">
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
          )}
        </div>
      </section>
    </>
  );
}
