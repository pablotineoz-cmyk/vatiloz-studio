import { useLanguage } from '../i18n/LanguageContext';

interface ServicesSectionProps {
  onSelectService: (projectType: string) => void;
}

function ServiceVisualDiagram({ serviceId }: { serviceId: string }) {
  return (
    <svg viewBox="0 0 280 180" className="service-svg" aria-hidden="true">
      <defs>
        <linearGradient id={`svc-${serviceId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#4da6ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#1e6bff" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {serviceId === 'ai-video' && (
        <>
          <rect x="28" y="30" width="224" height="120" rx="6" fill="none" stroke="rgba(217,228,245,0.22)" />
          <circle cx="140" cy="90" r="36" fill="none" stroke={`url(#svc-${serviceId})`} strokeWidth="2.5" />
          <circle cx="140" cy="90" r="16" fill="rgba(30,107,255,0.2)" stroke="#4da6ff" strokeWidth="1.5" />
          <line x1="28" y1="90" x2="92" y2="90" stroke="rgba(77,166,255,0.45)" strokeDasharray="3 4" />
          <line x1="188" y1="90" x2="252" y2="90" stroke="rgba(77,166,255,0.45)" strokeDasharray="3 4" />
        </>
      )}

      {serviceId === 'video-editing' && (
        <>
          <rect x="26" y="42" width="120" height="22" rx="4" fill="rgba(30,107,255,0.22)" stroke="#4da6ff" />
          <rect x="154" y="42" width="98" height="22" rx="4" fill="rgba(217,228,245,0.12)" stroke="rgba(217,228,245,0.35)" />
          <rect x="52" y="78" width="170" height="22" rx="4" fill="rgba(217,228,245,0.16)" stroke="rgba(217,228,245,0.4)" />
          <rect x="26" y="114" width="90" height="22" rx="4" fill="rgba(30,107,255,0.14)" stroke="rgba(77,166,255,0.5)" />
          <rect x="124" y="114" width="128" height="22" rx="4" fill="rgba(30,107,255,0.28)" stroke="#4da6ff" />
          <line x1="138" y1="22" x2="138" y2="156" stroke="#ffffff" strokeWidth="1.5" />
          <polygon points="133,22 143,22 138,30" fill="#4da6ff" />
        </>
      )}

      {serviceId === 'ugc-ads' && (
        <>
          <rect x="98" y="16" width="84" height="148" rx="12" fill="rgba(8,14,28,0.85)" stroke={`url(#svc-${serviceId})`} strokeWidth="2" />
          <rect x="108" y="34" width="64" height="86" rx="4" fill="rgba(30,107,255,0.16)" stroke="rgba(77,166,255,0.45)" />
          <polygon points="134,68 134,86 150,77" fill="#ffffff" />
          <line x1="112" y1="134" x2="168" y2="134" stroke="rgba(217,228,245,0.5)" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="112" y1="146" x2="148" y2="146" stroke="#4da6ff" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {serviceId === 'web-design' && (
        <>
          <rect x="30" y="26" width="220" height="128" rx="8" fill="rgba(7,12,24,0.8)" stroke="rgba(217,228,245,0.3)" />
          <line x1="30" y1="48" x2="250" y2="48" stroke="rgba(217,228,245,0.18)" />
          <circle cx="44" cy="37" r="3" fill="#4da6ff" />
          <circle cx="55" cy="37" r="3" fill="rgba(217,228,245,0.4)" />
          <rect x="46" y="64" width="90" height="10" rx="2" fill="#ffffff" opacity="0.85" />
          <rect x="46" y="82" width="70" height="8" rx="2" fill="#4da6ff" opacity="0.7" />
          <rect x="46" y="106" width="64" height="24" rx="12" fill="none" stroke="#4da6ff" strokeWidth="1.5" />
          <circle cx="195" cy="100" r="30" fill="none" stroke={`url(#svc-${serviceId})`} strokeWidth="6" />
        </>
      )}

      {serviceId === 'web-apps' && (
        <>
          <rect x="34" y="34" width="64" height="44" rx="6" fill="rgba(30,107,255,0.18)" stroke="#4da6ff" />
          <rect x="182" y="34" width="64" height="44" rx="6" fill="rgba(217,228,245,0.1)" stroke="rgba(217,228,245,0.4)" />
          <rect x="108" y="104" width="64" height="44" rx="6" fill="rgba(30,107,255,0.28)" stroke="#ffffff" />
          <path d="M98,56 L140,56 L140,104" fill="none" stroke="#4da6ff" strokeWidth="1.5" />
          <path d="M182,56 L140,56" fill="none" stroke="rgba(217,228,245,0.45)" strokeWidth="1.5" />
          <circle cx="140" cy="56" r="4" fill="#ffffff" />
        </>
      )}

      {serviceId === '3d-cgi' && (
        <>
          <polygon points="140,24 206,62 206,118 140,156 74,118 74,62" fill="rgba(30,107,255,0.12)" stroke={`url(#svc-${serviceId})`} strokeWidth="2" />
          <polyline points="74,62 140,94 206,62" fill="none" stroke="rgba(217,228,245,0.55)" strokeWidth="1.5" />
          <line x1="140" y1="94" x2="140" y2="156" stroke="#4da6ff" strokeWidth="1.5" />
          <circle cx="140" cy="94" r="5" fill="#ffffff" />
        </>
      )}
    </svg>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="services" className="studio-section services-section">
      <div className="section-container">
        <div className="section-header">
          <div>
            <div className="section-index">{t.services.index}</div>
            <h2 className="section-title">{t.services.title}</h2>
            <p className="section-lead">{t.services.subtitle}</p>
          </div>
        </div>

        <div className="services-editorial-list">
          {t.services.items.map((service, index) => {
            const isAlt = index % 2 === 1;
            return (
              <article
                key={service.id}
                className={`service-row service-row--${service.id} ${isAlt ? 'is-alt' : ''}`}
              >
                <div className="service-row__visual" aria-hidden="true">
                  <div className="service-visual-frame">
                    <span className="service-visual-num">{service.num}</span>
                    <ServiceVisualDiagram serviceId={service.id} />
                  </div>
                </div>

                <div className="service-row__content">
                  <div className="service-row__eyebrow">SYS // {service.num}</div>
                  <h3 className="service-row__title">{service.title}</h3>
                  <p className="service-row__desc">{service.description}</p>

                  <div className="service-deliverables">
                    <div className="service-deliverables__label">
                      {t.services.deliverablesLabel}
                    </div>
                    <ul className="service-deliverables__list">
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-row__action">
                    <button
                      type="button"
                      className="mag-btn mag-btn--secondary"
                      onClick={() => onSelectService(service.projectTypeValue)}
                    >
                      <span className="mag-btn__content">
                        <span className="mag-btn__dot" />
                        <span>{service.cta}</span>
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
