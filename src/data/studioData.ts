import type { Language } from '../i18n/translations';
import { PORTFOLIO8_BASE_URL } from './portfolio8Data';

export type PortfolioCategoryId =
  | 'ai-cinema'
  | 'commercial-video'
  | 'ugc-social'
  | 'motion-design'
  | 'web-experiences'
  | '3d-cgi';

export type ProjectNature = 'concept' | 'speculative' | 'experiment' | 'conceptual_demo';

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  num: string;
  label: Record<Language, string>;
}

export interface GallerySlide {
  id: string;
  title: Record<Language, string>;
  caption: Record<Language, string>;
  theme: 'chrome' | 'cinema' | 'vertical' | 'motion' | 'web' | 'monolith';
  imageUrl?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  year: string;
  categoryId: PortfolioCategoryId;
  nature: ProjectNature;
  aspect: 'wide' | 'portrait' | 'square';
  /** Optional: drop an image in public/media/ and set '/media/your-image.jpg' */
  imageUrl?: string;
  /** Optional: drop an MP4 in public/media/ and set '/media/your-clip.mp4' */
  videoUrl?: string;
  visualTheme: 'chrome' | 'cinema' | 'vertical' | 'motion' | 'web' | 'monolith';
  projectTypeForInquiry: string;
  shortDesc: Record<Language, string>;
  concept: Record<Language, string>;
  objective: Record<Language, string>;
  contribution: Record<Language, string>;
  approach: Record<Language, string>;
  deliverable: Record<Language, string>;
  deliverablesList: Record<Language, string[]>;
  processSteps: Array<{
    num: string;
    title: Record<Language, string>;
    detail: Record<Language, string>;
  }>;
  gallery: GallerySlide[];
  hasBeforeAfter?: boolean;
  beforeAfter?: {
    beforeSummary: Record<Language, string>;
    afterSummary: Record<Language, string>;
    beforeImage?: string;
    afterImage?: string;
  };
}

/**
 * CENTRALIZED CONTACT & FORM CONFIGURATION
 * Configure VITE_CONTACT_FORM_ENDPOINT in .env (e.g. Formspree: https://formspree.io/f/xxxxxxxx)
 * or set formEndpoint directly below. Add your real WhatsApp link (https://wa.me/...) when ready.
 */
export const CONTACT_CONFIG = {
  formEndpoint: (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined) || '',
  email: 'hello@vatiloz.studio',
  instagramUrl: 'https://www.instagram.com/pablotineoz/',
  instagramHandle: '@pablotineoz',
  youtubeUrl: 'https://www.youtube.com/channel/UC4J69hcD2FFbBHp-cIU4DMQ',
  youtubeHandle: '@vatilozstudio',
  tiktokUrl: 'https://www.tiktok.com/@vatilozcreativestudio1',
  tiktokHandle: '@vatilozcreativestudio1',
  whatsappUrl: '',
  whatsappLabel: 'WhatsApp',
  budgetRanges: {
    en: ['Under $1,000', '$1,000 – $3,000', '$3,000 – $7,500', '$7,500+', 'To be discussed'],
    es: ['Menos de $1,000', '$1,000 – $3,000', '$3,000 – $7,500', '$7,500+', 'Por definir'],
  },
};

/**
 * CENTRALIZED SHOWREEL CONFIGURATION
 * Official YouTube Showreels (privacy-enhanced nocookie embeds).
 * Local MP4 master/optimized backups are preserved outside public/ in local-backups/showreel/.
 */
export const SHOWREEL_CONFIG = {
  youtubeIdByLang: {
    en: 'HGKVxQFFDac',
    es: 'd7E_GDIB8rk',
  } as Record<Language, string>,
  embedBaseUrl: 'https://www.youtube-nocookie.com/embed',
  posterUrl: '/media/showreel-poster.jpg',
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  { id: 'ai-cinema', num: '01', label: { en: 'AI CINEMA', es: 'CINE IA' } },
  { id: 'commercial-video', num: '02', label: { en: 'COMMERCIAL VIDEO', es: 'VIDEO COMERCIAL' } },
  { id: 'ugc-social', num: '03', label: { en: 'UGC & SOCIAL ADS', es: 'UGC Y ANUNCIOS' } },
  { id: 'motion-design', num: '04', label: { en: 'VIDEO EDITING & MOTION', es: 'EDICIÓN Y MOTION' } },
  { id: 'web-experiences', num: '05', label: { en: 'WEB & DIGITAL', es: 'WEB Y DIGITAL' } },
  { id: '3d-cgi', num: '06', label: { en: '3D / CGI / DIGITAL ART', es: '3D / CGI / ARTE' } },
];

