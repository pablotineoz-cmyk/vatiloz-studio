export const R2_MEDIA_BASE_URL = 'https://pub-9deccd51777f4b00917abf89e9ae68a0.r2.dev';

export type R2CategoryId =
  | 'ugc-tiktok-shop'
  | 'video-editing'
  | 'commercial-ads'
  | 'motion-graphics-cgi'
  | 'ai-film-creative';

export type R2WorkType = 'real_client' | 'own_work' | 'conceptual_ai';

export interface R2Category {
  id: R2CategoryId;
  num: string;
  label: { en: string; es: string };
}

export interface R2PortfolioVideo {
  id: number;
  slug: string;
  title: { en: string; es: string };
  categoryId: R2CategoryId;
  workType: R2WorkType;
  aspect: '16x9' | '9x16';
  durationSec: number;
  resolution: string;
  featuredHome: boolean;
  favorite: boolean;
  summary: { en: string; es: string };
}

export function getR2VideoUrl(slug: string): string {
  return `${R2_MEDIA_BASE_URL}/${slug}.mp4`;
}

export function getR2PosterUrl(slug: string): string {
  return `${R2_MEDIA_BASE_URL}/${slug}.webp`;
}

export const R2_CATEGORIES: R2Category[] = [
  { id: 'ugc-tiktok-shop', num: '01', label: { en: 'UGC & TikTok Shop', es: 'UGC y TikTok Shop' } },
  { id: 'video-editing', num: '02', label: { en: 'Video Editing', es: 'Edición de Vídeo' } },
  { id: 'commercial-ads', num: '03', label: { en: 'Commercial Ads', es: 'Anuncios Comerciales' } },
  { id: 'motion-graphics-cgi', num: '04', label: { en: 'Motion Graphics & CGI', es: 'Motion Graphics y CGI' } },
  { id: 'ai-film-creative', num: '05', label: { en: 'AI Film & Creative', es: 'AI Film y Creativo' } },
];

/**
 * 21 portfolio videos hosted at the root of the Cloudflare R2 bucket `vatiloz-media`.
 * Note: Showreel #5 remains on YouTube (HGKVxQFFDac EN / d7E_GDIB8rk ES) via ShowreelSection.
 */
