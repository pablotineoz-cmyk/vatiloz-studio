import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  PORTFOLIO_8_CATEGORIES,
  type Portfolio8Category,
  type Portfolio8Item,
} from '../data/portfolio8Data';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/portfolio8.css';

export function PortfolioEightCategoriesSection() {
  const { lang } = useLanguage();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [activeItemIdx, setActiveItemIdx] = useState<number | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const activeCat: Portfolio8Category | null =
    openSlug ? PORTFOLIO_8_CATEGORIES.find((c) => c.slug === openSlug) ?? null : null;
  const activeItem: Portfolio8Item | null =
    activeCat && activeItemIdx !== null ? activeCat.items[activeItemIdx] ?? null : null;

  useEffect(() => {
    if (activeItemIdx === null || !activeCat) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItemIdx(null);
      if (activeItem?.kind === 'carousel' && activeItem.slides) {
        if (e.key === 'ArrowRight') setSlideIdx((p) => (p + 1) % activeItem.slides!.length);
        if (e.key === 'ArrowLeft') setSlideIdx((p) => (p - 1 + activeItem.slides!.length) % activeItem.slides!.length);
      } else {
        if (e.key === 'ArrowRight') setActiveItemIdx((p) => (p === null ? null : (p + 1) % activeCat.items.length));
        if (e.key === 'ArrowLeft') setActiveItemIdx((p) => (p === null ? null : (p - 1 + activeCat.items.length) % activeCat.items.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItemIdx, activeCat, activeItem]);

  useEffect(() => {
    if (activeItemIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeItemIdx]);

  const openCategory = (slug: string) => {
    setOpenSlug(slug);
    setActiveItemIdx(null);
    setSlideIdx(0);
    setTimeout(() => {
      document.getElementById('portfolio-showcase')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const openItem = (idx: number) => {
    setActiveItemIdx(idx);
    setSlideIdx(0);
  };

  const totalSelected = PORTFOLIO_8_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);

  const labels = {
    index: lang === 'es' ? '03A // COLECCIÓN SELECCIONADA' : '03A // CURATED COLLECTION',
    title: lang === 'es' ? 'Portafolio por Categorías' : 'Portfolio by Category',
    subtitle:
      lang === 'es'
        ? `${totalSelected} trabajos reales seleccionados en 8 categorías independientes. Haz clic en cualquier categoría para abrir su galería sin saturar la portada.`
        : `${totalSelected} curated real works across 8 dedicated categories. Select any category to open its independent gallery.`,
    openGallery: lang === 'es' ? 'EXPLORAR GALERÍA →' : 'OPEN GALLERY →',
    back: lang === 'es' ? '← VOLVER A LAS 8 CATEGORÍAS' : '← BACK TO 8 CATEGORIES',
    works: lang === 'es' ? 'TRABAJOS' : 'WORKS',
    prev: lang === 'es' ? '← ANT.' : '← PREV',
    next: lang === 'es' ? 'SIG. →' : 'NEXT →',
    slidePrev: lang === 'es' ? '← LÁMINA' : '← SLIDE',
    slideNext: lang === 'es' ? 'LÁMINA →' : 'SLIDE →',
  };

  return (
    <section id="portfolio-showcase" className="p8-section" aria-label={labels.title}>
      <div className="p8-inner">
        <div className="section-header">
          <div>
            <div className="section-index">{labels.index}</div>
            <h2 className="section-title">{labels.title}</h2>
            <p className="section-lead">{labels.subtitle}</p>
          </div>
        </div>

        {/* Homepage View: 8 Balanced Category Cards */}
        {!activeCat && (
          <div className="p8-cat-grid">
            {PORTFOLIO_8_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                className="p8-cat-card"
                onClick={() => openCategory(cat.slug)}
                aria-label={`${cat.title[lang]} (${cat.items.length})`}
              >
                <div className="p8-cat-card__media">
                  <img
                    src={cat.coverUrl}
                    alt={cat.title[lang]}
                    className="p8-cat-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p8-cat-card__shade" aria-hidden="true" />
                  <div className="p8-cat-card__meta-top">
                    <span className="p8-cat-card__num">{cat.num}</span>
                    <span className="p8-cat-card__count">
                      {cat.items.length} {labels.works}
                    </span>
                  </div>
                  <div className="p8-cat-card__body">
                    <h3 className="p8-cat-card__title">{cat.title[lang]}</h3>
                    <p className="p8-cat-card__desc">{cat.description[lang]}</p>
                    <span className="p8-cat-card__cta">{labels.openGallery}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Independent Category Gallery View */}
        {activeCat && (
          <div className="p8-gallery-wrap">
            <div className="p8-gallery-head">
              <div>
                <button type="button" className="p8-back-btn" onClick={() => setOpenSlug(null)}>
                  {labels.back}
                </button>
                <h3 className="p8-gallery-title">
                  {activeCat.num} — {activeCat.title[lang]}
                </h3>
                <p className="p8-gallery-sub">
                  {activeCat.description[lang]} · {activeCat.items.length} {labels.works}
                </p>
              </div>
            </div>

            <div className="p8-items-grid">
              {activeCat.items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="p8-item-card"
                  onClick={() => openItem(idx)}
                  aria-label={item.title}
                >
                  <div
                    className={`p8-item-card__media ${
                      item.aspect === 'square'
                        ? 'p8-item-card__media--square'
                        : item.aspect === 'landscape'
                          ? 'p8-item-card__media--landscape'
                          : ''
                    }`}
                  >
                    <img
                      src={item.posterUrl}
                      alt={item.title}
                      className="p8-item-card__img"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="p8-item-card__badge">{String(item.num).padStart(2, '0')}</span>
                    {item.kind === 'video' && item.durationSec !== undefined && (
                      <span className="p8-item-card__dur">{Math.round(item.durationSec)}s</span>
                    )}
                    {item.kind === 'carousel' && item.slideCount !== undefined && (
                      <span className="p8-item-card__dur">{item.slideCount} slides</span>
                    )}
                    {item.kind === 'video' && (
                      <div className="p8-item-card__play" aria-hidden="true">
                        <span>▶</span>
                      </div>
                    )}
                  </div>
                  <div className="p8-item-card__body">
                    <h4 className="p8-item-card__title" title={item.title}>
                      {item.title}
                    </h4>
                    <p className="p8-item-card__sub">
                      {item.kind === 'carousel'
                        ? `${item.slideCount} ${lang === 'es' ? 'diapositivas' : 'slides'}`
                        : item.res}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Unified Lightbox Modal — mounted via Portal above navbar and all sections */}
      {activeCat &&
        activeItem &&
        activeItemIdx !== null &&
        createPortal(
          <div
            className="p8-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setActiveItemIdx(null)}
          >
            <div
              className={`p8-modal ${activeItem.aspect === 'portrait' ? 'p8-modal--narrow' : ''}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p8-modal__head">
                <div className="p8-modal__head-info">
                  <div className="p8-modal__cat">
                    {activeCat.title[lang]} · {String(activeItem.num).padStart(2, '0')}/{activeCat.items.length}
                  </div>
                  <h4 className="p8-modal__title">{activeItem.title}</h4>
                </div>
                <button
                  type="button"
                  className="p8-modal__close"
                  aria-label="Close"
                  onClick={() => setActiveItemIdx(null)}
                >
                  ×
                </button>
              </div>

              <div className="p8-modal__stage">
                {activeItem.kind === 'video' && (
                  <video
                    key={activeItem.id}
                    src={activeItem.mediaUrl}
                    poster={activeItem.posterUrl}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="p8-modal__video"
                  />
                )}
                {activeItem.kind === 'image' && (
                  <img src={activeItem.mediaUrl} alt={activeItem.title} className="p8-modal__img" />
                )}
                {activeItem.kind === 'carousel' && activeItem.slides && (
                  <img
                    src={activeItem.slides[slideIdx] ?? activeItem.mediaUrl}
                    alt={`${activeItem.title} — ${slideIdx + 1}`}
                    className="p8-modal__img"
                  />
                )}
              </div>

              {activeItem.kind === 'carousel' && activeItem.slides && activeItem.slides.length > 1 && (
                <div className="p8-carousel-bar">
                  <button
                    type="button"
                    className="p8-nav-btn"
                    onClick={() => setSlideIdx((p) => (p - 1 + activeItem.slides!.length) % activeItem.slides!.length)}
                  >
                    {labels.slidePrev}
                  </button>
                  <span className="p8-carousel-counter">
                    {slideIdx + 1} / {activeItem.slides.length}
                  </span>
                  <button
                    type="button"
                    className="p8-nav-btn"
                    onClick={() => setSlideIdx((p) => (p + 1) % activeItem.slides!.length)}
                  >
                    {labels.slideNext}
                  </button>
                </div>
              )}

              <div className="p8-modal__foot">
                <button
                  type="button"
                  className="p8-nav-btn"
                  onClick={() => {
                    setActiveItemIdx((activeItemIdx - 1 + activeCat.items.length) % activeCat.items.length);
                    setSlideIdx(0);
                  }}
                >
                  {labels.prev}
                </button>
                <span className="p8-modal__file">
                  {activeItem.kind === 'carousel' && activeItem.slideCount
                    ? `${activeItem.slideCount} ${lang === 'es' ? 'diapositivas' : 'slides'}`
                    : activeItem.res}
                </span>
                <button
                  type="button"
                  className="p8-nav-btn"
                  onClick={() => {
                    setActiveItemIdx((activeItemIdx + 1) % activeCat.items.length);
                    setSlideIdx(0);
                  }}
                >
                  {labels.next}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
