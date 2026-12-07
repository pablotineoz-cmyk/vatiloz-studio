import type { Language } from '../i18n/translations';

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

export interface UniversePortal {
  num: string;
  id: string;
  label: Record<Language, string>;
  projectId: string;
}

export const UNIVERSE_PORTALS: UniversePortal[] = [
  { num: '01', id: 'ai-film', label: { en: 'AI FILM', es: 'CINE IA' }, projectId: 'obsidian-horizon' },
  {
    num: '02',
    id: 'creative-ads',
    label: { en: 'CREATIVE ADS', es: 'ANUNCIOS CREATIVOS' },
    projectId: 'luxury-product-campaign',
  },
  { num: '03', id: '3d-cgi', label: { en: '3D & CGI', es: '3D Y CGI' }, projectId: 'obsidian-residence' },
  {
    num: '04',
    id: 'web-experiences',
    label: { en: 'WEB EXPERIENCES', es: 'EXPERIENCIAS WEB' },
    projectId: 'nexora-ai',
  },
  {
    num: '05',
    id: 'social-content',
    label: { en: 'SOCIAL CONTENT', es: 'CONTENIDO SOCIAL' },
    projectId: 'ugc-performance-lab',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  { id: 'ai-cinema', num: '01', label: { en: 'AI CINEMA', es: 'CINE IA' } },
  { id: 'commercial-video', num: '02', label: { en: 'COMMERCIAL VIDEO', es: 'VIDEO COMERCIAL' } },
  { id: 'ugc-social', num: '03', label: { en: 'UGC & SOCIAL ADS', es: 'UGC Y ANUNCIOS' } },
  { id: 'motion-design', num: '04', label: { en: 'VIDEO EDITING & MOTION', es: 'EDICIÓN Y MOTION' } },
  { id: 'web-experiences', num: '05', label: { en: 'WEB & DIGITAL', es: 'WEB Y DIGITAL' } },
  { id: '3d-cgi', num: '06', label: { en: '3D / CGI / DIGITAL ART', es: '3D / CGI / ARTE' } },
];

export const FEATURED_PROJECT_IDS = [
  'obsidian-residence',
  'nexora-ai',
  'luxury-product-campaign',
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'obsidian-residence',
    title: 'OBSIDIAN RESIDENCE',
    year: '2026',
    categoryId: '3d-cgi',
    nature: 'conceptual_demo',
    aspect: 'wide',
    visualTheme: 'monolith',
    projectTypeForInquiry: '3D / CGI',
    shortDesc: {
      en: 'Futuristic luxury architectural concept featuring cinematic 3D renders, material exploration, interior and exterior scenes, and a bespoke presentation site.',
      es: 'Concepto arquitectónico futurista de lujo con renders 3D cinematográficos, exploración de materiales, escenas interiores y exteriores y sitio web de presentación.',
    },
    concept: {
      en: 'An architectural monolith carved from dark basalt, brushed titanium, and warm recessed light—designed to demonstrate how real-estate and architecture brands can present unbuilt properties as emotional digital experiences.',
      es: 'Un monolito arquitectónico esculpido en basalto oscuro, titanio cepillado y luz cálida empotrada—diseñado para demostrar cómo marcas inmobiliarias y arquitectónicas pueden presentar propiedades como experiencias digitales.',
    },
    objective: {
      en: 'Combine photorealistic architectural storytelling, tactile material studies, and an editorial web showcase into one cohesive launch system.',
      es: 'Combinar narrativa arquitectónica, estudios táctiles de materiales y una web editorial en un único sistema de lanzamiento.',
    },
    contribution: {
      en: '3D architectural art direction, lighting & material studies, camera choreography, and interactive web presentation.',
      es: 'Dirección de arte arquitectónica 3D, estudios de iluminación y materiales, coreografía de cámara y presentación web interactiva.',
    },
    approach: {
      en: 'Blender / Cinema 4D lighting principles, Three.js spatial staging, GSAP editorial transitions, React + TypeScript.',
      es: 'Principios de iluminación Blender / Cinema 4D, puesta en escena espacial en Three.js, transiciones GSAP, React + TypeScript.',
    },
    deliverable: {
      en: 'Architectural 3D render suite, material study gallery, teaser film concept, and interactive launch website.',
      es: 'Suite de renders arquitectónicos 3D, galería de materiales, teaser conceptual y sitio web interactivo.',
    },
    deliverablesList: {
      en: [
        'Exterior & interior 3D architectural scenes',
        'Basalt, smoked glass & brushed chrome material exploration',
        'Interactive architectural storytelling web experience',
        'Cinematic camera flythrough teaser slot',
      ],
      es: [
        'Escenas arquitectónicas 3D exteriores e interiores',
        'Exploración de materiales en basalto, vidrio ahumado y cromo',
        'Experiencia web interactiva de narrativa arquitectónica',
        'Slot de teaser cinematográfico de recorrido de cámara',
      ],
    },
    processSteps: [
      {
        num: '01',
        title: { en: 'Architectural Massing', es: 'Volumetría Arquitectónica' },
        detail: {
          en: 'Blocked monumental cantilever volumes and sightlines against a nocturnal horizon.',
          es: 'Bloqueo de volúmenes en voladizo y líneas visuales frente a un horizonte nocturno.',
        },
      },
      {
        num: '02',
        title: { en: 'Material & Lighting Pass', es: 'Materiales e Iluminación' },
        detail: {
          en: 'Balanced dark volcanic stone against reflective water planes and subtle electric-blue rim accents.',
          es: 'Equilibrio entre piedra volcánica oscura, láminas de agua reflectantes y acentos en azul eléctrico.',
        },
      },
      {
        num: '03',
        title: { en: 'Editorial Web Framing', es: 'Encuadre Web Editorial' },
        detail: {
          en: 'Built a calm, high-contrast presentation interface tailored to luxury buyers.',
          es: 'Construcción de una interfaz de alto contraste pensada para compradores exigentes.',
        },
      },
    ],
    gallery: [
      {
        id: 'obs-ext',
        title: { en: '01 / NOCTURNAL EXTERIOR MONOLITH', es: '01 / MONOLITO EXTERIOR NOCTURNO' },
        caption: {
          en: 'Cantilevered obsidian volume hovering above a dark reflecting pool.',
          es: 'Volumen de obsidiana en voladizo suspendido sobre un espejo de agua oscuro.',
        },
        theme: 'monolith',
      },
      {
        id: 'obs-int',
        title: { en: '02 / DOUBLE-HEIGHT ATRIUM', es: '02 / ATRIO DE DOBLE ALTURA' },
        caption: {
          en: 'Minimalist interior study with architectural light slits and chrome detailing.',
          es: 'Estudio interior minimalista con ranuras de luz arquitectónica y detalles cromados.',
        },
        theme: 'cinema',
      },
      {
        id: 'obs-mat',
        title: { en: '03 / MATERIAL EXPLORATION', es: '03 / EXPLORACIÓN DE MATERIALES' },
        caption: {
          en: 'Close-range PBR surface study: honed basalt, smoked glass, and brushed titanium.',
          es: 'Estudio PBR cercano: basalto mate, cristal ahumado y titanio cepillado.',
        },
        theme: 'chrome',
      },
      {
        id: 'obs-web',
        title: { en: '04 / DIGITAL PRESENTATION SITE', es: '04 / SITIO WEB DE PRESENTACIÓN' },
        caption: {
          en: 'Interactive property showcase designed for private client walkthroughs.',
          es: 'Presentación digital interactiva diseñada para recorridos privados.',
        },
        theme: 'web',
      },
    ],
    hasBeforeAfter: true,
    beforeAfter: {
      beforeSummary: {
        en: 'Raw architectural massing wireframe & spatial proportion grid.',
        es: 'Wireframe inicial de volumetría arquitectónica y retícula espacial.',
      },
      afterSummary: {
        en: 'Full nocturnal PBR lighting, reflective surfaces & editorial web framing.',
        es: 'Iluminación PBR nocturna completa, superficies reflectantes y acabado editorial.',
      },
    },
  },
  {
    id: 'nexora-ai',
    title: 'NEXORA AI',
    year: '2026',
    categoryId: 'web-experiences',
    nature: 'conceptual_demo',
    aspect: 'wide',
    visualTheme: 'web',
    projectTypeForInquiry: 'Web Design',
    shortDesc: {
      en: 'Fictional AI technology startup featuring a premium landing page, animated hero, interactive dashboard prototype, and responsive product UI.',
      es: 'Startup ficticia de tecnología IA con landing page premium, hero animado, prototipo de dashboard interactivo y diseño UI/UX responsivo.',
    },
    concept: {
      en: 'Designed to show how an ambitious AI SaaS product can command authority on day one—pairing a dark glassmorphic interface with clear product storytelling instead of generic startup templates.',
      es: 'Diseñado para mostrar cómo un producto SaaS de IA puede proyectar autoridad desde el primer segundo, combinando interfaz oscura de precisión con narrativa clara.',
    },
    objective: {
      en: 'Translate complex AI workflow capabilities into a fast, intuitive landing experience and interactive workspace prototype.',
      es: 'Traducir capacidades complejas de IA en una landing page rápida e intuitiva junto a un prototipo interactivo de producto.',
    },
    contribution: {
      en: 'Brand UI direction, animated hero architecture, interactive dashboard prototype, and responsive frontend engineering.',
      es: 'Dirección visual UI, arquitectura de hero animado, prototipo interactivo de dashboard e ingeniería frontend responsiva.',
    },
    approach: {
      en: 'React, TypeScript, GSAP motion choreography, modular design tokens, responsive CSS grid.',
      es: 'React, TypeScript, coreografía de movimiento con GSAP, tokens modulares y grid responsivo.',
    },
    deliverable: {
      en: 'Flagship SaaS landing page, interactive dashboard prototype & component system.',
      es: 'Landing page principal SaaS, prototipo de dashboard interactivo y sistema de componentes.',
    },
    deliverablesList: {
      en: [
        'Animated product hero & conversion-focused landing page',
        'Interactive AI workspace dashboard prototype',
        'Feature demonstration modules & pricing architecture',
        'Responsive desktop, tablet & mobile UI system',
      ],
      es: [
        'Hero de producto animado y landing page orientada a conversión',
        'Prototipo interactivo de dashboard de trabajo con IA',
        'Módulos de demostración de funciones y estructura comercial',
        'Sistema UI responsivo para escritorio, tablet y móvil',
      ],
    },
    processSteps: [
      {
        num: '01',
        title: { en: 'Product Positioning', es: 'Posicionamiento de Producto' },
        detail: {
          en: 'Structured the headline hierarchy, value proposition, and conversion path.',
          es: 'Estructuración de jerarquía de titulares, propuesta de valor y ruta de conversión.',
        },
      },
      {
        num: '02',
        title: { en: 'Dashboard Prototyping', es: 'Prototipado de Dashboard' },
        detail: {
          en: 'Designed live-feeling prompt pipelines, telemetry panels, and keyboard-first controls.',
          es: 'Diseño de paneles de telemetría, pipelines de prompts y controles rápidos.',
        },
      },
      {
        num: '03',
        title: { en: 'Motion & Responsiveness', es: 'Motion y Adaptación' },
        detail: {
          en: 'Added restrained micro-interactions and tested fluid breakpoints across viewports.',
          es: 'Microinteracciones cuidadas y validación fluida en todos los tamaños de pantalla.',
        },
      },
    ],
    gallery: [
      {
        id: 'nex-hero',
        title: { en: '01 / ANIMATED PRODUCT HERO', es: '01 / HERO DE PRODUCTO ANIMADO' },
        caption: {
          en: 'High-contrast above-the-fold composition with electric-blue focal accents.',
          es: 'Composición inicial de alto contraste con acentos focales en azul eléctrico.',
        },
        theme: 'web',
      },
      {
        id: 'nex-dash',
        title: { en: '02 / INTERACTIVE DASHBOARD PROTOTYPE', es: '02 / PROTOTIPO DE DASHBOARD' },
        caption: {
          en: 'Modular node workspace and real-time status panels.',
          es: 'Espacio de trabajo modular por nodos y paneles de estado en tiempo real.',
        },
        theme: 'motion',
      },
      {
        id: 'nex-mob',
        title: { en: '03 / RESPONSIVE MOBILE UI', es: '03 / INTERFAZ MÓVIL RESPONSIVA' },
        caption: {
          en: 'Touch-friendly navigation and streamlined mobile feature cards.',
          es: 'Navegación táctil y tarjetas de producto adaptadas a móvil.',
        },
        theme: 'vertical',
      },
    ],
    hasBeforeAfter: true,
    beforeAfter: {
      beforeSummary: {
        en: 'Low-fidelity UX wireframe & information architecture blocks.',
        es: 'Wireframe UX de baja fidelidad y arquitectura de información.',
      },
      afterSummary: {
        en: 'Refined dark UI with glass surfaces, typography hierarchy & interactive states.',
        es: 'Interfaz oscura refinada con superficies vítreas, tipografía y estados interactivos.',
      },
    },
  },
  {
    id: 'luxury-product-campaign',
    title: 'LUXURY PRODUCT CAMPAIGN',
    year: '2026',
    categoryId: 'commercial-video',
    nature: 'conceptual_demo',
    aspect: 'square',
    visualTheme: 'chrome',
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
        en: 'Storyboard beat sheet & raw ungraded product silhouette.',
        es: 'Storyboard por beats y silueta base sin etalonaje.',
      },
      afterSummary: {
        en: 'Finished commercial frame with studio reflections, LUT grade & motion callouts.',
        es: 'Frame comercial terminado con reflejos de estudio, etalonaje y callouts en movimiento.',
      },
    },
  },
  {
    id: 'neon-pulse',
    title: 'NEON PULSE',
    year: '2026',
    categoryId: 'motion-design',
    nature: 'conceptual_demo',
    aspect: 'square',
    visualTheme: 'motion',
    projectTypeForInquiry: 'Motion Design',
    shortDesc: {
      en: 'Futuristic electronic music festival brand concept with 3D visual identity, animated logo, cinematic teaser, digital poster, and event landing page.',
      es: 'Concepto de marca para festival de música electrónica futurista con identidad 3D, logo animado, teaser cinematográfico, póster digital y web del evento.',
    },
    concept: {
      en: 'An audiovisual festival identity driven by kinetic wave geometry, razor-sharp electric-blue pulses, and a cohesive visual language spanning stage teasers, posters, and ticket landing pages.',
      es: 'Identidad audiovisual de festival impulsada por geometría cinética de ondas, pulsos en azul eléctrico y un lenguaje visual unificado para teasers, pósters y web.',
    },
    objective: {
      en: 'Build a complete event visual system where motion design, 3D typography, and digital web experience feel unmistakably unified.',
      es: 'Construir un sistema visual completo de evento donde motion design, 3D y experiencia web funcionen como una sola pieza.',
    },
    contribution: {
      en: 'Festival visual identity, animated logo concept, teaser motion direction, digital poster system, and event landing page.',
      es: 'Identidad visual del festival, concepto de logo animado, dirección de teaser, sistema de póster digital y landing del evento.',
    },
    approach: {
      en: 'Kinetic typography, 3D audio-inspired wave shaders, GSAP transitions, high-contrast poster layout.',
      es: 'Tipografía cinética, shaders de ondas 3D, transiciones GSAP y diseño de póster de alto contraste.',
    },
    deliverable: {
      en: '3D brand identity kit, animated logo loop, digital poster & event landing page.',
      es: 'Kit de identidad 3D, loop de logo animado, póster digital y landing page del evento.',
    },
    deliverablesList: {
      en: [
        '3D kinetic emblem & animated logo reveal',
        'Cinematic festival teaser sequence',
        'Vertical animated digital poster',
        'Event lineup & ticket-ready landing page',
      ],
      es: [
        'Emblema cinético 3D y reveal de logo animado',
        'Secuencia teaser cinematográfica del festival',
        'Póster digital vertical animado',
        'Landing page del evento lista para cartel y entradas',
      ],
    },
    processSteps: [
      {
        num: '01',
        title: { en: 'Sonic & Visual System', es: 'Sistema Sonoro y Visual' },
        detail: {
          en: 'Translated electronic tempo into rhythmic motion curves and electric-blue strobes.',
          es: 'Traducción del ritmo electrónico en curvas de movimiento y pulsos azul eléctrico.',
        },
      },
      {
        num: '02',
        title: { en: '3D Emblem & Poster', es: 'Emblema 3D y Póster' },
        detail: {
          en: 'Crafted metallic wave forms and editorial Swiss-grid typography for event posters.',
          es: 'Creación de ondas metálicas y tipografía suiza editorial para pósters del evento.',
        },
      },
      {
        num: '03',
        title: { en: 'Event Web Experience', es: 'Experiencia Web del Evento' },
        detail: {
          en: 'Integrated teaser playback, lineup hierarchy, and interactive motion accents.',
          es: 'Integración de teaser, jerarquía de cartel y acentos interactivos en movimiento.',
        },
      },
    ],
    gallery: [
      {
        id: 'np-logo',
        title: { en: '01 / ANIMATED 3D EMBLEM', es: '01 / EMBLEMA 3D ANIMADO' },
        caption: {
          en: 'Sculpted chrome waveform emblem with electric-blue pulse highlights.',
          es: 'Emblema de onda cromada con destellos en azul eléctrico.',
        },
        theme: 'motion',
      },
      {
        id: 'np-poster',
        title: { en: '02 / DIGITAL EVENT POSTER', es: '02 / PÓSTER DIGITAL DEL EVENTO' },
        caption: {
          en: 'Editorial typographic grid designed for social announcements and LED totems.',
          es: 'Retícula tipográfica editorial para anuncios en redes y tótems LED.',
        },
        theme: 'vertical',
      },
      {
        id: 'np-web',
        title: { en: '03 / FESTIVAL LANDING PAGE', es: '03 / LANDING PAGE DEL FESTIVAL' },
        caption: {
          en: 'Immersive dark-mode event hub with stage schedule and teaser preview.',
          es: 'Portal oscuro inmersivo con programación de escenarios y vista previa de teaser.',
        },
        theme: 'web',
      },
    ],
    hasBeforeAfter: false,
  },
  {
    id: 'ugc-performance-lab',
    title: 'UGC PERFORMANCE LAB',
    year: '2026',
    categoryId: 'ugc-social',
    nature: 'conceptual_demo',
    aspect: 'portrait',
    visualTheme: 'vertical',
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
        en: 'Unedited raw product clips & static voiceover script.',
        es: 'Clips de producto sin editar y guion estático.',
      },
      afterSummary: {
        en: 'Tightly paced 9:16 ad with kinetic typography, SFX punctuation & hook variants.',
        es: 'Anuncio 9:16 con ritmo ágil, tipografía cinética, diseño sonoro y variantes de hook.',
      },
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
    id: 'kinetic-chrome-09',
    title: 'KINETIC CHROME 09',
    year: '2026',
    categoryId: '3d-cgi',
    nature: 'experiment',
    aspect: 'square',
    visualTheme: 'chrome',
    projectTypeForInquiry: '3D / CGI',
    shortDesc: {
      en: 'Cinema-grade procedural sculpture series exploring high-contrast specular chrome and electric-blue refraction.',
      es: 'Serie escultórica procedural de estética cinematográfica explorando cromo especular y refracción azul eléctrica.',
    },
    concept: {
      en: 'Procedural sculpture R&D pushing real-time metallic and glass rendering inside the browser.',
      es: 'I+D escultórico procedural llevando el renderizado metálico y cristalino en tiempo real dentro del navegador.',
    },
    objective: {
      en: 'Push real-time metallic and glass rendering inside the browser to match high-end studio CGI lighting.',
      es: 'Llevar el renderizado metálico y cristalino en tiempo real al nivel de iluminación de un estudio CGI.',
    },
    contribution: {
      en: 'Procedural 3D sculpting, studio PMREM environment lighting, and custom Fresnel shaders.',
      es: 'Escultura 3D procedural, iluminación de estudio PMREM y shaders Fresnel personalizados.',
    },
    approach: {
      en: 'Three.js PBR, custom GLSL vertex displacement, UnrealBloom.',
      es: 'Three.js PBR, desplazamiento de vértices GLSL y UnrealBloom controlado.',
    },
    deliverable: {
      en: 'Real-time WebGL sculpture & 4K motion loops.',
      es: 'Escultura WebGL en tiempo real y loops de movimiento en 4K.',
    },
    deliverablesList: {
      en: ['Procedural WebGL sculpture', 'Studio PMREM lighting rig', 'Controlled bloom pipeline'],
      es: ['Escultura procedural WebGL', 'Esquema de iluminación PMREM', 'Pipeline de bloom controlado'],
    },
    processSteps: [
      {
        num: '01',
        title: { en: 'Procedural Form', es: 'Forma Procedural' },
        detail: { en: 'Harmonic vertex wave displacement on torus-knot geometry.', es: 'Desplazamiento armónico de vértices en geometría toroidal.' },
      },
    ],
    gallery: [
      {
        id: 'kc-1',
        title: { en: '01 / LIQUID CHROME STUDY', es: '01 / ESTUDIO CROMO LÍQUIDO' },
        caption: { en: 'Studio softbox reflections on organic chrome.', es: 'Reflejos de estudio sobre cromo orgánico.' },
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
