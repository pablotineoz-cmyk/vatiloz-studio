import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { useStudioCapabilities } from './hooks/useStudioCapabilities';
import { MagneticButton } from './components/MagneticButton';
import { WebGLFallback } from './components/WebGLFallback';
import { Navbar } from './components/Navbar';
import { ShowreelSection } from './components/ShowreelSection';
import { ProfessionalProfileSection } from './components/ProfessionalProfileSection';
import { PortfolioSection } from './components/PortfolioSection';
import { VideoReelSection } from './components/VideoReelSection';
import { DigitalExperiencesSection } from './components/DigitalExperiencesSection';
import { PortfolioEightCategoriesSection } from './components/PortfolioEightCategoriesSection';
import { MotionAndConceptSection } from './components/MotionAndConceptSection';
import { CreativeDesignGallerySection } from './components/CreativeDesignGallerySection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessAndLabSection } from './components/ProcessAndLabSection';
import { AboutAgencyTrustSection } from './components/AboutAgencyTrustSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectCaseStudyPage } from './components/ProjectCaseStudyPage';
import { TTShopCaseStudyPage } from './components/TTShopCaseStudyPage';
import { PORTFOLIO_PROJECTS } from './data/studioData';

gsap.registerPlugin(ScrollTrigger);

const VatiloZScene = lazy(() => import('./three/VatiloZScene'));

