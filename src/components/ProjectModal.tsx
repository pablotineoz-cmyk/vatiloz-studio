import { useEffect } from 'react';
import { PORTFOLIO_CATEGORIES, type PortfolioProject } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onStartSimilar: (projectType: string) => void;
}

export function ProjectModal({ project, onClose, onStartSimilar }: ProjectModalProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const category = PORTFOLIO_CATEGORIES.find((c) => c.id === project.categoryId);
  const natureLabel =
    project.nature === 'concept'
      ? t.portfolio.badgeConcept
      : project.nature === 'speculative'
      ? t.portfolio.badgeSpeculative
      : t.portfolio.badgeExperiment;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-meta">
            <span className="modal-cat">
              {category ? `${category.num} // ${category.label[lang]}` : ''}
            </span>
            <span className="nature-badge">{natureLabel}</span>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            {t.portfolio.closeModal} ✕
          </button>
        </div>

        <div className="modal-visual-wrap">
          <ProjectVisual project={project} className="modal-visual" />
        </div>

        <div className="modal-body">
          <div className="modal-title-row">
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
            <span className="modal-year">{project.year}</span>
          </div>
          <p className="modal-lead">{project.shortDesc[lang]}</p>

          <div className="modal-specs-grid">
            <div className="modal-spec">
              <div className="modal-spec__label">{t.portfolio.objective}</div>
              <p className="modal-spec__text">{project.objective[lang]}</p>
            </div>
            <div className="modal-spec">
              <div className="modal-spec__label">{t.portfolio.contribution}</div>
              <p className="modal-spec__text">{project.contribution[lang]}</p>
            </div>
            <div className="modal-spec">
              <div className="modal-spec__label">{t.portfolio.approach}</div>
              <p className="modal-spec__text">{project.approach[lang]}</p>
            </div>
            <div className="modal-spec">
              <div className="modal-spec__label">{t.portfolio.deliverable}</div>
              <p className="modal-spec__text">{project.deliverable[lang]}</p>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="mag-btn mag-btn--primary"
              onClick={() => {
                onClose();
                onStartSimilar(project.projectTypeForInquiry);
              }}
            >
              <span className="mag-btn__content">
                <span className="mag-btn__dot" />
                <span>{t.portfolio.ctaWithSimilar}</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
