import { useEffect, useState } from 'react';
import { PORTFOLIO_8_CATEGORIES, type Portfolio8Item } from '../data/portfolio8Data';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/ugcLab.css';

interface CaseStudyInteractiveLabProps {
  projectId: string;
}

/* 3. LUXURY PRODUCT CAMPAIGN — Interactive Campaign Variation & Aspect Studio */
function LuxuryCampaignLab() {
  const { lang } = useLanguage();
  const [env, setEnv] = useState<'studio' | 'desert' | 'rain'>('studio');
  const [ratio, setRatio] = useState<'16:9' | '9:16'>('16:9');

  const envMap = {
    studio: {
      label: { en: 'MACRO STUDIO CHROME', es: 'ESTUDIO MACRO CROMO' },
      bg: 'radial-gradient(circle at 50% 45%, rgba(217,228,245,0.22), rgba(14,22,42,0.5) 45%, #030407 80%)',
      tag: 'CGI LIGHTING PASS',
    },
    desert: {
      label: { en: 'OBSIDIAN DESERT (AI)', es: 'DESIERTO OBSIDIANA (IA)' },
      bg: 'radial-gradient(circle at 65% 35%, rgba(77,166,255,0.28), #0d111a 55%, #030407 90%)',
      tag: 'AI ENVIRONMENT VARIATION',
    },
    rain: {
      label: { en: 'ELECTRIC RAIN (AI)', es: 'LLUVIA ELÉCTRICA (IA)' },
      bg: 'linear-gradient(170deg, #06132b 0%, #030407 60%, rgba(30,107,255,0.25) 100%)',
      tag: 'ATMOSPHERIC COMPOSITE',
    },
  };

  return (
    <div className="lab-module">
      <div className="lab-module__head">
        <div>
          <div className="section-index">
            {lang === 'es' ? 'VARIACIONES DE CAMPAÑA Y FORMATO' : 'CAMPAIGN VARIATION & FORMAT STUDIO'}
          </div>
          <p className="lab-module__sub">
            {lang === 'es'
              ? 'Alterna entre entornos generados con IA y encuadres 16:9 / 9:16.'
              : 'Switch between AI-generated environments and 16:9 / 9:16 ad framing.'}
          </p>
        </div>
        <div className="lab-pill-group">
          <button
            type="button"
            className={`filter-pill ${ratio === '16:9' ? 'is-active' : ''}`}
            onClick={() => setRatio('16:9')}
          >
            16:9 HERO
          </button>
          <button
            type="button"
            className={`filter-pill ${ratio === '9:16' ? 'is-active' : ''}`}
            onClick={() => setRatio('9:16')}
          >
            9:16 SOCIAL
          </button>
        </div>
      </div>

      <div className="campaign-controls">
        {(['studio', 'desert', 'rain'] as const).map((k) => (
          <button
            key={k}
            type="button"
            className={`filter-pill ${env === k ? 'is-active' : ''}`}
            onClick={() => setEnv(k)}
          >
            {envMap[k].label[lang]}
          </button>
        ))}
      </div>

      <div className="campaign-stage-wrap">
        <div
          className={`campaign-preview-frame ${ratio === '9:16' ? 'is-vertical' : ''}`}
          style={{ background: envMap[env].bg }}
        >
          <div className="campaign-product-silhouette" />
          <div className="campaign-frame-meta">
            <span>{envMap[env].tag}</span>
            <span>{ratio}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 5. UGC PERFORMANCE LAB — Real Connected Gallery (reuses portfolio8Data — zero duplication!) */
function UgcLab() {
  const { lang } = useLanguage();
  const [gender, setGender] = useState<'ugc-men' | 'ugc-women'>('ugc-men');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const menCat = PORTFOLIO_8_CATEGORIES.find((c) => c.slug === 'ugc-men');
  const womenCat = PORTFOLIO_8_CATEGORIES.find((c) => c.slug === 'ugc-women');
  const menItems: Portfolio8Item[] = menCat?.items ?? [];
  const womenItems: Portfolio8Item[] = womenCat?.items ?? [];
  const list: Portfolio8Item[] = gender === 'ugc-men' ? menItems : womenItems;
  const activeItem = activeIdx !== null ? list[activeIdx] ?? null : null;

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') setActiveIdx((prev) => (prev === null ? null : (prev + 1) % list.length));
      if (e.key === 'ArrowLeft') setActiveIdx((prev) => (prev === null ? null : (prev - 1 + list.length) % list.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, list.length]);

  const labels = {
    desc:
      lang === 'es'
        ? 'Producciones comerciales UGC, publicidad para TikTok Shop y contenido de vídeo enfocado en producto con carga diferida por miniatura.'
        : 'Commercial UGC productions, TikTok Shop advertising and product-focused video content with poster-first lazy loading.',
    menTab: 'UGC MEN',
    womenTab: 'UGC WOMEN',
    prev: lang === 'es' ? '← ANT.' : '← PREV',
    next: lang === 'es' ? 'SIG. →' : 'NEXT →',
    close: lang === 'es' ? 'Cerrar reproductor' : 'Close player',
  };

  return (
    <div className="lab-module">
      <div className="lab-module__head">
        <div>
          <div className="section-index">UGC PERFORMANCE LAB</div>
          <p className="lab-module__sub">{labels.desc}</p>
        </div>
      </div>

      <div className="ugc-lab-tabs" role="tablist" aria-label="UGC Performance Lab galleries">
        <button
          type="button"
          role="tab"
          aria-selected={gender === 'ugc-men'}
          className={`ugc-lab-tab ${gender === 'ugc-men' ? 'is-active' : ''}`}
          onClick={() => {
            setGender('ugc-men');
            setActiveIdx(null);
          }}
        >
          <span>{labels.menTab}</span>
          <span className="ugc-lab-tab__count">{menItems.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={gender === 'ugc-women'}
          className={`ugc-lab-tab ${gender === 'ugc-women' ? 'is-active' : ''}`}
          onClick={() => {
            setGender('ugc-women');
            setActiveIdx(null);
          }}
        >
          <span>{labels.womenTab}</span>
          <span className="ugc-lab-tab__count">{womenItems.length}</span>
        </button>
      </div>

      <div className="ugc-lab-grid">
        {list.map((vid, idx) => (
          <button
            key={vid.id}
            type="button"
            className="ugc-lab-card"
            onClick={() => setActiveIdx(idx)}
            aria-label={`${vid.title} (${vid.res})`}
          >
            <div className="ugc-lab-card__media">
              <img
                src={vid.posterUrl}
                alt={vid.title}
                className="ugc-lab-card__img"
                loading="lazy"
                decoding="async"
              />
              <span className="ugc-lab-card__num">{String(vid.num).padStart(2, '0')}</span>
              {vid.durationSec !== undefined && (
                <span className="ugc-lab-card__dur">{Math.round(vid.durationSec)}s</span>
              )}
              <div className="ugc-lab-card__play" aria-hidden="true">
                <span className="ugc-lab-card__play-circle">▶</span>
              </div>
            </div>
            <div className="ugc-lab-card__body">
              <h3 className="ugc-lab-card__title">{vid.title}</h3>
              <p className="ugc-lab-card__file">
                {gender === 'ugc-men'
                  ? lang === 'es'
                    ? `UGC Hombre · ${vid.res}`
                    : `Men’s UGC · ${vid.res}`
                  : lang === 'es'
                    ? `UGC Mujer · ${vid.res}`
                    : `Women’s UGC · ${vid.res}`}
              </p>
            </div>
          </button>
        ))}
      </div>

      {activeItem && activeIdx !== null && (
        <div
          className="ugc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIdx(null)}
        >
          <div className="ugc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ugc-modal__head">
              <div className="ugc-modal__title-wrap">
                <div className="ugc-modal__cat">
                  {gender === 'ugc-men' ? labels.menTab : labels.womenTab} · {String(activeItem.num).padStart(2, '0')}/{list.length}
                </div>
                <h3 className="ugc-modal__title">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                className="ugc-modal__close"
                aria-label={labels.close}
                onClick={() => setActiveIdx(null)}
              >
                ×
              </button>
            </div>

            <div className="ugc-modal__player-wrap">
              <video
                key={activeItem.id}
                src={activeItem.mediaUrl}
                poster={activeItem.posterUrl}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="ugc-modal__video"
              />
            </div>

            <div className="ugc-modal__nav">
              <button
                type="button"
                className="ugc-modal__nav-btn"
                onClick={() => setActiveIdx((activeIdx - 1 + list.length) % list.length)}
              >
                {labels.prev}
              </button>
              <span className="ugc-modal__file">
                {gender === 'ugc-men'
                  ? lang === 'es'
                    ? `UGC Hombre · ${activeItem.res}`
                    : `Men’s UGC · ${activeItem.res}`
                  : lang === 'es'
                    ? `UGC Mujer · ${activeItem.res}`
                    : `Women’s UGC · ${activeItem.res}`}
              </span>
              <button
                type="button"
                className="ugc-modal__nav-btn"
                onClick={() => setActiveIdx((activeIdx + 1) % list.length)}
              >
                {labels.next}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function CaseStudyInteractiveLab({ projectId }: CaseStudyInteractiveLabProps) {
  switch (projectId) {
    case 'luxury-product-campaign':
      return <LuxuryCampaignLab />;
    case 'ugc-performance-lab':
      return <UgcLab />;
    default:
      return null;
  }
}
