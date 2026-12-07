import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  PORTFOLIO_PROJECTS,
  UNIVERSE_PORTALS,
  type PortfolioProject,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { useStudioCapabilities } from '../hooks/useStudioCapabilities';
import { ProjectVisual } from './ProjectVisual';

const DigitalUniverseScene = lazy(() => import('../three/DigitalUniverseScene'));

interface DigitalUniverseViewProps {
  onExit: () => void;
  onOpenProject: (projectId: string) => void;
  onCommissionDiscipline: (projectType: string) => void;
}

export function DigitalUniverseView({
  onExit,
  onOpenProject,
  onCommissionDiscipline,
}: DigitalUniverseViewProps) {
  const { lang, setLang, t } = useLanguage();
  const { webglSupported, isMobile, prefersReducedMotion, dpr, isPageVisible } =
    useStudioCapabilities();

  const [introDone, setIntroDone] = useState<boolean>(prefersReducedMotion);
  const [sceneReady, setSceneReady] = useState<boolean>(!webglSupported);
  const [activeExhibit, setActiveExhibit] = useState<number | null>(null);

  const introRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  // Pair each of the 5 spatial portals with its flagship project
  const exhibits = useMemo(() => {
    return UNIVERSE_PORTALS.map((portal, idx) => {
      const project =
        PORTFOLIO_PROJECTS.find((p) => p.id === portal.projectId) ?? PORTFOLIO_PROJECTS[0];
      return { idx, category: portal, project };
    });
  }, []);

  // Cinematic Introduction: Black screen -> electric-blue line -> architectural portal expansion
  useEffect(() => {
    if (prefersReducedMotion || introDone) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setIntroDone(true),
      });

      tl.fromTo(
        lineRef.current,
        { scaleX: 0, opacity: 0.4 },
        { scaleX: 1, opacity: 1, duration: 0.85, ease: 'power3.inOut' }
      )
        .fromTo(
          portalRef.current,
          { scaleY: 0.01, opacity: 0.9 },
          { scaleY: 1, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.15'
        )
        .fromTo(
          titleRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' },
          '-=0.45'
        )
        .to(introRef.current, {
          opacity: 0,
          duration: 0.65,
          delay: 0.35,
          ease: 'power2.inOut',
        });
    }, introRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, introDone]);

  // Pointer parallax
  useEffect(() => {
    if (prefersReducedMotion || isMobile) return;
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion, isMobile]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeExhibit !== null) setActiveExhibit(null);
        else onExit();
      } else if (e.key === 'ArrowRight') {
        setActiveExhibit((prev) => (prev === null ? 0 : (prev + 1) % exhibits.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveExhibit((prev) =>
          prev === null ? exhibits.length - 1 : (prev - 1 + exhibits.length) % exhibits.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeExhibit, exhibits.length, onExit]);

  const currentExhibit = activeExhibit !== null ? exhibits[activeExhibit] : null;

  const getNatureBadge = (nature: PortfolioProject['nature']) => {
    if (nature === 'conceptual_demo') return t.portfolio.badgeConceptualDemo;
    if (nature === 'concept') return t.portfolio.badgeConcept;
    if (nature === 'speculative') return t.portfolio.badgeSpeculative;
    return t.portfolio.badgeExperiment;
  };

  return (
    <div className="universe-shell" role="region" aria-label={t.universe.title}>
      {/* 3D Architectural Museum Canvas or Fallback */}
      {webglSupported ? (
        <div className="universe-canvas-wrap">
          <Suspense fallback={null}>
            <DigitalUniverseScene
              dpr={dpr}
              isMobile={isMobile}
              prefersReducedMotion={prefersReducedMotion}
              isPageVisible={isPageVisible}
              activeExhibit={activeExhibit}
              onSelectExhibit={(idx) => setActiveExhibit(idx)}
              pointerRef={pointerRef}
              onReady={() => setSceneReady(true)}
            />
          </Suspense>
          {!sceneReady && introDone && (
            <div className="universe-loading-indicator" role="status">
              {lang === 'es' ? 'INICIALIZANDO ESCENA 3D...' : 'INITIALIZING 3D SPACE...'}
            </div>
          )}
        </div>
      ) : (
        <div className="universe-fallback" aria-hidden="true">
          <div className="universe-fallback__arch" />
          <p className="universe-fallback__msg">{t.universe.webglUnavailable}</p>
        </div>
      )}

      {/* Top Museum HUD Bar */}
      <header className="universe-topbar">
        <button type="button" className="universe-back-btn" onClick={onExit}>
          {t.universe.returnToStudio}
        </button>

        <div className="universe-brand-center">
          <h1 className="universe-brand-title">{t.universe.title}</h1>
          <span className="universe-brand-sub">{t.universe.subtitle}</span>
        </div>

        <div className="universe-top-right">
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
            className={`universe-overview-btn ${activeExhibit === null ? 'is-active' : ''}`}
            onClick={() => setActiveExhibit(null)}
          >
            {t.universe.overview}
          </button>
        </div>
      </header>

      {/* Active Exhibit Info Panel (or Overview Hint) */}
      <div className="universe-hud-stage">
        {currentExhibit ? (
          <aside className="universe-exhibit-card" aria-live="polite">
            <div className="universe-exhibit-card__top">
              <span className="universe-exhibit-num">
                {t.universe.exhibitLabel} // {currentExhibit.category.num}
              </span>
              <span className="nature-badge">
                {getNatureBadge(currentExhibit.project.nature)}
              </span>
            </div>

            <div className="universe-exhibit-cat">
              {currentExhibit.category.label[lang]}
            </div>
            <div className="universe-exhibit-preview">
              <ProjectVisual project={currentExhibit.project} />
            </div>
            <h2 className="universe-exhibit-title">{currentExhibit.project.title}</h2>
            <p className="universe-exhibit-desc">
              {currentExhibit.project.shortDesc[lang]}
            </p>

            <div className="universe-exhibit-actions">
              <button
                type="button"
                className="mag-btn mag-btn--primary"
                onClick={() => onOpenProject(currentExhibit.project.id)}
              >
                <span className="mag-btn__content">
                  <span className="mag-btn__dot" />
                  <span>{t.universe.openCase}</span>
                </span>
              </button>
              <button
                type="button"
                className="mag-btn mag-btn--secondary"
                onClick={() =>
                  onCommissionDiscipline(currentExhibit.project.projectTypeForInquiry)
                }
              >
                <span className="mag-btn__content">
                  <span>{t.universe.commission}</span>
                </span>
              </button>
            </div>
          </aside>
        ) : (
          <div className="universe-overview-hint">{t.universe.selectHint}</div>
        )}
      </div>

      {/* Bottom Architectural Exhibit Navigation Rail */}
      <nav className="universe-bottom-rail" aria-label="Digital Universe Exhibits">
        <button
          type="button"
          className="rail-arrow-btn"
          onClick={() =>
            setActiveExhibit((prev) =>
              prev === null ? exhibits.length - 1 : (prev - 1 + exhibits.length) % exhibits.length
            )
          }
        >
          ← {t.universe.prev}
        </button>

        <div className="rail-exhibits">
          {exhibits.map((item) => (
            <button
              key={item.category.id}
              type="button"
              className={`rail-item ${activeExhibit === item.idx ? 'is-active' : ''}`}
              onClick={() => setActiveExhibit(item.idx)}
            >
              <span className="rail-item__num">{item.category.num}</span>
              <span className="rail-item__label">{item.category.label[lang]}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="rail-arrow-btn"
          onClick={() =>
            setActiveExhibit((prev) => (prev === null ? 0 : (prev + 1) % exhibits.length))
          }
        >
          {t.universe.next} →
        </button>
      </nav>

      {/* Cinematic Intro Overlay */}
      {!introDone && (
        <div ref={introRef} className="universe-intro" aria-hidden="true">
          <div ref={portalRef} className="universe-intro__portal">
            <div ref={lineRef} className="universe-intro__line" />
          </div>
          <div ref={titleRef} className="universe-intro__title">
            {t.universe.title}
          </div>
          <button
            type="button"
            className="universe-intro__skip"
            onClick={() => setIntroDone(true)}
          >
            {t.universe.skipIntro}
          </button>
        </div>
      )}
    </div>
  );
}
