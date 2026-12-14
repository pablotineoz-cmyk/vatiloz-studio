import { useState } from 'react';
import { PORTFOLIO_8_CATEGORIES } from '../data/portfolio8Data';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/ugcInteractive.css';

function findUgcItem(slug: string, id: string) {
  const cat = PORTFOLIO_8_CATEGORIES.find((c) => c.slug === slug);
  return cat?.items.find((it) => it.id === id) ?? cat?.items[0] ?? null;
}

export function EditingTimelineBreakdown() {
  const { lang } = useLanguage();
  const [activeTrack, setActiveTrack] = useState(0);
  const sampleVideo = findUgcItem('ugc-men', 'ugc-men-01');

  const tracks = [
    {
      id: 'aroll',
      label: 'A-ROLL',
      cls: 'uig-clip--aroll',
      clips: [
        [0, 32],
        [36, 68],
        [72, 100],
      ],
      title: { en: 'Primary Presenter Track', es: 'Pista Principal (Presentador)' },
      desc: {
        en: 'Core vertical narrative and natural hook pacing anchoring viewer attention across the 15s cut.',
        es: 'Base narrativa vertical y gancho natural que sostiene la atención a lo largo de los 15 s.',
      },
    },
    {
      id: 'broll',
      label: 'B-ROLL',
      cls: 'uig-clip--broll',
      clips: [
        [20, 38],
        [56, 76],
      ],
      title: { en: 'Product Detail Inserts', es: 'Planos de Producto / Apoyo' },
      desc: {
        en: 'Visual cutaways highlighting product fit, texture and real-world use without breaking speech rhythm.',
        es: 'Cortes de apoyo que muestran textura, ajuste y uso real sin interrumpir el ritmo del habla.',
      },
    },
    {
      id: 'subs',
      label: lang === 'es' ? 'SUBTÍTULOS' : 'CAPTIONS',
      cls: 'uig-clip--subs',
      clips: [
        [2, 26],
        [30, 58],
        [62, 92],
      ],
      title: { en: 'Dynamic Retention Captions', es: 'Subtítulos Dinámicos' },
      desc: {
        en: 'Scannable on-screen text synced to voice beats for muted social feeds.',
        es: 'Texto en pantalla sincronizado con cada frase para consumo sin sonido en redes.',
      },
    },
    {
      id: 'music',
      label: lang === 'es' ? 'MÚSICA' : 'MUSIC',
      cls: 'uig-clip--music',
      clips: [[0, 100]],
      title: { en: 'Background Bed Track', es: 'Base Musical' },
      desc: {
        en: 'Subtle energy bed ducked under dialogue to guide tempo and polish the final mix.',
        es: 'Cama sonora controlada bajo la voz para marcar ritmo y cohesión en la mezcla final.',
      },
    },
    {
      id: 'sfx',
      label: 'SFX',
      cls: 'uig-clip--sfx',
      clips: [
        [1, 6],
        [20, 25],
        [55, 60],
        [72, 77],
      ],
      title: { en: 'Sound Design Accents', es: 'Efectos de Sonido (SFX)' },
      desc: {
        en: 'Light whooshes and hits punctuating scene transitions and key visual reveals.',
        es: 'Acentos sonoros breves que refuerzan transiciones clave y cambios de plano.',
      },
    },
  ];

  const current = tracks[activeTrack];

  return (
    <div className="uig-wrap">
      <div className="uig-left">
        <div className="uig-badge-row">
          <span className="uig-badge">
            {lang === 'es'
              ? 'DEMOSTRACIÓN CONCEPTUAL · estructura de edición'
              : 'CONCEPTUAL DEMO · editing structure'}
          </span>
          <span className="uig-time">00:00 → 00:15</span>
        </div>

        <div className="uig-tracks" role="tablist" aria-label="Editing timeline tracks">
          {tracks.map((tr, i) => (
            <button
              key={tr.id}
              type="button"
              role="tab"
              aria-selected={activeTrack === i}
              className={`uig-track ${activeTrack === i ? 'is-active' : ''}`}
              onClick={() => setActiveTrack(i)}
            >
              <span className="uig-track__label">{tr.label}</span>
              <div className="uig-lane">
                {tr.clips.map(([a, b]) => (
                  <span
                    key={`${tr.id}-${a}`}
                    className={`uig-clip ${tr.cls}`}
                    style={{ left: `${a}%`, width: `${b - a}%` }}
                  />
                ))}
              </div>
            </button>
          ))}
        </div>

        <div className="uig-detail">
          <strong>{current.title[lang]}</strong>
          <p>{current.desc[lang]}</p>
        </div>
      </div>

      {sampleVideo && (
        <div className="uig-right">
          <div className="uig-phone">
            <video
              src={sampleVideo.mediaUrl}
              poster={sampleVideo.posterUrl}
              controls
              playsInline
              preload="metadata"
              className="uig-video"
            />
          </div>
          <span className="uig-cap">
            {lang === 'es' ? 'Resultado real:' : 'Real output:'} {sampleVideo.title}
          </span>
        </div>
      )}
    </div>
  );
}

