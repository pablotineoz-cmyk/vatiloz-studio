import { useEffect, useState } from 'react';
import {
  R2_CATEGORIES,
  R2_PORTFOLIO_VIDEOS,
  getR2PosterUrl,
  getR2VideoUrl,
  type R2PortfolioVideo,
} from '../data/r2PortfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/motionConcept.css';

const MOTION_PREVIEW_SLUGS = [
  '08-project-velocity',
  '07-sonar-feel-the-future',
  '01-mbappe-triplete',
  '11-sdc-longyearbyen',
  '02-ayman-piramides-91s',
  '06-yili-nueva-york-90s',
  '09-aviones-01-94s',
  '10-vatiloz-promo-multipantalla',
] as const;

interface FeaturedMotionItem {
  id: string;
  title: { en: string; es: string };
  catLabel: { en: string; es: string };
  summary: { en: string; es: string };
  aspect: '16x9' | '9x16';
  durationSec: number;
  mediaUrl: string;
  posterUrl: string;
  slug: string;
}

const CONCEPT_FINAL_PAIRS = [
  {
    id: 'cf-01',
    title: { en: 'Carousel #11 — Fashion Lookbook (Topo)', es: 'Carrusel #11 — Lookbook Moda (Topo)' },
    desc: {
      en: '4-frame editorial lookbook before and after adapting scenes, warm lighting and location styling.',
      es: 'Collage editorial de 4 planos antes y después de adaptar locaciones, luz cálida y estilismo.',
    },
    beforeUrl: '/concept-final/cf-01-before.webp',
    afterUrl: '/concept-final/cf-01-after.webp',
  },
  {
    id: 'cf-02',
    title: { en: 'Carousel #1 — Movie Night', es: 'Carrusel #1 — Noche de Peli' },
    desc: {
      en: 'Original reference adapted into a brand-safe final carousel slide ready for social feeds.',
      es: 'Referencia original adaptada a escena final limpia lista para publicación en redes.',
    },
    beforeUrl: '/concept-final/cf-02-before.webp',
    afterUrl: '/concept-final/cf-02-after.webp',
  },
  {
    id: 'cf-03',
    title: { en: 'Carousel #3 — Visual Adaptation', es: 'Carrusel #3 — Adaptación Visual' },
    desc: {
      en: 'Original slide concept upgraded to a cohesive commercial composition.',
      es: 'Evolución desde el concepto inicial hacia composición comercial terminada.',
    },
    beforeUrl: '/concept-final/cf-03-before.webp',
    afterUrl: '/concept-final/cf-03-after.webp',
  },
  {
    id: 'cf-04',
    title: { en: 'Carousel #5 — Scene Direction', es: 'Carrusel #5 — Dirección de Escena' },
    desc: {
      en: 'Base concept transformed into an editorial final deliverable.',
      es: 'Transformación de imagen base original hacia pieza editorial terminada.',
    },
    beforeUrl: '/concept-final/cf-04-before.webp',
    afterUrl: '/concept-final/cf-04-after.webp',
  },
  {
    id: 'cf-05',
    title: { en: 'Carousel #7 — Commercial Redesign', es: 'Carrusel #7 — Rediseño Comercial' },
    desc: {
      en: 'Visual reinterpretation keeping message clarity and product focus.',
      es: 'Reinterpretación visual manteniendo estructura y mensaje comercial.',
    },
    beforeUrl: '/concept-final/cf-05-before.webp',
    afterUrl: '/concept-final/cf-05-after.webp',
  },
  {
    id: 'cf-06',
    title: { en: 'Carousel #9 — Final Composition', es: 'Carrusel #9 — Composición Final' },
    desc: {
      en: 'Step from initial reference to finished social carousel slide.',
      es: 'Paso de referencia inicial a lámina final lista para publicar.',
    },
    beforeUrl: '/concept-final/cf-06-before.webp',
    afterUrl: '/concept-final/cf-06-after.webp',
  },
];

function BeforeAfterCard({
  pair,
  lang,
}: {
  pair: (typeof CONCEPT_FINAL_PAIRS)[number];
  lang: 'en' | 'es';
}) {
  const [pos, setPos] = useState(50);
  return (
    <article className="mc-cf-card">
      <div className="mc-cf-stage">
        <img src={pair.afterUrl} alt={`${pair.title[lang]} — final`} className="mc-cf-img" loading="lazy" />
        <div className="mc-cf-before-wrap" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={pair.beforeUrl} alt={`${pair.title[lang]} — concept`} className="mc-cf-img" loading="lazy" />
        </div>
        <div className="mc-cf-divider" style={{ left: `${pos}%` }} aria-hidden="true">
          <span className="mc-cf-handle">⇄</span>
        </div>
        <span className="mc-cf-tag mc-cf-tag--left">{lang === 'es' ? 'ANTES' : 'BEFORE'}</span>
        <span className="mc-cf-tag mc-cf-tag--right">{lang === 'es' ? 'FINAL' : 'FINAL'}</span>
        <input
          type="range"
          min={5}
          max={95}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={pair.title[lang]}
          className="mc-cf-range"
        />
      </div>
      <div className="mc-cf-body">
        <h3 className="mc-cf-title">{pair.title[lang]}</h3>
        <p className="mc-cf-desc">{pair.desc[lang]}</p>
      </div>
    </article>
  );
}

