import { useEffect, useState } from 'react';
import { UGC_LAB_VIDEOS, type UgcGender, type UgcLabVideo } from '../data/ugcLabData';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/ugcLab.css';

export function UgcPerformanceLabSection() {
  const { lang } = useLanguage();
  const [gender, setGender] = useState<UgcGender>('men');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const menList = UGC_LAB_VIDEOS.filter((v) => v.gender === 'men');
  const womenList = UGC_LAB_VIDEOS.filter((v) => v.gender === 'women');
  const list: UgcLabVideo[] = gender === 'men' ? menList : womenList;
  const activeVideo = activeIdx !== null ? list[activeIdx] ?? null : null;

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

  const switchGender = (next: UgcGender) => {
    setGender(next);
    setActiveIdx(null);
  };

  const labels = {
    index: lang === 'es' ? '03D // UGC PERFORMANCE LAB' : '03D // UGC PERFORMANCE LAB',
    title: lang === 'es' ? 'UGC Performance Lab' : 'UGC Performance Lab',
    subtitle:
      lang === 'es'
        ? 'Selección curada de 30 anuncios verticales UGC originales (9:16): 15 protagonizados por hombres y 15 protagonizados por mujeres. Carga diferida por miniatura.'
        : 'Curated archive of 30 original vertical UGC product ads (9:16): 15 men’s UGC and 15 women’s UGC. Poster-first lazy loading.',
    menTab: lang === 'es' ? 'HOMBRE' : "MEN'S UGC",
    womenTab: lang === 'es' ? 'MUJER' : "WOMEN'S UGC",
    prev: lang === 'es' ? '← ANT.' : '← PREV',
    next: lang === 'es' ? 'SIG. →' : 'NEXT →',
    close: lang === 'es' ? 'Cerrar reproductor' : 'Close player',
  };

  return (
    <section id="ugc-lab" className="ugc-lab-section" aria-label={labels.title}>
      <div className="ugc-lab-inner">
        <div className="section-header">
          <div>
            <div className="section-index">{labels.index}</div>
            <h2 className="section-title">{labels.title}</h2>
            <p className="section-lead">{labels.subtitle}</p>
          </div>
        </div>

        {/* Gender Selector */}
        <div className="ugc-lab-tabs" role="tablist" aria-label="UGC Category">
          <button
            type="button"
            role="tab"
            aria-selected={gender === 'men'}
            className={`ugc-lab-tab ${gender === 'men' ? 'is-active' : ''}`}
            onClick={() => switchGender('men')}
          >
            <span>{labels.menTab}</span>
            <span className="ugc-lab-tab__count">{menList.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={gender === 'women'}
            className={`ugc-lab-tab ${gender === 'women' ? 'is-active' : ''}`}
            onClick={() => switchGender('women')}
          >
            <span>{labels.womenTab}</span>
            <span className="ugc-lab-tab__count">{womenList.length}</span>
          </button>
        </div>

        {/* Vertical 9:16 Poster-First Grid */}
        <div className="ugc-lab-grid">
          {list.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              className="ugc-lab-card"
              onClick={() => setActiveIdx(idx)}
              aria-label={`${vid.title[lang]} — ${vid.durationSec.toFixed(0)}s`}
            >
              <div className="ugc-lab-card__media">
                <img
                  src={vid.posterUrl}
                  alt={vid.title[lang]}
                  className="ugc-lab-card__img"
                  loading="lazy"
                  decoding="async"
                />
                <span className="ugc-lab-card__num">{String(vid.num).padStart(2, '0')}</span>
                <span className="ugc-lab-card__dur">{vid.durationSec.toFixed(0)}s</span>
                <div className="ugc-lab-card__play" aria-hidden="true">
                  <span className="ugc-lab-card__play-circle">▶</span>
                </div>
              </div>
              <div className="ugc-lab-card__body">
                <h3 className="ugc-lab-card__title">{vid.title[lang]}</h3>
                <p className="ugc-lab-card__file">
                  {gender === 'men'
                    ? lang === 'es'
                      ? `UGC Hombre · ${String(vid.num).padStart(2, '0')}`
                      : `Men’s UGC · ${String(vid.num).padStart(2, '0')}`
                    : lang === 'es'
                      ? `UGC Mujer · ${String(vid.num).padStart(2, '0')}`
                      : `Women’s UGC · ${String(vid.num).padStart(2, '0')}`}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Vertical Video Player (mounts only when selected) */}
      {activeVideo && activeIdx !== null && (
        <div
          className="ugc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title[lang]}
          onClick={() => setActiveIdx(null)}
        >
          <div className="ugc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ugc-modal__head">
              <div className="ugc-modal__title-wrap">
                <div className="ugc-modal__cat">
                  {activeVideo.gender === 'men' ? labels.menTab : labels.womenTab} · {String(activeVideo.num).padStart(2, '0')}/{list.length}
                </div>
                <h3 className="ugc-modal__title">{activeVideo.title[lang]}</h3>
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
                key={activeVideo.id}
                src={activeVideo.videoUrl}
                poster={activeVideo.posterUrl}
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
                {gender === 'men'
                  ? lang === 'es'
                    ? `UGC Hombre · ${String(activeVideo.num).padStart(2, '0')}`
                    : `Men’s UGC · ${String(activeVideo.num).padStart(2, '0')}`
                  : lang === 'es'
                    ? `UGC Mujer · ${String(activeVideo.num).padStart(2, '0')}`
                    : `Women’s UGC · ${String(activeVideo.num).padStart(2, '0')}`}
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
    </section>
  );
}
