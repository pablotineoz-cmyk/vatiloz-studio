import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/ttshopCaseStudy.css';

interface TTShopCaseStudyPageProps {
  onBackToDigital: () => void;
}

const LIVE_URL = 'https://ttshopaiproapp.com/#home';

const SCREENSHOTS = [
  {
    id: 'home',
    src: '/digital/ttshop-hero.webp',
    tab: { en: 'Platform Home', es: 'Portada de la Plataforma' },
    caption: {
      en: 'Public landing page presenting the platform positioning across Spain and the United States in English and Spanish.',
      es: 'Portada pública que presenta la propuesta de valor para España y Estados Unidos en español e inglés.',
    },
  },
  {
    id: 'tools',
    src: '/digital/ttshop-features.webp',
    tab: { en: 'Video Generator & Replicator', es: 'Generador y Replicador' },
    caption: {
      en: 'Verified production modules: Video Generator (Men/Women Fashion, POV, General), Personal Brand mode and Video Replicator.',
      es: 'Módulos verificados: Generador de vídeos (Moda Hombre/Mujer, POV, General), Marca Personal y Replicador de vídeo.',
    },
  },
  {
    id: 'ecosystem',
    src: '/digital/ttshop-ecosystem.webp',
    tab: { en: 'AI Assistant & Community', es: 'Asistente IA y Comunidad' },
    caption: {
      en: 'AI Assistant hub, format previews, organized product reference catalog and private creator community chat.',
      es: 'Centro de Asistente IA, previsualización de formatos, catálogo de productos organizado y chat privado de la comunidad.',
    },
  },
] as const;

