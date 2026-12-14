import { useState } from 'react';
import {
  DIGITAL_PROJECTS,
  type DigitalProject,
  type DigitalProjectNature,
} from '../data/digitalProjectsData';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/digitalExperiences.css';

export function DigitalExperiencesSection() {
  const { lang } = useLanguage();
  const [activeShotIdx, setActiveShotIdx] = useState(0);

  const featured = DIGITAL_PROJECTS.find((p) => p.featuredPriority) ?? DIGITAL_PROJECTS[0];
  const secondary = DIGITAL_PROJECTS.filter((p) => p.id !== featured.id);
  const gallery = featured.gallery ?? [{ src: featured.coverImage, label: { en: 'Preview', es: 'Vista' } }];
  const activeShot = gallery[activeShotIdx] ?? gallery[0];

  const getNatureLabel = (n: DigitalProjectNature) => {
    if (n === 'real_collaborative') return lang === 'es' ? 'COLABORACIÓN REAL' : 'REAL COLLABORATION';
    if (n === 'own_product') return lang === 'es' ? 'PRODUCTO PROPIO' : 'OWN PRODUCT';
    return lang === 'es' ? 'CONCEPTO WEB' : 'WEB CONCEPT';
  };

  const labels = {
    index: lang === 'es' ? '03C // EXPERIENCIAS DIGITALES' : '03C // DIGITAL EXPERIENCES',
    title: lang === 'es' ? 'Experiencias Digitales' : 'Digital Experiences',
    subtitle:
      lang === 'es'
        ? 'Plataformas SaaS, landings y experiencias web diseñadas junto a nuestra producción audiovisual principal. Haz clic en los proyectos activos para abrirlos directamente.'
        : 'SaaS platforms, landing pages and web experiences built alongside our core audiovisual production work. Click active projects to open them directly.',
    what: lang === 'es' ? 'Proyecto' : 'Project',
    need: lang === 'es' ? 'Necesidad' : 'Need',
    role: lang === 'es' ? 'Aportación' : 'Contribution',
    result: lang === 'es' ? 'Resultado' : 'Outcome',
    proof: lang === 'es' ? 'Evidencia' : 'Proof',
    visitLive: lang === 'es' ? 'VISITAR SITIO ACTIVO' : 'VISIT LIVE SITE',
    openInternal: lang === 'es' ? 'ABRIR DEMO' : 'OPEN DEMO',
    pendingUrl: lang === 'es' ? 'ENLACE PENDIENTE DE CONFIGURACIÓN' : 'LIVE URL PENDING CONFIGURATION',
    pendingHint: lang === 'es' ? 'Build local verificado · sin URL pública aún' : 'Local build verified · no public URL yet',
  };

  const renderCardInner = (proj: DigitalProject, mode: 'external' | 'internal' | 'pending') => (
    <>
      <div className="digital-card__media">
        <img
          src={proj.coverImage}
          alt={proj.title}
          className="digital-card__img"
          loading="lazy"
          decoding="async"
        />
        {mode !== 'pending' && (
          <div className="digital-card__hover-badge" aria-hidden="true">
            <span>{mode === 'external' ? (lang === 'es' ? 'ABRIR SITIO' : 'OPEN SITE') : labels.openInternal}</span>
            <span>{mode === 'external' ? '↗' : '→'}</span>
          </div>
        )}
      </div>

      <div className="digital-card__body">
        <div className="digital-meta-row">
          <span className="digital-cat">{proj.category[lang]}</span>
          <span className={`digital-badge digital-badge--${proj.nature}`}>
            {getNatureLabel(proj.nature)}
          </span>
        </div>

        <h3 className="digital-card__title">{proj.title}</h3>
        <p className="digital-card__desc">{proj.whatItIs[lang]}</p>
        <p className="digital-card__role">
          <strong>{labels.role}:</strong> {proj.contribution[lang]}
        </p>

        <div className="digital-stack">
          {proj.techStack.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="digital-card__footer">
          {mode === 'external' && (
            <span className="digital-card__link">
              {proj.ctaLabel?.[lang] ?? labels.visitLive} <span aria-hidden="true">↗</span>
            </span>
          )}
          {mode === 'internal' && (
            <span className="digital-card__link">
              {proj.ctaLabel?.[lang] ?? labels.openInternal} <span aria-hidden="true">→</span>
            </span>
          )}
          {mode === 'pending' && (
            <div className="digital-pending-wrap">
              <span className="digital-pending-pill">{labels.pendingUrl}</span>
              <span className="digital-pending-sub">{labels.pendingHint}</span>
            </div>
          )}
        </div>
      </div>
    </>
  );

  return (
    <section id="digital-experiences" className="digital-exp-section" aria-label={labels.title}>
      <div className="digital-exp-inner">
        <div className="section-header">
          <div>
            <div className="section-index">{labels.index}</div>
            <h2 className="section-title">{labels.title}</h2>
            <p className="section-lead">{labels.subtitle}</p>
          </div>
        </div>

        {/* Priority Featured Case Study: TTShop AI Pro */}
        <article className="digital-featured">
          <div className="digital-featured__media">
            {featured.externalUrl ? (
              <a
                href={featured.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="digital-featured__frame digital-featured__frame--link"
                aria-label={`${featured.title} — ${featured.ctaLabel?.[lang] ?? labels.visitLive}`}
              >
                <img
                  src={activeShot.src}
                  alt={`${featured.title} — ${activeShot.label[lang]}`}
                  className="digital-featured__img"
                  loading="lazy"
                  decoding="async"
                />
                <span className="digital-card__hover-badge" aria-hidden="true">
                  <span>{labels.visitLive}</span>
                  <span>↗</span>
                </span>
              </a>
            ) : (
              <div className="digital-featured__frame">
                <img
                  src={activeShot.src}
                  alt={`${featured.title} — ${activeShot.label[lang]}`}
                  className="digital-featured__img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}

            {gallery.length > 1 && (
              <div className="digital-featured__thumbs" role="tablist" aria-label={`${featured.title} screenshots`}>
                {gallery.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeShotIdx}
                    className={`digital-thumb-btn ${idx === activeShotIdx ? 'is-active' : ''}`}
                    onClick={() => setActiveShotIdx(idx)}
                  >
                    {img.label[lang]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="digital-featured__content">
            <div className="digital-meta-row">
              <span className="digital-cat">{featured.category[lang]}</span>
              <span className={`digital-badge digital-badge--${featured.nature}`}>
                {getNatureLabel(featured.nature)}
              </span>
            </div>

            <h3 className="digital-featured__title">
              {featured.externalUrl ? (
                <a
                  href={featured.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="digital-featured__title-link"
                >
                  {featured.title} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                featured.title
              )}
            </h3>

            <ul className="digital-points">
              <li><strong>{labels.what}:</strong> {featured.whatItIs[lang]}</li>
              <li><strong>{labels.need}:</strong> {featured.needSolved[lang]}</li>
              <li><strong>{labels.role}:</strong> {featured.contribution[lang]}</li>
              <li><strong>{labels.result}:</strong> {featured.outcome[lang]}</li>
              <li><strong>{labels.proof}:</strong> {featured.proofLabel[lang]}</li>
            </ul>

            <div className="digital-stack">
              {featured.techStack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            {featured.externalUrl && (
              <div className="digital-cta-row">
                <a
                  href="#project/ttshop-ai-pro"
                  className="digital-cta-link"
                >
                  <span>{lang === 'es' ? 'VER CASO DE ESTUDIO' : 'READ CASE STUDY'}</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href={featured.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="digital-cta-link"
                >
                  <span>{featured.ctaLabel?.[lang] ?? labels.visitLive}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </div>
        </article>

        {/* Secondary Digital Projects Grid — Entire Card Clickable When URL Exists */}
        <div className="digital-grid">
          {secondary.map((proj) => {
            if (proj.externalUrl) {
              return (
                <a
                  key={proj.id}
                  href={proj.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="digital-card digital-card--clickable"
                  aria-label={`${proj.title} — ${proj.ctaLabel?.[lang] ?? labels.visitLive}`}
                >
                  {renderCardInner(proj, 'external')}
                </a>
              );
            }

            if (proj.internalHash) {
              return (
                <a
                  key={proj.id}
                  href={proj.internalHash}
                  className="digital-card digital-card--clickable"
                  aria-label={`${proj.title} — ${proj.ctaLabel?.[lang] ?? labels.openInternal}`}
                >
                  {renderCardInner(proj, 'internal')}
                </a>
              );
            }

            return (
              <article key={proj.id} className="digital-card digital-card--pending">
                {renderCardInner(proj, 'pending')}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
