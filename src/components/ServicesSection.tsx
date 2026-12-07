import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface ServicesSectionProps {
  onSelectService: (projectType: string) => void;
  onSelectPackage: (packageTitle: string, projectType: string) => void;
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

export function ServicesSection({ onSelectService, onSelectPackage }: ServicesSectionProps) {
  const { lang, t } = useLanguage();
  const [expandedPkgId, setExpandedPkgId] = useState<string | null>(null);

  const byId = new Map(t.services.items.map((item) => [item.id, item]));
  const aiVideo = byId.get('ai-video');
  const videoEditing = byId.get('video-editing');
  const ugcAds = byId.get('ugc-ads');
  const cgi3d = byId.get('3d-cgi');
  const webDesign = byId.get('web-design');
  const webApps = byId.get('web-apps');

  const coreDisciplines = [
    {
      id: 'ai-video',
      num: '01',
      title: lang === 'es' ? 'CINE IA Y ANUNCIOS CREATIVOS' : 'AI FILM & CREATIVE ADS',
      description: aiVideo?.description ?? '',
      deliverables: [
        ...(aiVideo?.deliverables.slice(0, 2) ?? []),
        ...(videoEditing?.deliverables.slice(0, 2) ?? []),
      ],
      cta: aiVideo?.cta ?? 'CREATE WITH AI',
      projectTypeValue: aiVideo?.projectTypeValue ?? 'AI Video',
    },
    {
      id: 'ugc-ads',
      num: '02',
      title: lang === 'es' ? 'UGC Y CONTENIDO SOCIAL' : 'UGC & SOCIAL CONTENT',
      description: ugcAds?.description ?? '',
      deliverables: ugcAds?.deliverables.slice(0, 4) ?? [],
      cta: ugcAds?.cta ?? 'CREATE MY ADS',
      projectTypeValue: ugcAds?.projectTypeValue ?? 'UGC / Social Ads',
    },
    {
      id: '3d-cgi',
      num: '03',
      title: lang === 'es' ? '3D Y CGI' : '3D & CGI',
      description: cgi3d?.description ?? '',
      deliverables: cgi3d?.deliverables.slice(0, 4) ?? [],
      cta: cgi3d?.cta ?? 'CREATE A VISUAL EXPERIENCE',
      projectTypeValue: cgi3d?.projectTypeValue ?? '3D / CGI',
    },
    {
      id: 'web-design',
      num: '04',
      title: lang === 'es' ? 'EXPERIENCIAS WEB Y DISEÑO DIGITAL' : 'WEB EXPERIENCES & DIGITAL DESIGN',
      description: webDesign?.description ?? '',
      deliverables: [
        ...(webDesign?.deliverables.slice(0, 2) ?? []),
        ...(webApps?.deliverables.slice(0, 2) ?? []),
      ],
      cta: webDesign?.cta ?? 'BUILD MY WEBSITE',
      projectTypeValue: webDesign?.projectTypeValue ?? 'Web Design',
    },
  ];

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

        <div className="services-core-grid">
          {coreDisciplines.map((service) => (
            <article key={service.id} className={`service-core-card service-row--${service.id}`}>
              <div className="service-core-card__top">
                <span className="service-row__eyebrow">SYS // {service.num}</span>
                <div className="service-core-card__diagram" aria-hidden="true">
                  <ServiceVisualDiagram serviceId={service.id} />
                </div>
              </div>

              <h3 className="service-core-card__title">{service.title}</h3>
              <p className="service-core-card__desc">{service.description}</p>

              <div className="service-deliverables">
                <div className="service-deliverables__label">{t.services.deliverablesLabel}</div>
                <ul className="service-deliverables__list">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="service-core-card__action">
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
            </article>
          ))}
        </div>

        {/* Unified Packages / Creative Solutions */}
        <div id="packages" className="solutions-subblock">
          <div className="solutions-subblock__header">
            <div>
              <div className="section-index">{t.packages.index}</div>
              <h3 className="solutions-subblock__title">{t.packages.title}</h3>
            </div>
            <p className="solutions-subblock__subtitle">{t.packages.subtitle}</p>
          </div>

          <div className="packages-compact-grid">
            {t.packages.items.map((pkg) => {
              const isExpanded = expandedPkgId === pkg.id;
              return (
                <article key={pkg.id} className={`package-card package-card--compact ${isExpanded ? 'is-expanded' : ''}`}>
                  <div className="package-card__top">
                    <span className="package-card__num">{pkg.num}</span>
                    <span className="package-card__quote-tag">{t.packages.pricingLabel}</span>
                  </div>

                  <h4 className="package-card__title">{pkg.title}</h4>
                  <p className="package-card__desc">{pkg.description}</p>

                  <div className="package-card__audience">
                    <span className="package-label">{t.packages.audienceLabel}</span>
                    <p>{pkg.idealFor}</p>
                  </div>

                  {isExpanded && (
                    <div className="package-card__cols package-card__details">
                      <div>
                        <div className="package-label">{t.packages.servicesLabel}</div>
                        <ul className="package-list">
                          {pkg.services.map((srv) => (
                            <li key={srv}>{srv}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="package-label">{t.packages.deliverablesLabel}</div>
                        <ul className="package-list package-list--deliverables">
                          {pkg.deliverables.map((del) => (
                            <li key={del}>{del}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="package-card__footer package-card__footer--split">
                    <button
                      type="button"
                      className="mag-btn mag-btn--primary"
                      onClick={() => onSelectPackage(`${pkg.num} — ${pkg.title}`, pkg.projectTypeValue)}
                    >
                      <span className="mag-btn__content">
                        <span className="mag-btn__dot" />
                        <span>{t.packages.cta}</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      className="package-details-toggle"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedPkgId((prev) => (prev === pkg.id ? null : pkg.id))}
                    >
                      {isExpanded
                        ? lang === 'es'
                          ? 'OCULTAR DETALLES −'
                          : 'HIDE DETAILS −'
                        : lang === 'es'
                          ? 'VER ENTREGABLES +'
                          : 'VIEW DELIVERABLES +'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