export function TTShopCaseStudyPage({ onBackToDigital }: TTShopCaseStudyPageProps) {
  const { lang, setLang } = useLanguage();
  const [activeShot, setActiveShot] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const ctx = gsap.context(() => {
      gsap.from('.ttcs-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const copy = {
    en: {
      back: '← BACK TO PORTFOLIO',
      eyebrow: 'DIGITAL PRODUCT / COLLABORATIVE DEVELOPMENT',
      heroLead:
        'A collaborative AI platform built for TikTok Shop creators in Spain and the United States—bringing video generation, viral video replication, scripts, carousels, product catalogs and a private community into one structured workspace.',
      visitLive: 'VISIT TTSHOP AI PRO ↗',
      exploreProduct: 'EXPLORE MODULES ↓',
      pills: ['Real Collaborative Project', 'Bilingual ES / EN', 'Spain & US Market', 'Live Web Platform'],
      visionIdx: '01 // THE VISION',
      visionTitle: 'One focused workspace instead of scattered tools',
      visionLead:
        'Creators producing TikTok Shop content often juggle disconnected references, script drafts, editing tools and product folders. TTShop AI Pro was conceived to unify that creative workflow into a clear, repeatable system.',
      visionCards: [
        {
          num: '01',
          title: 'The Need',
          text: 'Simplify how creators discover formats, organize product references and prepare consistent short-form content.',
        },
        {
          num: '02',
          title: 'The Goal',
          text: 'Build a structured, easy-to-navigate platform supporting both Spanish- and English-speaking TikTok Shop creators.',
        },
        {
          num: '03',
          title: 'The Concept',
          text: 'Combine AI-assisted production tools, format previews, an organized product catalog and a connected private community.',
        },
      ],
      contribIdx: '02 // MY CONTRIBUTION',
      contribTitle: 'Integral participation from day zero',
      contribLead:
        'My role spanned the creative and strategic evolution of the product from its earliest ideas through its current live form—working closely alongside the team in continuous review cycles.',
      contribCards: [
        {
          num: '01',
          title: 'Initial Ideation',
          text: 'Participated in shaping the original vision, core opportunities and creator-centered direction of the platform.',
        },
        {
          num: '02',
          title: 'Concept Definition',
          text: 'Helped define how video workflows, product organization and community support should come together as one product.',
        },
        {
          num: '03',
          title: 'Creative & Strategic Input',
          text: 'Contributed ongoing creative proposals, format organization ideas and practical improvements focused on real creator usability.',
        },
        {
          num: '04',
          title: 'Structure & Architecture',
          text: 'Collaborated in organizing sections, content modes and user journeys so creators could navigate tools clearly.',
        },
        {
          num: '05',
          title: 'Meetings & Reviews',
          text: 'Took active part in planning sessions, product reviews and feedback rounds to refine each iteration.',
        },
        {
          num: '06',
          title: 'Continuous Evolution',
          text: 'Supported progressive adjustments and enhancements as the platform grew around real workflow needs.',
        },
      ],
      contribNote:
        'Collaboration note: TTShop AI Pro is a team effort. Technical engineering and implementation were developed collaboratively with the rest of the team—this case study documents my strategic, creative and structural contribution honestly without claiming exclusive ownership of others’ work.',
      evoIdx: '03 // THE EVOLUTION',
      evoTitle: 'Progressive refinement into a live platform',
      evoLead:
        'Rather than a single static deliverable, the platform evolved step by step through structured discussions, review sessions and iterative improvements.',
      evoSteps: [
        { phase: 'STAGE 01', title: 'Concept & Objectives', text: 'Clarifying the creator problem, target markets (ES/US) and the core value proposition.' },
        { phase: 'STAGE 02', title: 'Module Structure', text: 'Organizing generators, replication workflows, previews, catalog folders and community chat.' },
        { phase: 'STAGE 03', title: 'Iterative Refinement', text: 'Review meetings, UX adjustments and creative proposals improving clarity and flow.' },
        { phase: 'STAGE 04', title: 'Active Production Platform', text: 'Live web experience accessible publicly at ttshopaiproapp.com with real creator modules.' },
      ],
      prodIdx: '04 // THE PRODUCT',
      prodTitle: 'Authentic views of the live platform',
      prodLead:
        'Every screenshot and capability listed below is verified directly against the real TTShop AI Pro platform.',
      features: [
        { num: '01', title: 'Video Generator', text: 'Formats organized by category: Men’s Fashion, Women’s Fashion, POV niches and General niche.' },
        { num: '02', title: 'Personal Brand Mode', text: 'Structured formats designed to keep a consistent recurring character across content.' },
        { num: '03', title: 'Video Replicator', text: 'Import a TikTok/Instagram link or upload a reference clip (up to 1m30s) plus product images.' },
        { num: '04', title: 'AI Assistant Hub', text: 'Central entry point for videos, replicator, carousels, script generator and script reviewer.' },
        { num: '05', title: 'Product Catalog & Previews', text: 'Preview formats before generating and access organized product reference folders ready to download.' },
        { num: '06', title: 'Connected Community', text: 'Private general chat allowing creators to share feedback, ask questions and collaborate.' },
      ],
      refIdx: '05 // FINAL REFLECTION',
      refTitle: 'Turning an idea into a structured digital product',
      refText:
        'TTShop AI Pro reflects the real value of sustained collaborative creation. Moving from initial conversations to a functioning, well-structured platform requires clarity of vision, honest iteration, active listening and a constant focus on what actually helps creators work better.',
      refCtaLive: 'OPEN TTSHOP AI PRO ↗',
      refCtaBack: '← RETURN TO DIGITAL EXPERIENCES',
    },
    es: {
      back: '← VOLVER AL PORTFOLIO',
      eyebrow: 'DIGITAL PRODUCT / COLLABORATIVE DEVELOPMENT',
      heroLead:
        'Una plataforma colaborativa con inteligencia artificial para creadores de TikTok Shop en España y Estados Unidos: reúne generación de vídeos, replicador de ideas virales, guiones, carruseles, catálogo de productos y comunidad privada en un solo entorno.',
      visitLive: 'VISITAR TTSHOP AI PRO ↗',
      exploreProduct: 'VER MÓDULOS ↓',
      pills: ['Proyecto Colaborativo Real', 'Bilingüe ES / EN', 'España y EE. UU.', 'Plataforma Web Activa'],
      visionIdx: '01 // LA VISIÓN',
      visionTitle: 'Un entorno estructurado en lugar de herramientas dispersas',
      visionLead:
        'Los creadores de TikTok Shop suelen repartir referencias, guiones, edición y productos entre múltiples herramientas. TTShop AI Pro nació para unificar ese proceso en un flujo de trabajo claro y repetible.',
      visionCards: [
        {
          num: '01',
          title: 'La Necesidad',
          text: 'Simplificar la forma en que los creadores exploran formatos, organizan referencias de producto y preparan contenido vertical.',
        },
        {
          num: '02',
          title: 'El Objetivo',
          text: 'Construir una plataforma ordenada y fácil de usar para creadores de habla hispana e inglesa en TikTok Shop.',
        },
        {
          num: '03',
          title: 'El Concepto',
          text: 'Unir herramientas con IA, previsualización de formatos, catálogo organizado y una comunidad privada conectada.',
        },
      ],
      contribIdx: '02 // MI CONTRIBUCIÓN',
      contribTitle: 'Participación integral desde el inicio',
      contribLead:
        'Mi participación abarcó la evolución creativa y estratégica del producto desde las ideas iniciales hasta su versión actual, trabajando junto al equipo en ciclos continuos de revisión y mejora.',
      contribCards: [
        {
          num: '01',
          title: 'Ideas Iniciales',
          text: 'Participación en la conceptualización inicial, definición del enfoque y orientación centrada en el creador.',
        },
        {
          num: '02',
          title: 'Definición del Concepto',
          text: 'Contribución a definir cómo se integran los flujos de vídeo, la organización de productos y la comunidad.',
        },
        {
          num: '03',
          title: 'Dirección Creativa y Estratégica',
          text: 'Aportaciones constantes de propuestas creativas, organización de formatos y mejoras pensadas para la usabilidad real.',
        },
        {
          num: '04',
          title: 'Estructura y Organización',
          text: 'Colaboración en la organización de secciones, modalidades de contenido y recorridos claros dentro de la plataforma.',
        },
        {
          num: '05',
          title: 'Reuniones y Revisiones',
          text: 'Participación activa en reuniones de seguimiento, revisiones funcionales y rondas de ajuste en cada iteración.',
        },
        {
          num: '06',
          title: 'Evolución Continua',
          text: 'Acompañamiento en mejoras progresivas a medida que la plataforma se adaptaba a las necesidades reales del proyecto.',
        },
      ],
      contribNote:
        'Nota de colaboración: TTShop AI Pro es un trabajo en equipo. El desarrollo técnico e ingeniería se ejecutaron en colaboración con el resto de colaboradores; este caso documenta de forma honesta mi contribución estratégica, creativa y estructural.',
      evoIdx: '03 // LA EVOLUCIÓN',
      evoTitle: 'Desarrollo progresivo hasta plataforma activa',
      evoLead:
        'Más que una entrega estática puntual, el producto evolucionó paso a paso mediante definiciones claras, reuniones de revisión y ajustes iterativos.',
      evoSteps: [
        { phase: 'ETAPA 01', title: 'Concepto y Objetivos', text: 'Definición del problema del creador, mercados objetivo (ES/EE. UU.) y propuesta central.' },
        { phase: 'ETAPA 02', title: 'Estructura de Módulos', text: 'Organización de generadores, replicador, previsualizaciones, catálogo y comunidad.' },
        { phase: 'ETAPA 03', title: 'Refinamiento Iterativo', text: 'Reuniones de revisión, ajustes de UX y propuestas creativas para mejorar claridad y flujo.' },
        { phase: 'ETAPA 04', title: 'Plataforma en Producción', text: 'Experiencia web pública y activa en ttshopaiproapp.com con módulos reales para creadores.' },
      ],
      prodIdx: '04 // EL PRODUCTO',
      prodTitle: 'Vistas auténticas de la plataforma real',
      prodLead:
        'Cada captura y funcionalidad mostrada a continuación ha sido verificada directamente en la plataforma real TTShop AI Pro.',
      features: [
        { num: '01', title: 'Generador de Vídeos', text: 'Formatos organizados por categoría: Moda Hombre, Moda Mujer, Nichos POV y Nicho General.' },
        { num: '02', title: 'Modo Marca Personal', text: 'Formatos estructurados para mantener un personaje constante y reconocible.' },
        { num: '03', title: 'Replicador de Vídeo', text: 'Importa enlaces de TikTok/Instagram o sube un vídeo de referencia (máx. 1m30s) junto a imágenes de producto.' },
        { num: '04', title: 'Asistente IA', text: 'Centro unificado con generador y replicador de vídeo, carruseles, generador y revisor de guiones.' },
        { num: '05', title: 'Catálogo y Previsualización', text: 'Previsualiza estilos antes de generar y accede a carpetas de productos listas para descargar.' },
        { num: '06', title: 'Comunidad Conectada', text: 'Chat general privado donde los creadores comparten dudas, avances y feedback directo.' },
      ],
      refIdx: '05 // REFLEXIÓN FINAL',
      refTitle: 'Transformar una idea en un producto digital estructurado',
      refText:
        'TTShop AI Pro demuestra el valor real del trabajo colaborativo sostenido. Pasar de una idea inicial a una plataforma funcional y estructurada exige claridad de visión, iteración honesta, escucha activa y foco constante en lo que realmente ayuda al creador.',
      refCtaLive: 'ABRIR TTSHOP AI PRO ↗',
      refCtaBack: '← VOLVER A EXPERIENCIAS DIGITALES',
    },
  }[lang];

  const currentShot = SCREENSHOTS[activeShot] ?? SCREENSHOTS[0];

  return (
    <div ref={pageRef} className="ttcs-page">
      <header className="ttcs-topbar">
        <button type="button" className="ttcs-back-btn" onClick={onBackToDigital}>
          {copy.back}
        </button>
        <div className="ttcs-topbar-right">
          <div className="ttcs-lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={`ttcs-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`ttcs-lang-btn ${lang === 'es' ? 'is-active' : ''}`}
              onClick={() => setLang('es')}
            >
              ES
            </button>
          </div>
        </div>
      </header>

      <main className="ttcs-inner">
        {/* 1. HERO */}
        <section className="ttcs-hero">
          <div className="ttcs-reveal">
            <div className="ttcs-eyebrow">{copy.eyebrow}</div>
            <h1 className="ttcs-hero-title">TTShop AI Pro</h1>
            <p className="ttcs-hero-lead">{copy.heroLead}</p>
            <div className="ttcs-hero-meta">
              {copy.pills.map((pill) => (
                <span key={pill} className="ttcs-pill">
                  {pill}
                </span>
              ))}
            </div>
            <div className="ttcs-hero-actions">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ttcs-btn-primary"
              >
                {copy.visitLive}
              </a>
              <a href="#ttcs-product" className="ttcs-btn-secondary">
                {copy.exploreProduct}
              </a>
            </div>
          </div>

          <div className="ttcs-hero-visual ttcs-reveal">
            <img
              src="/digital/ttshop-hero.webp"
              alt="TTShop AI Pro — Platform Home"
              className="ttcs-hero-img"
              loading="eager"
            />
          </div>
        </section>

        {/* 2. THE VISION */}
        <section className="ttcs-section ttcs-reveal">
          <div className="ttcs-sec-index">{copy.visionIdx}</div>
          <h2 className="ttcs-sec-title">{copy.visionTitle}</h2>
          <p className="ttcs-sec-lead">{copy.visionLead}</p>
          <div className="ttcs-vision-grid">
            {copy.visionCards.map((c) => (
              <article key={c.num} className="ttcs-card">
                <div className="ttcs-card-num">{c.num}</div>
                <h3 className="ttcs-card-title">{c.title}</h3>
                <p className="ttcs-card-text">{c.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. MY CONTRIBUTION */}
        <section className="ttcs-section ttcs-reveal">
          <div className="ttcs-sec-index">{copy.contribIdx}</div>
          <h2 className="ttcs-sec-title">{copy.contribTitle}</h2>
          <p className="ttcs-sec-lead">{copy.contribLead}</p>
          <div className="ttcs-contrib-grid">
            {copy.contribCards.map((c) => (
              <article key={c.num} className="ttcs-card">
                <div className="ttcs-card-num">{c.num}</div>
                <h3 className="ttcs-card-title">{c.title}</h3>
                <p className="ttcs-card-text">{c.text}</p>
              </article>
            ))}
          </div>
          <div className="ttcs-note">{copy.contribNote}</div>
        </section>

        {/* 4. THE EVOLUTION */}
        <section className="ttcs-section ttcs-reveal">
          <div className="ttcs-sec-index">{copy.evoIdx}</div>
          <h2 className="ttcs-sec-title">{copy.evoTitle}</h2>
          <p className="ttcs-sec-lead">{copy.evoLead}</p>
          <div className="ttcs-evo-grid">
            {copy.evoSteps.map((step) => (
              <article key={step.phase} className="ttcs-evo-step">
                <div className="ttcs-evo-phase">{step.phase}</div>
                <h3 className="ttcs-card-title">{step.title}</h3>
                <p className="ttcs-card-text">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 5. THE PRODUCT */}
        <section id="ttcs-product" className="ttcs-section ttcs-reveal">
          <div className="ttcs-sec-index">{copy.prodIdx}</div>
          <h2 className="ttcs-sec-title">{copy.prodTitle}</h2>
          <p className="ttcs-sec-lead">{copy.prodLead}</p>

          <div className="ttcs-tabs" role="tablist" aria-label="TTShop AI Pro Screenshots">
            {SCREENSHOTS.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                role="tab"
                aria-selected={idx === activeShot}
                className={`ttcs-tab ${idx === activeShot ? 'is-active' : ''}`}
                onClick={() => setActiveShot(idx)}
              >
                {shot.tab[lang]}
              </button>
            ))}
          </div>

          <div className="ttcs-showcase-frame">
            <img
              src={currentShot.src}
              alt={currentShot.tab[lang]}
              className="ttcs-showcase-img"
              loading="lazy"
            />
            <div className="ttcs-showcase-caption">{currentShot.caption[lang]}</div>
          </div>

          <div className="ttcs-features-grid">
            {copy.features.map((f) => (
              <article key={f.num} className="ttcs-card">
                <div className="ttcs-card-num">{f.num}</div>
                <h3 className="ttcs-card-title">{f.title}</h3>
                <p className="ttcs-card-text">{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 6. FINAL REFLECTION */}
        <section className="ttcs-section ttcs-reveal">
          <div className="ttcs-reflection">
            <div className="ttcs-sec-index">{copy.refIdx}</div>
            <h2 className="ttcs-sec-title">{copy.refTitle}</h2>
            <p className="ttcs-reflection-text">{copy.refText}</p>
            <div className="ttcs-hero-actions">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ttcs-btn-primary"
              >
                {copy.refCtaLive}
              </a>
              <button type="button" className="ttcs-btn-secondary" onClick={onBackToDigital}>
                {copy.refCtaBack}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