export const R2_PORTFOLIO_VIDEOS: R2PortfolioVideo[] = [
  {
    id: 23,
    slug: '23-frutinovela-uva-nad',
    title: { en: 'Frutinovela 3D — Grape & Energy (NAD+)', es: 'Frutinovela 3D — Uva y Energía (NAD+)' },
    categoryId: 'motion-graphics-cgi',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 18.4,
    resolution: '1080x1920',
    featuredHome: true,
    favorite: true,
    summary: {
      en: '3D character storytelling ad format blending expressive animation, voiceover and social pacing.',
      es: 'Anuncio narrativo con personaje 3D, animación expresiva, locución y ritmo para redes.',
    },
  },
  {
    id: 24,
    slug: '24-frutinovela-papaya-v3',
    title: { en: 'Frutinovela 3D — Energy & Gym', es: 'Frutinovela 3D — Energía y Gym' },
    categoryId: 'motion-graphics-cgi',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 23.7,
    resolution: '1080x1920',
    featuredHome: true,
    favorite: true,
    summary: {
      en: 'Multi-scene 3D animated storytelling reel built for high-retention vertical campaigns.',
      es: 'Reel narrativo animado en 3D multi-escena diseñado para alta retención vertical.',
    },
  },
  {
    id: 25,
    slug: '25-animacion-2d-nad-laura',
    title: { en: '2D Animation — Energy Without Coffee', es: 'Animación 2D — Energía sin Café' },
    categoryId: 'motion-graphics-cgi',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 26.2,
    resolution: '1080x1920',
    featuredHome: true,
    favorite: false,
    summary: {
      en: '2D illustrated animated explainer with synchronized Spanish voiceover and visual humor.',
      es: 'Explicativo animado en 2D ilustrado con locución sincronizada y humor visual.',
    },
  },
  {
    id: 26,
    slug: '26-animacion-2d-creatina',
    title: { en: '2D Animation — Creatine', es: 'Animación 2D — Creatina' },
    categoryId: 'motion-graphics-cgi',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 24.0,
    resolution: '1080x1920',
    featuredHome: true,
    favorite: false,
    summary: {
      en: 'Dynamic 2D cartoon-style commercial short designed for product storytelling on social feeds.',
      es: 'Corto comercial dinámico en estilo 2D cartoon diseñado para storytelling de producto.',
    },
  },
  {
    id: 10,
    slug: '10-vatiloz-promo-multipantalla',
    title: { en: 'VatiloZ Multi-Screen Promo', es: 'VatiloZ Promo Multipantalla' },
    categoryId: 'commercial-ads',
    workType: 'own_work',
    aspect: '9x16',
    durationSec: 55.0,
    resolution: '1080x1920',
    featuredHome: true,
    favorite: true,
    summary: {
      en: 'Continuous-camera showcase across commercial, UGC and AI production formats.',
      es: 'Plano continuo multipantalla mostrando casos comerciales, UGC y producción IA.',
    },
  },
  {
    id: 4,
    slug: '04-el-mandaito-landing-16x9',
    title: { en: 'El Mandaíto — Commercial Demo 16:9', es: 'El Mandaíto — Demo Comercial 16:9' },
    categoryId: 'commercial-ads',
    workType: 'own_work',
    aspect: '16x9',
    durationSec: 30.0,
    resolution: '1920x1080',
    featuredHome: true,
    favorite: true,
    summary: {
      en: 'App & SaaS commercial demo featuring live mobile mockups and animated metrics.',
      es: 'Demo comercial SaaS/App con mockup móvil en vivo y métricas animadas.',
    },
  },
  {
    id: 22,
    slug: '22-la-panaderia-de-rosa',
    title: { en: 'La Panadería de Rosa', es: 'La Panadería de Rosa' },
    categoryId: 'commercial-ads',
    workType: 'own_work',
    aspect: '9x16',
    durationSec: 51.6,
    resolution: '1080x1920',
    featuredHome: true,
    favorite: true,
    summary: {
      en: 'Animated commercial storytelling crafted for a local business campaign.',
      es: 'Storytelling comercial animado para negocio local con giro narrativo.',
    },
  },
  {
    id: 14,
    slug: '14-moda-pasarela-urbana',
    title: { en: 'Urban Runway — Fashion & Boutiques', es: 'Moda y Boutiques — Pasarela Urbana' },
    categoryId: 'ugc-tiktok-shop',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 19.0,
    resolution: '1080x1920',
    featuredHome: true,
    favorite: true,
    summary: {
      en: 'AI-assisted fashion presenter concept built for short-form retail campaigns.',
      es: 'Concepto con presentadora IA para campañas de moda y retail vertical.',
    },
  },
  {
    id: 2,
    slug: '02-ayman-piramides-91s',
    title: { en: 'How the Pyramids Were Built (Excerpt)', es: 'Cómo Construyeron las Pirámides (Extracto)' },
    categoryId: 'video-editing',
    workType: 'real_client',
    aspect: '16x9',
    durationSec: 91.2,
    resolution: '1920x1080',
    featuredHome: true,
    favorite: false,
    summary: {
      en: 'Documentary editing excerpt with chapter titles, data motion graphics and clean narration pacing.',
      es: 'Extracto documental con rótulos de capítulo, gráficos de datos y ritmo narrativo.',
    },
  },
  {
    id: 1,
    slug: '01-mbappe-triplete',
    title: { en: 'Mbappé Hat-Trick — Sports Motion', es: 'Mbappé Triplete — Motion Deportivo' },
    categoryId: 'motion-graphics-cgi',
    workType: 'real_client',
    aspect: '9x16',
    durationSec: 63.43,
    resolution: '1080x1920',
    featuredHome: true,
    favorite: false,
    summary: {
      en: 'Dark-mode sports motion graphics with animated scoreboard and timeline cuts at 60 fps.',
      es: 'Motion graphics deportivos en modo oscuro con marcador animado y línea de tiempo a 60 fps.',
    },
  },
  {
    id: 19,
    slug: '19-el-mandaito-lanzamiento-vertical',
    title: { en: 'El Mandaíto — Vertical Launch', es: 'El Mandaíto — Lanzamiento Vertical' },
    categoryId: 'commercial-ads',
    workType: 'own_work',
    aspect: '9x16',
    durationSec: 30.0,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: true,
    summary: {
      en: 'Vertical launch cut tailored for Instagram Reels and TikTok commercial feeds.',
      es: 'Versión vertical de lanzamiento adaptada para Reels y TikTok.',
    },
  },
  {
    id: 3,
    slug: '03-laura-cutting-mix',
    title: { en: 'Laura Cutting Mix — UGC Ad', es: 'Laura Cutting Mix — Anuncio UGC' },
    categoryId: 'ugc-tiktok-shop',
    workType: 'real_client',
    aspect: '9x16',
    durationSec: 42.47,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Real UGC commercial edit with on-screen reviews, visual pointers and conversion pacing.',
      es: 'Edición UGC comercial real con reseñas en pantalla, flechas y ritmo de conversión.',
    },
  },
  {
    id: 6,
    slug: '06-yili-nueva-york-90s',
    title: { en: 'New York Hidden Crisis (Excerpt)', es: 'La Crisis Oculta de Nueva York (Extracto)' },
    categoryId: 'video-editing',
    workType: 'real_client',
    aspect: '16x9',
    durationSec: 90.4,
    resolution: '1920x1080',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Urban documentary excerpt featuring night NYC footage and animated data callouts.',
      es: 'Extracto documental urbano con tomas nocturnas de Nueva York y datos animados.',
    },
  },
  {
    id: 7,
    slug: '07-sonar-feel-the-future',
    title: { en: 'SONAR — Feel the Future', es: 'SONAR — Feel the Future' },
    categoryId: 'ai-film-creative',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 27.0,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Conceptual luxury wireless headphone commercial built with AI-assisted CGI production.',
      es: 'Comercial conceptual de auriculares inalámbricos con producción CGI asistida por IA.',
    },
  },
  {
    id: 8,
    slug: '08-project-velocity',
    title: { en: 'PROJECT VELOCITY — Beyond Limits', es: 'PROJECT VELOCITY — Beyond Limits' },
    categoryId: 'ai-film-creative',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 24.0,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'High-impact electric hypercar commercial concept edited with cinematic pacing.',
      es: 'Comercial conceptual automotriz de alto impacto con montaje cinematográfico.',
    },
  },
  {
    id: 9,
    slug: '09-aviones-01-94s',
    title: { en: 'Aviation Documentary Intro (Excerpt)', es: 'Intro Documental de Aviación (Extracto)' },
    categoryId: 'video-editing',
    workType: 'real_client',
    aspect: '16x9',
    durationSec: 93.6,
    resolution: '1920x1080',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Long-form YouTube opener combining motion graphics titles with real airport footage.',
      es: 'Apertura para YouTube combinando motion graphics y metraje real de aeropuerto.',
    },
  },
  {
    id: 11,
    slug: '11-sdc-longyearbyen',
    title: { en: 'Longyearbyen — Stylized 3D', es: 'Longyearbyen — 3D Estilizado' },
    categoryId: 'motion-graphics-cgi',
    workType: 'real_client',
    aspect: '9x16',
    durationSec: 67.92,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: '60 fps stylized 3D storytelling with atmospheric particles and integrated typography.',
      es: 'Animación 3D estilizada a 60 fps con partículas atmosféricas y rótulos integrados.',
    },
  },
  {
    id: 12,
    slug: '12-bolsos-lujo-y-deseo',
    title: { en: 'Luxury Handbags — Editorial', es: 'Bolsos de Lujo — Editorial' },
    categoryId: 'ugc-tiktok-shop',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 19.83,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Vertical luxury accessories spot created for social e-commerce feeds.',
      es: 'Pieza editorial vertical de lujo para bolsos y accesorios de e-commerce.',
    },
  },
  {
    id: 13,
    slug: '13-try-on-espejo-hiperrealista',
    title: { en: 'Hyper-Real Mirror Try-On', es: 'Try-On en Espejo Hiperrealista' },
    categoryId: 'ugc-tiktok-shop',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 18.23,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Fashion mirror try-on format designed for TikTok Shop product conversion.',
      es: 'Formato try-on frente al espejo diseñado para conversión en TikTok Shop.',
    },
  },
  {
    id: 15,
    slug: '15-unboxing-pov-tactil-13s',
    title: { en: 'Tactile POV Unboxing', es: 'Unboxing y POV Táctil' },
    categoryId: 'ugc-tiktok-shop',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 12.77,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Close-up POV product unboxing trim focused on immediate tactile hook.',
      es: 'Recorte directo al detalle POV y unboxing táctil para captar atención.',
    },
  },
  {
    id: 16,
    slug: '16-campana-temporada-otono',
    title: { en: 'Autumn Season Campaign', es: 'Campaña Temporada Otoño' },
    categoryId: 'ugc-tiktok-shop',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 20.43,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Seasonal POV footwear campaign formatted for paid social ads.',
      es: 'Campaña estacional POV orientada a anuncios pagados en redes.',
    },
  },
  {
    id: 17,
    slug: '17-calzado-en-accion-12s',
    title: { en: 'Footwear in Motion', es: 'Calzado en Acción' },
    categoryId: 'ugc-tiktok-shop',
    workType: 'conceptual_ai',
    aspect: '9x16',
    durationSec: 11.87,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'High-retention trimmed ad highlighting urban footwear movement.',
      es: 'Anuncio corto recortado para destacar calzado urbano en movimiento.',
    },
  },
  {
    id: 18,
    slug: '18-el-mandaito-producto-olvidado',
    title: { en: 'El Mandaíto — Forgotten Item', es: 'El Mandaíto — Producto Olvidado' },
    categoryId: 'commercial-ads',
    workType: 'own_work',
    aspect: '9x16',
    durationSec: 25.0,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Short vertical problem-solution spot created for social campaign testing.',
      es: 'Spot vertical corto de problema-solución para campañas sociales.',
    },
  },
  {
    id: 20,
    slug: '20-ayman-short-pesticida',
    title: { en: 'Macro Documentary Short', es: 'Short Documental Macro' },
    categoryId: 'video-editing',
    workType: 'real_client',
    aspect: '9x16',
    durationSec: 54.38,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Fast-paced vertical documentary edit with cinematic macro B-roll and captions.',
      es: 'Short documental de ritmo rápido con B-roll macro cinematográfico y subtítulos.',
    },
  },
  {
    id: 21,
    slug: '21-ia-viraliza-ponencia',
    title: { en: 'AI & Viral Content — Talk Clip', es: 'IA y Viralización — Clip Ponencia' },
    categoryId: 'video-editing',
    workType: 'own_work',
    aspect: '9x16',
    durationSec: 43.68,
    resolution: '1080x1920',
    featuredHome: false,
    favorite: false,
    summary: {
      en: 'Dynamic 60 fps vertical motion clip produced for an AI keynote presentation.',
      es: 'Clip vertical dinámico a 60 fps creado para ponencia sobre IA y viralización.',
    },
  },
];
