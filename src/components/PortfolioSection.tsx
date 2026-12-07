import { useState } from 'react';
import {
  FEATURED_PROJECT_IDS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategoryId,
  type PortfolioProject,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ProjectVisual } from './ProjectVisual';

interface PortfolioSectionProps {
  onOpenProject: (projectId: string) => void;
  onEnterUniverse?: () => void;
}

export function PortfolioSection({ onOpenProject, onEnterUniverse }: PortfolioSectionProps) {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | PortfolioCategoryId>('all');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const featuredSet = new Set<string>(FEATURED_PROJECT_IDS);

  const visibleProjects =
    activeCategory === 'all'
      ? showAllProjects
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((p) => featuredSet.has(p.id))
      : PORTFOLIO_PROJECTS.filter((p) => p.categoryId === activeCategory);

  const getNatureBadge = (nature: PortfolioProject['nature']) => {
    if (nature === 'conceptual_demo') return t.portfolio.badgeConceptualDemo;
    if (nature === 'concept') return t.portfolio.badgeConcept;
    if (nature === 'speculative') return t.portfolio.badgeSpeculative;
    return t.portfolio.badgeExperiment;
  };

  return (
    <section id="work" className="portfolio-section">
      <div className="portfolio-column">
        <div className="section-header">
          <div>
            <div className="section-index">{t.portfolio.index}</div>
            <h2 className="section-title">{t.portfolio.title}</h2>
            <p className="section-lead">{t.portfolio.subtitle}</p>
          </div>
          {onEnterUniverse && (
            <button type="button" className="nav-universe-btn" onClick={onEnterUniverse}>
              <span className="nav-universe-dot" aria-hidden="true" />
              <span>{t.nav.universe}</span>
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="portfolio-filters" role="tablist" aria-label="Portfolio categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`filter-pill ${activeCategory === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            {t.portfolio.allFilter}
          </button>
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-pill ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.num}</span> — <span>{cat.label[lang]}</span>
            </button>
          ))}
        </div>

        {/* Portfolio Grid with Varied Aspect Ratios */}
        <div className="works-grid">
          {visibleProjects.map((project, idx) => {
            const cat = PORTFOLIO_CATEGORIES.find((c) => c.id === project.categoryId);
            const isExtraCard = activeCategory === 'all' && showAllProjects && !featuredSet.has(project.id);
            return (
              <a
                key={project.id}
                href={`#project/${project.id}`}
                className={`work-card work-card--${project.aspect} ${isExtraCard ? 'work-card--reveal' : ''}`}
                style={isExtraCard ? { animationDelay: `${Math.max(0, idx - 3) * 60}ms` } : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(project.id);
                }}
              >
                <div className={`work-card__media work-card__media--${project.aspect}`}>
                  <ProjectVisual project={project} />
                  <div className="work-card__media-overlay">
                    <span className="nature-badge">{getNatureBadge(project.nature)}</span>
                    <span className="work-card__inspect">{t.portfolio.viewCase} →</span>
                  </div>
                </div>

                <div className="work-card__body">
                  <div className="work-card__top">
                    <span className="work-card__tag">
                      {cat ? `${cat.num} // ${cat.label[lang]}` : ''}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="work-card__title">{project.title}</h3>
                  <p className="work-card__desc">{project.shortDesc[lang]}</p>
                </div>
              </a>
            );
          })}
        </div>

        {activeCategory === 'all' && PORTFOLIO_PROJECTS.length > FEATURED_PROJECT_IDS.length && (
          <div className="portfolio-expand-bar">
            <button
              type="button"
              className="mag-btn mag-btn--secondary portfolio-expand-btn"
              aria-expanded={showAllProjects}
              onClick={() => setShowAllProjects((prev) => !prev)}
            >
              <span className="mag-btn__content">
                <span className="mag-btn__dot" />
                <span>
                  {showAllProjects
                    ? t.portfolio.showLess
                    : `${t.portfolio.exploreAll} (${PORTFOLIO_PROJECTS.length})`}
                </span>
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