export function ModularAdVariations() {
  const { lang } = useLanguage();
  const [hookIdx, setHookIdx] = useState(0);
  const [bodyIdx, setBodyIdx] = useState(0);
  const [ctaIdx, setCtaIdx] = useState(0);
  const [previewSlot, setPreviewSlot] = useState<'hook' | 'body'>('hook');

  const hooks = [
    { id: 'H1', label: lang === 'es' ? 'POV Zapatillas' : 'Sneakers POV', item: findUgcItem('ugc-men', 'ugc-men-03') },
    { id: 'H2', label: lang === 'es' ? 'Gafas en Coche' : 'Car Sunglasses', item: findUgcItem('ugc-men', 'ugc-men-06') },
    { id: 'H3', label: lang === 'es' ? 'Situación Real Calle' : 'Street Lifestyle', item: findUgcItem('ugc-men', 'ugc-men-11') },
  ];

  const bodies = [
    { id: 'B1', label: lang === 'es' ? 'Vista Sentado' : 'Seated Fit', item: findUgcItem('ugc-men', 'ugc-men-04') },
    { id: 'B2', label: lang === 'es' ? 'Espejo Agachado' : 'Mirror Squat', item: findUgcItem('ugc-men', 'ugc-men-07') },
    { id: 'B3', label: lang === 'es' ? 'Espejo Outfit' : 'Mirror Outfit', item: findUgcItem('ugc-men', 'ugc-men-12') },
  ];

  const ctas = [
    { id: 'C1', label: lang === 'es' ? 'Ver en TikTok Shop' : 'Shop on TikTok' },
    { id: 'C2', label: lang === 'es' ? 'Enlace en perfil' : 'Link in bio' },
    { id: 'C3', label: lang === 'es' ? 'Oferta por tiempo limitado' : 'Limited-time offer' },
  ];

  const selectedClip = previewSlot === 'hook' ? hooks[hookIdx].item : bodies[bodyIdx].item;

  return (
    <div className="uig-wrap">
      <div className="uig-left">
        <div className="uig-badge-row">
          <span className="uig-badge">
            {lang === 'es'
              ? 'DEMOSTRACIÓN CONCEPTUAL · combinatoria modular'
              : 'CONCEPTUAL DEMO · modular matrix'}
          </span>
          <span className="uig-time">
            {hooks.length * bodies.length * ctas.length} {lang === 'es' ? 'combinaciones' : 'combos'}
          </span>
        </div>

        <div className="uig-group">
          <span className="uig-group-label">1. HOOK (0–3s)</span>
          <div className="uig-pills">
            {hooks.map((h, i) => (
              <button
                key={h.id}
                type="button"
                className={`uig-pill ${hookIdx === i ? 'is-active' : ''}`}
                onClick={() => {
                  setHookIdx(i);
                  setPreviewSlot('hook');
                }}
              >
                {h.id} · {h.label}
              </button>
            ))}
          </div>
        </div>

        <div className="uig-group">
          <span className="uig-group-label">2. {lang === 'es' ? 'CUERPO' : 'BODY'} (3–8s)</span>
          <div className="uig-pills">
            {bodies.map((b, i) => (
              <button
                key={b.id}
                type="button"
                className={`uig-pill ${bodyIdx === i ? 'is-active' : ''}`}
                onClick={() => {
                  setBodyIdx(i);
                  setPreviewSlot('body');
                }}
              >
                {b.id} · {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="uig-group">
          <span className="uig-group-label">3. CTA (8–10s)</span>
          <div className="uig-pills">
            {ctas.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className={`uig-pill ${ctaIdx === i ? 'is-active' : ''}`}
                onClick={() => setCtaIdx(i)}
              >
                {c.id} · {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="uig-formula">
          <strong>{lang === 'es' ? 'Variante seleccionada:' : 'Selected variant:'}</strong>{' '}
          {hooks[hookIdx].id} ({hooks[hookIdx].label}) + {bodies[bodyIdx].id} ({bodies[bodyIdx].label}) +{' '}
          {ctas[ctaIdx].id} ({ctas[ctaIdx].label})
          <br />
          <span>
            {lang === 'es'
              ? 'Clips reales de E:\\usghombe reutilizados como demostración de estructura modular (no implica que esta combinación concreta haya sido publicada).'
              : 'Real clips from E:\\usghombe reused to demonstrate modular structure (does not imply this specific pairing was published).'}
          </span>
        </div>
      </div>

      {selectedClip && (
        <div className="uig-right">
          <div className="uig-preview-tabs">
            <button
              type="button"
              className={`uig-pill ${previewSlot === 'hook' ? 'is-active' : ''}`}
              onClick={() => setPreviewSlot('hook')}
            >
              Hook
            </button>
            <button
              type="button"
              className={`uig-pill ${previewSlot === 'body' ? 'is-active' : ''}`}
              onClick={() => setPreviewSlot('body')}
            >
              {lang === 'es' ? 'Cuerpo' : 'Body'}
            </button>
          </div>
          <div className="uig-phone">
            <video
              key={selectedClip.id}
              src={selectedClip.mediaUrl}
              poster={selectedClip.posterUrl}
              controls
              playsInline
              preload="metadata"
              className="uig-video"
            />
          </div>
          <span className="uig-cap">{selectedClip.title}</span>
        </div>
      )}
    </div>
  );
}
