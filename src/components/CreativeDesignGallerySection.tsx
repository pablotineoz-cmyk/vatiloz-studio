import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CREATIVE_DESIGN_GALLERY_ITEMS } from '../data/creativeDesignGalleryData';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/creativeDesignGallery.css';

export function CreativeDesignGallerySection() {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = CREATIVE_DESIGN_GALLERY_ITEMS.length;
  const activeItem = activeIndex !== null ? CREATIVE_DESIGN_GALLERY_ITEMS[activeIndex] ?? null : null;

  const copy = {
    index: lang === 'es' ? '09 / DISEÑO CREATIVO' : '09 / CREATIVE DESIGN',
    badge: lang === 'es' ? '15 OBRAS SELECCIONADAS' : '15 SELECTED WORKS',
    title: lang === 'es' ? 'DISEÑO CREATIVO' : 'CREATIVE DESIGN',
    subtitle:
      lang === 'es'
        ? 'Conceptos visuales. Ideas claras. Creatividad digital.'
        : 'Visual concepts. Bold ideas. Digital creativity.',
    description:
      lang === 'es'
        ? 'Una selección curada de creatividades publicitarias originales desarrolladas por VatiloZ Creative Studio.'
        : 'A curated selection of original creative designs developed by VatiloZ Creative Studio.',
    prev: lang === 'es' ? '← ANT.' : '← PREV',
    next: lang === 'es' ? 'SIG. →' : 'NEXT →',
    close: lang === 'es' ? 'Cerrar' : 'Close',
    openPrefix: lang === 'es' ? 'Abrir' : 'Open',
    ariaSection: lang === 'es' ? 'Galería de Diseño Creativo' : 'Creative Design Gallery',
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, total]);

  return (
    <section
      id="creative-design-gallery"
      className="cdg-section"
      aria-label={copy.ariaSection}
    >
      <div className="cdg-inner">
        <div className="cdg-header">
          <div className="cdg-header-copy">
            <div className="section-index">{copy.index}</div>
            <div className="cdg-eyebrow-row">
              <span className="cdg-badge">
                <span className="cdg-badge-dot" aria-hidden="true" />
                {copy.badge}
              </span>
            </div>
            <h2 className="cdg-title">{copy.title}</h2>
            <p className="cdg-subtitle">{copy.subtitle}</p>
            <p className="cdg-desc">{copy.description}</p>
          </div>
        </div>

        <div className="cdg-grid">
          {CREATIVE_DESIGN_GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="cdg-card"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${copy.openPrefix} ${item.title}`}
            >
              <div className="cdg-card__media">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="cdg-card__img"
                  loading="lazy"
                  decoding="async"
                />
                <span className="cdg-card__num">{String(item.num).padStart(2, '0')}</span>
                <span className="cdg-card__expand" aria-hidden="true">
                  ⤢
                </span>
              </div>
              <div className="cdg-card__meta">
                <h3 className="cdg-card__title" title={item.title}>
                  {item.title}
                </h3>
                <span className="cdg-card__cat">{item.category[lang]}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem &&
        activeIndex !== null &&
        createPortal(
          <div
            className="cdg-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setActiveIndex(null)}
          >
            <div className="cdg-lightbox" onClick={(e) => e.stopPropagation()}>
              <div className="cdg-lightbox__head">
                <div className="cdg-lightbox__head-info">
                  <div className="cdg-lightbox__kicker">
                    {copy.title} · {String(activeItem.num).padStart(2, '0')} / {total}
                  </div>
                  <h4 className="cdg-lightbox__title">{activeItem.title}</h4>
                </div>
                <button
                  type="button"
                  className="cdg-lightbox__close"
                  aria-label={copy.close}
                  onClick={() => setActiveIndex(null)}
                >
                  ×
                </button>
              </div>

              <div className="cdg-lightbox__stage">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="cdg-lightbox__img"
                />
              </div>

              <div className="cdg-lightbox__foot">
                <button
                  type="button"
                  className="cdg-lightbox__btn"
                  onClick={() => setActiveIndex((activeIndex - 1 + total) % total)}
                >
                  {copy.prev}
                </button>
                <span className="cdg-lightbox__meta">
                  {activeItem.category[lang]} · {activeItem.res}
                </span>
                <button
                  type="button"
                  className="cdg-lightbox__btn"
                  onClick={() => setActiveIndex((activeIndex + 1) % total)}
                >
                  {copy.next}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
