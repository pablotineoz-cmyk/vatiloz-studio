import { getR2PosterUrl } from './r2PortfolioData';

export type DigitalProjectNature =
  | 'real_collaborative'
  | 'own_product'
  | 'web_concept';

export interface DigitalProjectImage {
  src: string;
  label: { en: string; es: string };
}

export interface DigitalProject {
  id: string;
  title: string;
  year: string;
  category: { en: string; es: string };
  nature: DigitalProjectNature;
  coverImage: string;
  gallery?: DigitalProjectImage[];
  whatItIs: { en: string; es: string };
  needSolved: { en: string; es: string };
  contribution: { en: string; es: string };
  outcome: { en: string; es: string };
  proofLabel: { en: string; es: string };
  techStack: string[];
  externalUrl?: string;
  internalHash?: string;
  ctaLabel?: { en: string; es: string };
  featuredPriority?: boolean;
}

export const DIGITAL_PROJECTS: DigitalProject[] = [
  {
    id: 'ttshop-ai-pro',
    title: 'TTShop AI Pro',
    year: '2026',
    category: { en: 'SaaS Platform · AI & UI/UX', es: 'Plataforma SaaS · IA y UI/UX' },
    nature: 'real_collaborative',
    featuredPriority: true,
    coverImage: '/digital/ttshop-hero.webp',
    gallery: [
      { src: '/digital/ttshop-hero.webp', label: { en: 'Platform Home', es: 'Portada' } },
      { src: '/digital/ttshop-features.webp', label: { en: 'Video Tools & Replicator', es: 'Generador y Replicador' } },
      { src: '/digital/ttshop-ecosystem.webp', label: { en: 'AI Assistant & Community', es: 'Asistente IA y Comunidad' } },
    ],
    whatItIs: {
      en: 'Collaborative AI platform for TikTok Shop creators covering Spain and the US (EN/ES): video generation, viral video replication, scripts, carousels, product catalog and private community.',
      es: 'Plataforma colaborativa con IA para creadores de TikTok Shop en España y EE. UU. (ES/EN): generación de vídeos, replicador de ideas virales, guiones, carruseles, catálogo y comunidad privada.',
    },
    needSolved: {
      en: 'Centralizes product research, AI content production and repeatable publishing workflows for creators in a single workspace.',
      es: 'Centraliza la organización de productos, la producción de contenido con IA y un flujo claro de publicación en un solo entorno.',
    },
    contribution: {
      en: 'Collaborative creation from day zero: initial concept, product objectives, platform structure, creative proposals, UX feedback and iterative refinement through meetings and reviews. (Development and engineering carried out collaboratively with the team.)',
      es: 'Creación y evolución colaborativa desde cero: conceptualización inicial, definición de objetivos, estructura de la plataforma, propuestas creativas y mejoras iterativas mediante reuniones y revisiones. (El desarrollo técnico se ejecutó en colaboración con el equipo.)',
    },
    outcome: {
      en: 'Live production web platform offering structured video tools, AI assistant, product inventory and private creator community.',
      es: 'Plataforma web activa en producción con generador y replicador de vídeo, asistente IA, inventario personal y comunidad privada.',
    },
    proofLabel: {
      en: 'Live platform screenshots + public site link',
      es: 'Capturas reales de la plataforma + enlace público activo',
    },
    techStack: ['SaaS Product Strategy', 'UI/UX Structure', 'AI Workflows', 'Bilingual EN/ES'],
    externalUrl: 'https://ttshopaiproapp.com/#home',
    ctaLabel: { en: 'VISIT LIVE PLATFORM', es: 'VER PLATAFORMA ACTIVA' },
  },
  {
    id: 'el-mandaito',
    title: 'El Mandaíto',
    year: '2026',
    category: { en: 'Web App · Visual Showcase', es: 'Web App · Presentación Visual' },
    nature: 'own_product',
    coverImage: getR2PosterUrl('04-el-mandaito-landing-16x9'),
    whatItIs: {
      en: 'Grocery price-comparison and shopping assistant web app (own product project, shown visually only to keep live backend data private).',
      es: 'Aplicación web de comparación de precios y compra inteligente (proyecto propio mostrado visualmente para proteger datos reales del backend).',
    },
    needSolved: {
      en: 'Helps households spot price differences on everyday essentials quickly from mobile or desktop.',
      es: 'Ayuda a detectar diferencias de precio en productos básicos de forma rápida desde móvil o escritorio.',
    },
    contribution: {
      en: 'Product concept, visual identity, interface design, launch videos and commercial positioning.',
      es: 'Concepto de producto, identidad visual, diseño de interfaz, vídeos de lanzamiento y posicionamiento comercial.',
    },
    outcome: {
      en: 'Working web application plus 3 commercial video assets available in the Video Reels archive.',
      es: 'Aplicación funcional y 3 piezas de vídeo comerciales disponibles en la galería de Reels.',
    },
    proofLabel: {
      en: 'Commercial demo video in R2 archive',
      es: 'Vídeo demo comercial en la galería R2',
    },
    techStack: ['HTML5 / CSS3 / JS', 'Supabase', 'Commercial Video'],
    internalHash: '#video-archive',
    ctaLabel: { en: 'WATCH DEMO IN REELS', es: 'VER DEMO EN REELS' },
  },
  {
    id: 'apex-motor-club',
    title: 'Apex Motor Club',
    year: '2026',
    category: { en: '3D Web Experience · Concept', es: 'Experiencia Web 3D · Concepto' },
    nature: 'web_concept',
    coverImage: '/digital/apex-motor-club.webp',
    whatItIs: {
      en: 'Luxury automotive club landing page concept featuring interactive WebGL 3D and scroll choreography.',
      es: 'Landing page conceptual para club automotriz de lujo con WebGL 3D interactivo y coreografía de scroll.',
    },
    needSolved: {
      en: 'Demonstrates high-end interactive storytelling for automotive and luxury brands.',
      es: 'Demuestra narrativa digital de alto impacto para marcas automotrices y de lujo.',
    },
    contribution: {
      en: 'Art direction, layout design, 3D scene integration and responsive frontend prototype.',
      es: 'Dirección de arte, diseño editorial, integración 3D y prototipo frontend responsive.',
    },
    outcome: {
      en: 'Validated production build ready for future standalone demo hosting (not commercialized).',
      es: 'Build local validado listo para futura demo independiente (concepto no comercializado).',
    },
    proofLabel: { en: 'Real project render + verified local build', es: 'Render real del proyecto + build local verificado' },
    techStack: ['React 19', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind v4'],
    externalUrl: '/demos/apex-motor-club/index.html',
    ctaLabel: { en: 'OPEN LANDING PAGE', es: 'ABRIR LANDING PAGE' },
  },
  {
    id: 'project-obscura',
    title: 'Project Obscura',
    year: '2026',
    category: { en: 'Spatial Web · 3D Concept', es: 'Web Espacial · Concepto 3D' },
    nature: 'web_concept',
    coverImage: '/digital/project-obscura.webp',
    whatItIs: {
      en: 'Architectural and spatial showcase web concept combining WebGL lighting with minimalist typography.',
      es: 'Concepto web de arquitectura y diseño espacial que combina iluminación WebGL y tipografía minimalista.',
    },
    needSolved: {
      en: 'Frames architectural concepts as immersive digital experiences instead of static brochures.',
      es: 'Presenta conceptos arquitectónicos como experiencias digitales inmersivas en lugar de folletos estáticos.',
    },
    contribution: {
      en: 'Concept direction, visual system, 3D staging and responsive interactive implementation.',
      es: 'Dirección conceptual, sistema visual, puesta en escena 3D e implementación interactiva responsive.',
    },
    outcome: {
      en: 'Validated static production build ready for standalone preview.',
      es: 'Build estático validado listo para previsualización independiente.',
    },
    proofLabel: { en: 'Real project render + verified local build', es: 'Render real del proyecto + build local verificado' },
    techStack: ['React 19', 'TypeScript', 'Three.js', 'GSAP'],
    externalUrl: '/demos/project-obscura/index.html',
    ctaLabel: { en: 'OPEN LANDING PAGE', es: 'ABRIR LANDING PAGE' },
  },
  {
    id: 'north-estates',
    title: 'Nørth Estates',
    year: '2026',
    category: { en: 'Luxury Real Estate · Concept', es: 'Inmobiliaria de Lujo · Concepto' },
    nature: 'web_concept',
    coverImage: '/digital/north-estates.webp',
    whatItIs: {
      en: 'Editorial luxury real-estate website concept built for clarity, imagery and smooth GSAP motion.',
      es: 'Concepto web editorial para inmobiliaria de lujo centrado en fotografía, claridad y animaciones GSAP.',
    },
    needSolved: {
      en: 'Shows how high-ticket property showcases can convert without heavy 3D overhead.',
      es: 'Muestra cómo presentar propiedades de alto valor con fluidez y sin carga 3D pesada.',
    },
    contribution: {
      en: 'Visual identity, property grid UX, editorial copy layout and responsive frontend build.',
      es: 'Identidad visual, UX de catálogo, maquetación editorial y build frontend responsive.',
    },
    outcome: {
      en: 'Validated responsive frontend prototype ready for future demo hosting.',
      es: 'Prototipo frontend responsive validado y listo para futura demo.',
    },
    proofLabel: { en: 'Real project hero + verified local build', es: 'Imagen real del proyecto + build local verificado' },
    techStack: ['React 19', 'TypeScript', 'Tailwind v4', 'GSAP'],
    externalUrl: '/demos/north-estates/index.html',
    ctaLabel: { en: 'OPEN LANDING PAGE', es: 'ABRIR LANDING PAGE' },
  },
  {
    id: 'azure-sanctuary',
    title: 'Azure Sanctuary',
    year: '2026',
    category: { en: 'Hospitality Web · Concept', es: 'Hotelería de Lujo · Concepto' },
    nature: 'web_concept',
    coverImage: '/digital/azure-sanctuary.webp',
    whatItIs: {
      en: 'Coastal luxury resort landing page concept focused on atmosphere, photography and booking clarity.',
      es: 'Landing page conceptual para resort costero de lujo enfocada en atmósfera, fotografía y claridad.',
    },
    needSolved: {
      en: 'Communicates destination value quickly for hospitality and travel brands.',
      es: 'Comunica rápidamente el valor del destino para marcas de hotelería y viajes.',
    },
    contribution: {
      en: 'Visual curation, responsive modular CSS architecture and editorial presentation.',
      es: 'Curaduría visual, arquitectura CSS modular responsive y presentación editorial.',
    },
    outcome: {
      en: 'Clean static build verified locally with zero backend dependencies.',
      es: 'Build estático limpio verificado localmente sin dependencias de backend.',
    },
    proofLabel: { en: 'Real project photography + verified local build', es: 'Fotografía real del proyecto + build local verificado' },
    techStack: ['React 19', 'TypeScript', 'Modular CSS'],
    externalUrl: '/demos/azure-sanctuary/index.html',
    ctaLabel: { en: 'OPEN LANDING PAGE', es: 'ABRIR LANDING PAGE' },
  },
];
