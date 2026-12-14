import { useEffect, useState } from 'react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectVisual } from './ProjectVisual';
import { CaseStudyInteractiveLab } from './CaseStudyInteractiveLab';
import { EditingTimelineBreakdown, ModularAdVariations } from './UgcInteractiveGallery';

interface ProjectCaseStudyPageProps {
  project: PortfolioProject;
  onBackToWork: () => void;
  onOpenProject: (projectId: string) => void;
  onStartProject: (projectType: string) => void;
}

export function ProjectCaseStudyPage({
  project,
  onBackToWork,
  onOpenProject,
  onStartProject,
}: ProjectCaseStudyPageProps) {
  const { lang, setLang, t } = useLanguage();
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(62);

  useEffect(() => {
    setActiveSlideIdx(0);
    setSliderPos(62);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBackToWork();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBackToWork]);

  const category = PORTFOLIO_CATEGORIES.find((c) => c.id === project.categoryId);
  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PORTFOLIO_PROJECTS[(currentIdx + 1) % PORTFOLIO_PROJECTS.length];

  const getNatureBadge = (nature: PortfolioProject['nature']) => {
    if (nature === 'conceptual_demo') return t.portfolio.badgeConceptualDemo;
    if (nature === 'concept') return t.portfolio.badgeConcept;
    if (nature === 'speculative') return t.portfolio.badgeSpeculative;
    return t.portfolio.badgeExperiment;
  };

  const activeSlide = project.gallery[activeSlideIdx] ?? project.gallery[0];

  return (
    <div className="case-page">
      {/* Top Sticky Navigation Bar */}
      <header className="case-topbar">
        <button type="button" className="universe-back-btn" onClick={onBackToWork}>
          {t.portfolio.showcase.backToWork}
        </button>

        <div className="case-topbar__center">
          <span className="case-topbar__title">{project.title}</span>
          <span className="nature-badge">{getNatureBadge(project.nature)}</span>
        </div>

        <div className="case-topbar__right">
          <div className="lang-switcher" role="group" aria-label="Language selector">
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <span className="lang-sep" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              className={`lang-btn ${lang === 'es' ? 'is-active' : ''}`}
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
            >
              ES
            </button>
          </div>

          <button
            type="button"
            className="header-cta"
            onClick={() => onStartProject(project.projectTypeForInquiry)}
          >
            {t.nav.startProject}
          </button>
        </div>
      </header>

      <main className="case-main">
        {/* Cinematic Opening Section */}
        <section className="case-hero">
          <div className="case-container">
            <div className="case-hero__meta">
              <span className="section-index">
                {category ? `${category.num} // ${category.label[lang]}` : ''}
              </span>
              <span className="nature-badge">{getNatureBadge(project.nature)}</span>
              <span className="case-year">{project.year}</span>
            </div>

            <h1 className="case-hero__title">{project.title}</h1>
            <p className="case-hero__lead">{project.shortDesc[lang]}</p>

            <div className="case-hero__stage">
              <ProjectVisual project={project} className="case-hero__visual" />
            </div>
          </div>
        </section>

        {/* Concept & Overview */}
        <section className="case-section">
          <div className="case-container case-overview-grid">
            <div className="case-overview-block">
              <h2 className="section-index case-h2-label">{t.portfolio.showcase.conceptLabel}</h2>
              <p className="case-body-lg">{project.concept[lang]}</p>
            </div>

            <div className="case-overview-specs">
              <div className="modal-spec">
                <div className="modal-spec__label">{t.portfolio.objective}</div>
                <p className="modal-spec__text">{project.objective[lang]}</p>
              </div>
              <div className="modal-spec">
                <div className="modal-spec__label">{t.portfolio.contribution}</div>
                <p className="modal-spec__text">{project.contribution[lang]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Project-Specific Interactive Showcase Lab */}
        {['luxury-product-campaign', 'ugc-performance-lab'].includes(
          project.id
        ) && (
          <section className="case-section">
            <div className="case-container">
              <CaseStudyInteractiveLab projectId={project.id} />
            </div>
          </section>
        )}

        {/* Interactive Visual Gallery */}
        {activeSlide && (
          <section className="case-section">
            <div className="case-container">
              <div className="case-section-head">
                <h2 className="section-index case-h2-label">{t.portfolio.showcase.galleryTitle}</h2>
                <div className="case-gallery-counter">
                  0{activeSlideIdx + 1} / 0{project.gallery.length}
                </div>
              </div>

              <div className="case-gallery-stage">
                {activeSlide.id === 'ugc-cut' ? (
                  <EditingTimelineBreakdown />
                ) : activeSlide.id === 'ugc-var' ? (
                  <ModularAdVariations />
                ) : activeSlide.imageUrl ? (
                  <img
                    src={activeSlide.imageUrl}
                    alt={activeSlide.title[lang]}
                    className="project-media"
                  />
                ) : (
                  <ProjectVisual
                    project={{ ...project, visualTheme: activeSlide.theme }}
                    className="case-gallery-visual"
                  />
                )}
                <div className="case-gallery-caption-bar">
                  <strong>{activeSlide.title[lang]}</strong>
                  <span>{activeSlide.caption[lang]}</span>
                </div>
              </div>

              <div className="case-gallery-thumbs" role="tablist" aria-label="Project gallery">
                {project.gallery.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSlideIdx === idx}
                    className={`case-thumb-btn ${activeSlideIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveSlideIdx(idx)}
                  >
                    <span className="case-thumb-title">{slide.title[lang]}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Before & After / Concept-to-Final Interactive Slider */}
        {project.hasBeforeAfter && project.beforeAfter && (
          <section className="case-section">
            <div className="case-container">
              <div className="case-section-head">
                <div>
                  <h2 className="section-index case-h2-label">{t.portfolio.showcase.beforeAfterTitle}</h2>
                  <p className="case-slider-hint">{t.portfolio.showcase.sliderHint}</p>
                </div>
              </div>

              <div className="ba-stage">
                {/* Final Direction Layer (Base) */}
                <div className="ba-layer ba-layer--after">
                  {project.beforeAfter.afterImage ? (
                    <img
                      src={project.beforeAfter.afterImage}
                      alt={t.portfolio.showcase.finalStage}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#030407' }}
                    />
                  ) : (
                    <ProjectVisual project={project} />
                  )}
                  <div className="ba-label ba-label--right">
                    <span>{t.portfolio.showcase.finalStage}</span>
                    <small>{project.beforeAfter.afterSummary[lang]}</small>
                  </div>
                </div>

                {/* Concept / Original Layer (Clipped) */}
                <div
                  className="ba-layer ba-layer--before"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  {project.beforeAfter.beforeImage ? (
                    <img
                      src={project.beforeAfter.beforeImage}
                      alt={t.portfolio.showcase.conceptStage}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#030407' }}
                    />
                  ) : (
                    <div className="ba-wireframe-grid" aria-hidden="true" />
                  )}
                  <div className="ba-label ba-label--left">
                    <span>{t.portfolio.showcase.conceptStage}</span>
                    <small>{project.beforeAfter.beforeSummary[lang]}</small>
                  </div>
                </div>

                <div className="ba-divider" style={{ left: `${sliderPos}%` }} aria-hidden="true">
                  <span className="ba-handle">⇄</span>
                </div>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label={t.portfolio.showcase.beforeAfterTitle}
                  className="ba-range"
                />
              </div>

              {/* Clean non-overlapping comparison summary on mobile */}
              <div className="ba-mobile-legend">
                <div className="ba-mobile-legend__item">
                  <span>{t.portfolio.showcase.conceptStage}</span>
                  <small>{project.beforeAfter.beforeSummary[lang]}</small>
                </div>
                <div className="ba-mobile-legend__item">
                  <span>{t.portfolio.showcase.finalStage}</span>
                  <small>{project.beforeAfter.afterSummary[lang]}</small>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Video Preview / Premium Visual Stage */}
        <section className="case-section">
          <div className="case-container">
            <h2 className="section-index case-h2-label">{t.portfolio.showcase.mediaTitle}</h2>
            <div className="case-video-slot">
              {project.videoUrl ? (
                <video
                  src={project.videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="case-video-player"
                />
              ) : (
                <div className="case-video-placeholder">
                  <ProjectVisual project={project} className="case-video-bg" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Process, Tools & Deliverables */}
        <section className="case-section">
          <div className="case-container case-details-grid">
            <div>
              <h2 className="section-index case-h2-label">{t.portfolio.showcase.processTitle}</h2>
              <div className="case-process-list">
                {project.processSteps.map((step) => (
                  <div key={step.num} className="case-process-item">
                    <span className="case-process-num">{step.num}</span>
                    <div>
                      <h3 className="case-process-title">{step.title[lang]}</h3>
                      <p className="case-process-detail">{step.detail[lang]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="case-tools-deliv">
              <div className="case-box">
                <div className="section-index">{t.portfolio.showcase.toolsTitle}</div>
                <p className="case-box-text">{project.approach[lang]}</p>
              </div>

              <div className="case-box">
                <div className="section-index">{t.portfolio.showcase.deliverablesTitle}</div>
                <ul className="case-deliverables-list">
                  {project.deliverablesList[lang].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Next Project + Start a Project CTA */}
        <section className="case-next-section">
          <div className="case-container case-next-card">
            <div className="case-next-left">
              <div className="section-index">{t.portfolio.showcase.nextProject}</div>
              <h2 className="case-next-title">{nextProject.title}</h2>
              <p className="case-next-desc">{nextProject.shortDesc[lang]}</p>
              <button
                type="button"
                className="mag-btn mag-btn--secondary"
                onClick={() => onOpenProject(nextProject.id)}
              >
                <span className="mag-btn__content">
                  <span>{nextProject.title} →</span>
                </span>
              </button>
            </div>

            <div className="case-next-right">
              <button
                type="button"
                className="mag-btn mag-btn--primary"
                onClick={() => onStartProject(project.projectTypeForInquiry)}
              >
                <span className="mag-btn__content">
                  <span className="mag-btn__dot" />
                  <span>{t.portfolio.showcase.startWithVatiloZ}</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
