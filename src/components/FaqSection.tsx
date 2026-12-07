import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="studio-section faq-section">
      <div className="section-container">
        <div className="section-header">
          <div>
            <div className="section-index">{t.faq.index}</div>
            <h2 className="section-title">{t.faq.title}</h2>
            <p className="section-lead">{t.faq.subtitle}</p>
          </div>
        </div>

        <div className="faq-list">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.num}`;
            const btnId = `faq-btn-${item.num}`;

            return (
              <div key={item.num} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3 className="faq-item__heading">
                  <button
                    id={btnId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                  >
                    <span className="faq-trigger__meta">
                      <span className="faq-trigger__num">{item.num}</span>
                      <span className="faq-trigger__tag">{item.tag}</span>
                    </span>
                    <span className="faq-trigger__q">{item.question}</span>
                    <span className="faq-trigger__icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="faq-panel"
                  hidden={!isOpen}
                >
                  <p className="faq-panel__text">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