export const FEATURED_PROJECT_IDS = [
  'luxury-product-campaign',
  'obsidian-horizon',
  'ugc-performance-lab',
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'luxury-product-campaign',
    title: 'LUXURY PRODUCT CAMPAIGN',
    year: '2026',
    categoryId: 'commercial-video',
    nature: 'conceptual_demo',
    aspect: 'square',
    visualTheme: 'chrome',
    imageUrl: 'https://pub-9deccd51777f4b00917abf89e9ae68a0.r2.dev/08-project-velocity.webp',
    videoUrl: 'https://pub-9deccd51777f4b00917abf89e9ae68a0.r2.dev/08-project-velocity.mp4',
    projectTypeForInquiry: 'AI Video',
    shortDesc: {
      en: 'Premium product advertising concept uniting CGI-inspired visuals, AI-generated creative variations, a campaign landing page, and short-form social ads.',
      es: 'Concepto publicitario de producto premium con visuales estilo CGI, variaciones creativas con IA, landing page de campaña y anuncios cortos.',
    },
    concept: {
      en: 'A flagship commercial campaign concept built around sculptural studio lighting, macro product reveals, and modular AI-assisted creative variations tailored for both hero spots and social feeds.',
      es: 'Concepto de campaña comercial construido alrededor de iluminación escultórica de estudio, planos macro de producto y variaciones modulares asistidas por IA.',
    },
    objective: {
      en: 'Demonstrate how VatiloZ bridges high-end commercial aesthetics with agile AI-assisted production for modern product launches.',
      es: 'Demostrar cómo VatiloZ une la estética comercial de alto nivel con producción ágil asistida por IA para lanzamientos.',
    },
    contribution: {
      en: 'Campaign art direction, AI scene generation, commercial editing, CGI-style compositing, and launch landing page.',
      es: 'Dirección de arte de campaña, generación de escenas con IA, edición comercial, composición estilo CGI y landing de lanzamiento.',
    },
    approach: {
      en: 'AI-assisted visual generation, macro lighting simulation, sound-driven cutdowns, web campaign framing.',
      es: 'Generación visual asistida por IA, simulación de iluminación macro, montaje guiado por sonido y landing web.',
    },
    deliverable: {
      en: 'Hero commercial spot concept, 3 AI visual variations, 9:16 social ads & campaign landing page.',
      es: 'Spot comercial principal conceptual, 3 variaciones visuales con IA, anuncios 9:16 y landing de campaña.',
    },
    deliverablesList: {
      en: [
        '16:9 flagship product storytelling cut',
        'AI-generated environment & lighting variations',
        '9:16 short-form social ad adaptations',
        'Dedicated product campaign landing page',
      ],
      es: [
        'Pieza principal 16:9 de storytelling de producto',
        'Variaciones de entorno e iluminación generadas con IA',
        'Adaptaciones verticales 9:16 para anuncios sociales',
        'Landing page dedicada para la campaña del producto',
      ],
    },
    processSteps: [
      {
        num: '01',
        title: { en: 'Visual Lookbook & Script', es: 'Lookbook Visual y Guion' },
        detail: {
          en: 'Defined metallic reflections, obsidian backdrop, and 3-beat product narrative.',
          es: 'Definición de reflejos metálicos, fondo oscuro y narrativa de producto en 3 actos.',
        },
      },
      {
        num: '02',
        title: { en: 'AI & CGI Variations', es: 'Variaciones IA y CGI' },
        detail: {
          en: 'Produced multiple atmospheric environments around a consistent hero silhouette.',
          es: 'Producción de múltiples entornos atmosféricos manteniendo una silueta consistente.',
        },
      },
      {
        num: '03',
        title: { en: 'Editorial Cut & Web Page', es: 'Montaje Editorial y Web' },
        detail: {
          en: 'Synced pacing to percussive sound design and packaged the campaign into a launch page.',
          es: 'Sincronización de cortes con diseño sonoro y empaquetado en página de lanzamiento.',
        },
      },
    ],
    gallery: [
      {
        id: 'lux-hero',
        title: { en: '01 / MACRO STUDIO PRODUCT FRAME', es: '01 / PLANO MACRO DE ESTUDIO' },
        caption: {
          en: 'Specular chrome rim highlights isolating the silhouette in deep shadow.',
          es: 'Reflejos especulares cromados aislando la silueta en sombra profunda.',
        },
        theme: 'chrome',
      },
      {
        id: 'lux-var',
        title: { en: '02 / AI ENVIRONMENT VARIATIONS', es: '02 / VARIACIONES DE ENTORNO CON IA' },
        caption: {
          en: 'Modular backdrop & lighting explorations for multi-channel ad testing.',
          es: 'Exploraciones modulares de fondo e iluminación para campañas multicanal.',
        },
        theme: 'cinema',
      },
      {
        id: 'lux-soc',
        title: { en: '03 / VERTICAL SOCIAL CUTDOWN', es: '03 / ADAPTACIÓN VERTICAL SOCIAL' },
        caption: {
          en: '9:16 framing engineered for immediate thumb-stop impact.',
          es: 'Encuadre 9:16 diseñado para impacto visual inmediato.',
        },
        theme: 'vertical',
      },
    ],
    hasBeforeAfter: true,
    beforeAfter: {
      beforeSummary: {
        en: 'Original 4-frame fashion lookbook reference.',
        es: 'Referencia original del collage de moda de 4 planos.',
      },
      afterSummary: {
        en: 'Final adapted lookbook with warm European street styling and cohesive lighting.',
        es: 'Lookbook final adaptado con locaciones europeas cálidas e iluminación cohesiva.',
      },
      beforeImage: '/concept-final/cf-01-before.webp',
      afterImage: '/concept-final/cf-01-after.webp',
    },
  },
  {
    id: 'ugc-performance-lab',
    title: 'UGC PERFORMANCE LAB',
    year: '2026',
    categoryId: 'ugc-social',
    nature: 'conceptual_demo',
    aspect: 'portrait',
    visualTheme: 'vertical',
    imageUrl: `${PORTFOLIO8_BASE_URL}/ugc-men/ugc-men-01.webp`,
    videoUrl: `${PORTFOLIO8_BASE_URL}/ugc-men/ugc-men-01.mp4`,
    projectTypeForInquiry: 'UGC / Social Ads',
    shortDesc: {
      en: 'Commercial advertising showcase featuring TikTok Shop-style product videos, scroll-stopping hooks, editing breakdowns, and modular creative variations.',
      es: 'Vitrina publicitaria comercial con videos estilo TikTok Shop, hooks de retención, desglose de edición y variaciones creativas modulares.',
    },
    concept: {
      en: 'A structured short-form creative system demonstrating how e-commerce and DTC brands can test multiple opening hooks, visual pacing beats, and product demonstrations without sacrificing visual polish.',
      es: 'Sistema creativo en formato corto que demuestra cómo marcas e-commerce pueden probar múltiples ganchos iniciales, ritmos de edición y demostraciones de producto con acabado profesional.',
    },
    objective: {
      en: 'Showcase VatiloZ’s capability to script, edit, and package high-clarity vertical social ads ready for TikTok Shop and Instagram Reels.',
      es: 'Mostrar la capacidad de VatiloZ para guionizar, editar y empaquetar anuncios verticales listos para TikTok Shop e Instagram Reels.',
    },
    contribution: {
      en: 'Hook scripting architecture, vertical editing & motion captions, AI-assisted B-roll, and modular A/B creative matrix.',
      es: 'Arquitectura de hooks, edición vertical y subtítulos en movimiento, B-roll asistido por IA y matriz modular A/B.',
    },
    approach: {
      en: '9:16 vertical storytelling, first-2-second visual hook engineering, kinetic captions, SFX punctuation.',
      es: 'Narrativa vertical 9:16, ingeniería visual de los primeros 2 segundos, tipografía cinética y diseño sonoro.',
    },
    deliverable: {
      en: 'Modular 9:16 ad showcase, hook variation breakdown & editing timeline templates.',
      es: 'Vitrina modular de anuncios 9:16, desglose de hooks y estructura de montaje.',
    },
    deliverablesList: {
      en: [
        '3 opening hook variations per core product angle',
        'TikTok Shop & Instagram Reels 9:16 master edits',
        'Kinetic caption & visual callout system',
        'Modular editing breakdown for rapid iteration',
      ],
      es: [
        '3 variaciones de hook inicial por ángulo de producto',
        'Másteres 9:16 optimizados para TikTok Shop e Instagram Reels',
        'Sistema de subtítulos cinéticos y callouts visuales',
        'Desglose modular de edición para iteración rápida',
      ],
    },
    processSteps: [
      {
        num: '01',
        title: { en: 'Hook Matrix Scripting', es: 'Matriz de Hooks' },
        detail: {
          en: 'Crafted distinct problem-agitation, visual-curiosity, and demo-first opening lines.',
          es: 'Creación de aperturas diferenciadas por curiosidad visual, problema y demostración.',
        },
      },
      {
        num: '02',
        title: { en: 'Rhythmic Vertical Edit', es: 'Edición Vertical Rítmica' },
        detail: {
          en: 'Cut tight 1.5–2.5s visual beats with clean product close-ups and kinetic text.',
          es: 'Cortes dinámicos de 1.5–2.5s con primeros planos de producto y texto cinético.',
        },
      },
      {
        num: '03',
        title: { en: 'Variation Packaging', es: 'Empaquetado de Variaciones' },
        detail: {
          en: 'Delivered swappable intros and CTAs so media buyers can test angles cleanly.',
          es: 'Entrega de intros y CTAs intercambiables para facilitar pruebas creativas.',
        },
      },
    ],
    gallery: [
      {
        id: 'ugc-hook',
        title: { en: '01 / SCROLL-STOPPING HOOK FRAME', es: '01 / FRAME DE HOOK INICIAL' },
        caption: {
          en: 'High-contrast 9:16 opening frame engineered for immediate visual clarity.',
          es: 'Frame de apertura 9:16 de alto contraste diseñado para claridad inmediata.',
        },
        theme: 'vertical',
        imageUrl: `${PORTFOLIO8_BASE_URL}/ugc-men/ugc-men-01.webp`,
      },
      {
        id: 'ugc-cut',
        title: { en: '02 / EDITING TIMELINE BREAKDOWN', es: '02 / DESGLOSE DE LÍNEA DE TIEMPO' },
        caption: {
          en: 'Multi-track cut rhythm combining A-roll, AI B-roll, captions, and SFX hits.',
          es: 'Ritmo multipista combinando A-roll, B-roll IA, subtítulos y golpes de SFX.',
        },
        theme: 'motion',
      },
      {
        id: 'ugc-var',
        title: { en: '03 / MODULAR AD VARIATIONS', es: '03 / VARIACIONES MODULARES' },
        caption: {
          en: 'Swappable hook + body + CTA architecture for multi-angle campaigns.',
          es: 'Arquitectura intercambiable de hook + cuerpo + CTA para campañas.',
        },
        theme: 'web',
      },
    ],
    hasBeforeAfter: true,
    beforeAfter: {
      beforeSummary: {
        en: 'Original reference slide before brand adaptation.',
        es: 'Referencia inicial antes de la adaptación de marca.',
      },
      afterSummary: {
        en: 'Final adapted carousel slide ready for social publishing.',
        es: 'Lámina final adaptada y lista para publicación en redes.',
      },
      beforeImage: '/concept-final/cf-02-before.webp',
      afterImage: '/concept-final/cf-02-after.webp',
    },
  },
  // Preserved Experimental & Speculative Concepts
  {
    id: 'aetheria-os',
    title: 'AETHERIA OS',
    year: '2026',
    categoryId: 'web-experiences',
    nature: 'concept',
    aspect: 'square',
    visualTheme: 'web',
    imageUrl: 'https://pub-9deccd51777f4b00917abf89e9ae68a0.r2.dev/07-sonar-feel-the-future.webp',
    videoUrl: 'https://pub-9deccd51777f4b00917abf89e9ae68a0.r2.dev/07-sonar-feel-the-future.mp4',
    projectTypeForInquiry: 'Web Design',
    shortDesc: {
      en: 'Interactive spatial operating system identity built with custom GLSL liquid-metal shaders and tactile micro-motion.',
      es: 'Identidad espacial de sistema operativo interactivo creada con shaders GLSL de metal líquido y micro-motion táctil.',
    },
    concept: {
      en: 'An exploratory spatial interface concept demonstrating how real-time WebGL shaders can elevate software branding into tactile digital art.',
      es: 'Concepto exploratorio de interfaz espacial que demuestra cómo shaders WebGL en tiempo real elevan una marca de software a arte digital táctil.',
    },
    objective: {
      en: 'Demonstrate how a flagship software brand can turn its landing experience into an unforgettable interactive product stage.',
      es: 'Demostrar cómo una marca de software puede convertir su web en un escenario interactivo inolvidable.',
    },
    contribution: {
      en: 'Creative direction, UI/UX architecture, custom Three.js shaders, and GSAP scroll choreography.',
      es: 'Dirección creativa, arquitectura UI/UX, shaders Three.js a medida y coreografía de scroll con GSAP.',
    },
    approach: {
      en: 'React, TypeScript, Three.js, GLSL, GSAP ScrollTrigger.',
      es: 'React, TypeScript, Three.js, GLSL, GSAP ScrollTrigger.',
    },
    deliverable: {
      en: 'Interactive 3D web prototype & brand design system.',
      es: 'Prototipo web 3D interactivo y sistema visual de marca.',
    },
    deliverablesList: {
      en: ['Spatial 3D web prototype', 'Custom GLSL liquid-metal shaders', 'Editorial motion system'],
      es: ['Prototipo web espacial 3D', 'Shaders GLSL de metal líquido', 'Sistema editorial de movimiento'],
    },
    processSteps: [
      {
        num: '01',
        title: { en: 'Shader Research', es: 'Investigación Shader' },
        detail: { en: 'Built custom Fresnel & liquid displacement passes.', es: 'Desarrollo de pases Fresnel y desplazamiento líquido.' },
      },
      {
        num: '02',
        title: { en: 'Spatial Interface', es: 'Interfaz Espacial' },
        detail: { en: 'Paired WebGL depth with crisp editorial typography.', es: 'Combinación de profundidad WebGL con tipografía editorial.' },
      },
    ],
    gallery: [
      {
        id: 'aeth-1',
        title: { en: '01 / SPATIAL SHELL', es: '01 / INTERFAZ ESPACIAL' },
        caption: { en: 'Glass and chrome OS surface study.', es: 'Estudio de superficie OS en cristal y cromo.' },
        theme: 'web',
      },
      {
        id: 'aeth-2',
        title: { en: '02 / CHROME SHADER', es: '02 / SHADER CROMADO' },
        caption: { en: 'Real-time Fresnel rim lighting.', es: 'Iluminación de borde Fresnel en tiempo real.' },
        theme: 'chrome',
      },
    ],
  },
  {
    id: 'obsidian-horizon',
    title: 'OBSIDIAN HORIZON',
    year: '2026',
    categoryId: 'ai-cinema',
    nature: 'speculative',
    aspect: 'square',
    visualTheme: 'cinema',
    imageUrl: `${PORTFOLIO8_BASE_URL}/motivational/motivational-01.webp`,
    videoUrl: `${PORTFOLIO8_BASE_URL}/motivational/motivational-01.mp4`,
    projectTypeForInquiry: 'AI Video',
    shortDesc: {
      en: 'Speculative AI-cinema brand film combining synthetic environments, atmospheric sound design, and editorial pacing.',
      es: 'Pieza especulativa de cine con IA que combina entornos sintéticos, diseño sonoro atmosférico y ritmo editorial.',
    },
    concept: {
      en: 'A speculative AI film demonstrating atmospheric worldbuilding and consistent dark-cinema color grading.',
      es: 'Pieza especulativa de cine IA que demuestra creación de mundos atmosféricos y etalonaje oscuro consistente.',
    },
    objective: {
      en: 'Showcase how AI cinema enables ambitious visual worlds and luxury brand storytelling without traditional location limits.',
      es: 'Mostrar cómo el cine con IA permite crear mundos visuales ambiciosos y narrativa de marca sin límites de locación.',
    },
    contribution: {
      en: 'Concept scripting, AI scene direction, visual consistency, color grading, and sound mixing.',
      es: 'Guion conceptual, dirección de escenas con IA, consistencia visual, etalonaje y mezcla sonora.',
    },
    approach: {
      en: 'Generative AI video pipeline, frame-accurate editing, cinematic LUT grading.',
      es: 'Pipeline generativo de video con IA, montaje preciso y etalonaje cinematográfico.',
    },
    deliverable: {
      en: '45-second 16:9 concept film & social cutdowns.',
      es: 'Film conceptual de 45s en 16:9 y adaptaciones para redes.',
    },
    deliverablesList: {
      en: ['45s 16:9 AI concept film', 'Cinematic color grade', 'Social cutdowns'],
      es: ['Film conceptual IA de 45s 16:9', 'Etalonaje cinematográfico', 'Adaptaciones para redes'],
    },
    processSteps: [
      {
        num: '01',
        title: { en: 'Scene Direction', es: 'Dirección de Escenas' },
        detail: { en: 'Generated cohesive dark-architecture plates and camera sweeps.', es: 'Generación de planos arquitectónicos oscuros y movimientos de cámara.' },
      },
    ],
    gallery: [
      {
        id: 'oh-1',
        title: { en: '01 / SYNTHETIC CINEMA FRAME', es: '01 / FRAME DE CINE SINTÉTICO' },
        caption: { en: 'Anamorphic framing in deep obsidian atmosphere.', es: 'Encuadre anamórfico en atmósfera oscura.' },
        theme: 'cinema',
      },
    ],
  },
];