export function MotionAndConceptSection() {
  const { lang } = useLanguage();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // 8 standout cinematic productions from Cloudflare R2 — ZERO overlap with 03A (portfolio8Data)!
  const motionPicks: FeaturedMotionItem[] = MOTION_PREVIEW_SLUGS.map((slug) => {
    const v: R2PortfolioVideo | undefined = R2_PORTFOLIO_VIDEOS.find((x) => x.slug === slug);
    if (!v) return null;
    const cat = R2_CATEGORIES.find((c) => c.id === v.categoryId);
    return {
      id: `r2-${v.id}`,
      slug: v.slug,
      title: v.title,
      catLabel: cat ? cat.label : { en: 'Production', es: 'Producción' },
      summary: v.summary,
      aspect: v.aspect,
      durationSec: v.durationSec,
      mediaUrl: getR2VideoUrl(v.slug),
      posterUrl: getR2PosterUrl(v.slug),
    };
  }).filter((x): x is FeaturedMotionItem => x !== null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') setActiveIdx((p) => (p === null ? null : (p + 1) % motionPicks.length));
      if (e.key === 'ArrowLeft') setActiveIdx((p) => (p === null ? null : (p - 1 + motionPicks.length) % motionPicks.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, motionPicks.length]);

  const active = activeIdx !== null ? motionPicks[activeIdx] ?? null : null;

  return (
    <>
      {/* MOTION & VIDEO PREVIEW (8 Real Featured Videos) */}
      <section id="motion-preview" className="mc-section" aria-label="Motion & Video Preview">
        <div className="mc-inner">
          <div className="section-header">
            <div>
              <div className="section-index">
                {lang === 'es' ? '08 / PREVISUALIZACIÓN DE MOTION Y VÍDEO' : '08 / MOTION & VIDEO PREVIEW'}
              </div>
              <h2 className="section-title">
                {lang === 'es' ? 'Previsualización de Motion y Vídeo' : 'Motion & Video Preview'}
              </h2>
              <p className="section-lead">
                {lang === 'es'
                  ? 'Selección audiovisual destacada de 8 producciones cinematográficas y de edición en Cloudflare R2 — sin repetir ninguno de los 115 trabajos de la colección por categorías.'
                  : 'Curated audiovisual showcase of 8 standout editing, motion and AI film productions on Cloudflare R2 — zero overlap with the 115 works in the category archive.'}
              </p>
            </div>
          </div>

          <div className="mc-motion-grid">
            {motionPicks.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                className="mc-vid-card"
                onClick={() => setActiveIdx(idx)}
                aria-label={m.title[lang]}
              >
                <div className="mc-vid-card__media">
                  <img
                    src={m.posterUrl}
                    alt={m.title[lang]}
                    className="mc-vid-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="mc-vid-card__pill">{m.catLabel[lang]}</span>
                  <div className="mc-vid-card__play" aria-hidden="true">
                    <span>▶</span>
                  </div>
                </div>
                <div className="mc-vid-card__body">
                  <h3 className="mc-vid-card__title" title={m.title[lang]}>
                    {m.title[lang]}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>

        {active && activeIdx !== null && (
          <div
            className="p8-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={active.title[lang]}
            onClick={() => setActiveIdx(null)}
          >
            <div
              className={`p8-modal ${active.aspect === '9x16' ? 'p8-modal--narrow' : ''}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p8-modal__head">
                <div>
                  <div className="p8-modal__cat">
                    {active.catLabel[lang]} · {activeIdx + 1}/{motionPicks.length}
                  </div>
                  <h4 className="p8-modal__title">{active.title[lang]}</h4>
                </div>
                <button type="button" className="p8-modal__close" onClick={() => setActiveIdx(null)}>
                  ×
                </button>
              </div>
              <div className="p8-modal__stage">
                <video
                  key={active.id}
                  src={active.mediaUrl}
                  poster={active.posterUrl}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="p8-modal__video"
                />
              </div>
              <div className="p8-modal__foot">
                <button
                  type="button"
                  className="p8-nav-btn"
                  onClick={() => setActiveIdx((activeIdx - 1 + motionPicks.length) % motionPicks.length)}
                >
                  {lang === 'es' ? '← ANT.' : '← PREV'}
                </button>
                <span className="p8-modal__file">{active.slug}.mp4</span>
                <button
                  type="button"
                  className="p8-nav-btn"
                  onClick={() => setActiveIdx((activeIdx + 1) % motionPicks.length)}
                >
                  {lang === 'es' ? 'SIG. →' : 'NEXT →'}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* CONCEPT TO FINAL (6 Authentic Before/After Sliders) */}
      <section id="concept-to-final" className="mc-section" aria-label="Concept to Final">
        <div className="mc-inner">
          <div className="section-header">
            <div>
              <div className="section-index">
                {lang === 'es' ? '09 / DE CONCEPTO A RESULTADO FINAL' : '09 / CONCEPT TO FINAL'}
              </div>
              <h2 className="section-title">{lang === 'es' ? 'Concepto a Final' : 'Concept to Final'}</h2>
              <p className="section-lead">
                {lang === 'es'
                  ? '6 comparaciones reales antes/después del mismo proyecto. Arrastra el deslizador para inspeccionar la transformación.'
                  : '6 authentic before/after comparisons from the same project. Drag the slider to inspect the transformation.'}
              </p>
            </div>
          </div>

          <div className="mc-cf-grid">
            {CONCEPT_FINAL_PAIRS.map((pair) => (
              <BeforeAfterCard key={pair.id} pair={pair} lang={lang} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
