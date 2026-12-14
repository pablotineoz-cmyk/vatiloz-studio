import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CREATIVE_DESIGN_GALLERY_ITEMS } from '../data/creativeDesignGalleryData';
import '../styles/creativeDesignGallery.css';

export function CreativeDesignGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = CREATIVE_DESIGN_GALLERY_ITEMS.length;
  const activeItem = activeIndex !== null ? CREATIVE_DESIGN_GALLERY_ITEMS[activeIndex] ?? null : null;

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
      aria-label="Creative Design Gallery"
    >
      <div className="cdg-inner">
        <div className="cdg-header">
          <div className="cdg-header-copy">
            <div className="cdg-eyebrow-row">
              <span className="cdg-badge">
                <span className="cdg-badge-dot" aria-hidden="true" />
                15 SELECTED WORKS
              </span>
            </div>
            <h2 className="cdg-title">CREATIVE DESIGN</h2>
            <p className="cdg-subtitle">Visual concepts. Bold ideas. Digital creativity.</p>
            <p className="cdg-desc">
              A curated selection of original creative designs developed by VatiloZ Creative Studio.
            </p>
          </div>
        </div>

        <div className="cdg-grid">
          {CREATIVE_DESIGN_GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="cdg-card"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.title}`}
            >
              <div className="cdg-card__media">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="cdg-card__img"
                  loading="eager"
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
                <span className="cdg-card__cat">{item.category}</span>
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
                    CREATIVE DESIGN · {String(activeItem.num).padStart(2, '0')} / {total}
                  </div>
                  <h4 className="cdg-lightbox__title">{activeItem.title}</h4>
                </div>
                <button
                  type="button"
                  className="cdg-lightbox__close"
                  aria-label="Close"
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
                  ← PREV
                </button>
                <span className="cdg-lightbox__meta">
                  {activeItem.category} · {activeItem.res}
                </span>
                <button
                  type="button"
                  className="cdg-lightbox__btn"
                  onClick={() => setActiveIndex((activeIndex + 1) % total)}
                >
                  NEXT →
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
