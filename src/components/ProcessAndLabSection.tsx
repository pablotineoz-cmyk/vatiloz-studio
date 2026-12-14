import { useLanguage } from '../i18n/LanguageContext';

export function ProcessAndLabSection() {
  const { t } = useLanguage();

  return (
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
  );
}