function StudioExperience() {
  const { t } = useLanguage();
  const { webglSupported, isMobile, prefersReducedMotion, dpr, isPageVisible } =
    useStudioCapabilities();

  const [sceneReady, setSceneReady] = useState(true);
  const [preselectedProjectType, setPreselectedProjectType] = useState('');
  const [preselectedPackage, setPreselectedPackage] = useState('');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return window.location.hash.startsWith('#project/')
      ? window.location.hash.replace('#project/', '')
      : null;
  });
  const canvasStageRef = useRef<HTMLDivElement>(null);

  const openProjectPage = (projectId: string) => {
    setActiveProjectId(projectId);
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', `#project/${projectId}`);
    }
  };

  const closeProjectPage = () => {
    setActiveProjectId(null);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '#work');
      setTimeout(() => {
        document.getElementById('work')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }, 40);
    }
  };

  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash;
      setActiveProjectId(h.startsWith('#project/') ? h.replace('#project/', '') : null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const mainRef = useRef<HTMLDivElement>(null);

  const navigateToInquiryWithType = (projectType: string, packageTitle = '') => {
    setPreselectedProjectType(projectType);
    if (packageTitle) {
      setPreselectedPackage(packageTitle);
    }
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  // Normalized pointer tracking for subtle 3D parallax
  useEffect(() => {
    if (prefersReducedMotion || isMobile) return;

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [prefersReducedMotion, isMobile]);

  // Deterministic, zero-lag scroll progress (0 = Hero, 1 = Showreel/Work+)
  useEffect(() => {
    const updateScroll = () => {
      const targetEl = document.getElementById('showreel') ?? document.getElementById('work');
      const targetDist = targetEl ? Math.max(300, targetEl.offsetTop * 0.85) : window.innerHeight * 0.85;
      const progress = Math.min(1, Math.max(0, window.scrollY / targetDist));
      scrollProgressRef.current = progress;

      if (canvasStageRef.current) {
        const pastShowreel = window.scrollY / Math.max(1, window.innerHeight * 1.4);
        const stageOpacity = Math.max(0.12, 1 - pastShowreel * 0.88);
        canvasStageRef.current.style.opacity = String(stageOpacity);
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  // GSAP Hero reveal + subtle section entrance animations (non-blocking)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from('.hero-reveal', {
          y: 34,
          opacity: 0,
          duration: 1.0,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.from('.process-step', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#process',
            start: 'top 80%',
            once: true,
          },
        });
      }
    }, mainRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const activeProject = activeProjectId
    ? PORTFOLIO_PROJECTS.find((p) => p.id === activeProjectId) ?? null
    : null;

  if (activeProjectId === 'ttshop-ai-pro') {
    return (
      <TTShopCaseStudyPage
        onBackToDigital={() => {
          setActiveProjectId(null);
          if (typeof window !== 'undefined') {
            window.history.replaceState(null, '', '#digital-experiences');
            setTimeout(() => {
              document
                .getElementById('digital-experiences')
                ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }, 40);
          }
        }}
      />
    );
  }

  if (activeProject) {
    return (
      <ProjectCaseStudyPage
        project={activeProject}
        onBackToWork={closeProjectPage}
        onOpenProject={openProjectPage}
        onStartProject={(projectType) => {
          setActiveProjectId(null);
          if (typeof window !== 'undefined') {
            window.history.replaceState(null, '', '#contact');
          }
          setTimeout(() => navigateToInquiryWithType(projectType), 60);
        }}
      />
    );
  }

  return (
    <div ref={mainRef} className="studio-root">
      <div className="studio-backdrop" aria-hidden="true" />
      <div className="studio-grid-lines" aria-hidden="true" />

      {webglSupported ? (
        <div
          ref={canvasStageRef}
          className={`canvas-stage ${sceneReady ? 'is-ready' : ''}`}
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <VatiloZScene
              dpr={dpr}
              isMobile={isMobile}
              prefersReducedMotion={prefersReducedMotion}
              isPageVisible={isPageVisible}
              scrollProgressRef={scrollProgressRef}
              pointerRef={pointerRef}
              onReady={() => setSceneReady(true)}
            />
          </Suspense>
        </div>
      ) : (
        <WebGLFallback />
      )}

      <Navbar />

      <main className="studio-main">
        {/* 01 // HERO */}
        <section id="hero" className="hero-section">
          <div className="hero-content">
            <div className="micro-eyebrow hero-reveal">{t.hero.eyebrow}</div>

            <h1 className="hero-headline">
              <span className="hero-line">
                <span className="hero-line-inner hero-reveal">{t.hero.line1}</span>
              </span>
              <span className="hero-line">
                <span className="hero-line-inner hero-reveal">{t.hero.line2}</span>
              </span>
              <span className="hero-line">
                <span className="hero-line-inner hero-reveal hero-accent">{t.hero.line3}</span>
              </span>
            </h1>

            <p className="hero-disciplines hero-reveal">{t.hero.disciplines}</p>

            <p className="hero-subcopy hero-reveal">{t.hero.subcopy}</p>

            <div className="hero-actions hero-reveal">
              <MagneticButton
                variant="primary"
                href="#contact"
                reducedMotion={prefersReducedMotion}
              >
                {t.hero.ctaPrimary}
              </MagneticButton>
              <MagneticButton
                variant="secondary"
                href="#showreel"
                reducedMotion={prefersReducedMotion}
              >
                {t.hero.ctaSecondary}
              </MagneticButton>
            </div>
          </div>

          <div className="hero-footer-bar" aria-hidden="true">
            <div className="telemetry-block">
              <span>{t.hero.telemetryLeft}</span>
              <span>
                {t.hero.telemetryEngine}: {webglSupported ? 'WEBGL2_PBR_CHROME' : 'SVG_STUDIO_FALLBACK'}
              </span>
            </div>

            <div className="scroll-indicator">
              <span>{t.hero.scroll}</span>
              <span className="scroll-line" />
            </div>
          </div>
        </section>

        {/* 02 // SHOWREEL */}
        <ShowreelSection reducedMotion={prefersReducedMotion} />

        {/* 02B // PROFESSIONAL PROFILE — CREATIVE TECHNOLOGIST (HIRE ME / WORK WITH VATILOZ) */}
        <ProfessionalProfileSection
          onHireMe={() => navigateToInquiryWithType('Job Opportunity')}
          onStartProject={() => navigateToInquiryWithType('Freelance Project')}
        />

        {/* 03 // PORTFOLIO (FEATURED WORK + CASE STUDY ROUTES) */}
        <PortfolioSection onOpenProject={openProjectPage} />

        {/* 04 // R2 VIDEO REELS & CUTS (25 VIDEOS + WEBP POSTERS) */}
        <VideoReelSection />

        {/* 05 // UNIFIED 8-CATEGORY REAL PORTFOLIO SHOWCASE */}
        <PortfolioEightCategoriesSection />

        {/* 06 // MOTION & VIDEO PREVIEW + 07 // CONCEPT TO FINAL */}
        <MotionAndConceptSection />

        {/* 08 // CREATIVE DESIGN VISUAL GALLERY (COMPACT 6 FEATURED / 15 EXPANDABLE) */}
        <CreativeDesignGallerySection />

        {/* 09 // DIGITAL EXPERIENCES & CASE STUDIES */}
        <DigitalExperiencesSection />

        {/* 10 // COMMERCIAL PROCESS */}
        <ProcessAndLabSection />

        {/* 11 // ABOUT + 11B // AGENCY + 11C // TRUST PILLARS */}
        <AboutAgencyTrustSection
          onPartnerClick={() => navigateToInquiryWithType('Agency Partnership')}
        />

        {/* 12 // FAQ */}
        <FaqSection />

        {/* 13 // SERVICES + 13B // SOLUTIONS & PACKAGES (immediately before Contact) */}
        <ServicesSection
          onSelectService={navigateToInquiryWithType}
          onSelectPackage={(packageTitle, projectType) =>
            navigateToInquiryWithType(projectType, packageTitle)
          }
        />

        {/* 14 // CLIENT CONVERSION & CONTACT FORM */}
        <ContactSection
          preselectedProjectType={preselectedProjectType}
          preselectedPackage={preselectedPackage}
        />

        {/* FOOTER */}
        <Footer />
      </main>
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <StudioExperience />
    </LanguageProvider>
  );
}

export default App;
