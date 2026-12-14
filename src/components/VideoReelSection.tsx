import { useEffect, useRef, useState } from 'react';
import {
  getR2PosterUrl,
  getR2VideoUrl,
  R2_CATEGORIES,
  R2_PORTFOLIO_VIDEOS,
  type R2CategoryId,
  type R2WorkType,
} from '../data/r2PortfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/r2VideoGallery.css';

function formatDuration(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

export function VideoReelSection() {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | R2CategoryId>('all');
  const [showAll, setShowAll] = useState(false);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [errorId, setErrorId] = useState<number | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);

  const visibleVideos =
    activeCategory === 'all'
      ? showAll
        ? R2_PORTFOLIO_VIDEOS
        : R2_PORTFOLIO_VIDEOS.filter((v) => v.featuredHome)
      : R2_PORTFOLIO_VIDEOS.filter((v) => v.categoryId === activeCategory);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      activeVideoRef.current?.pause();
    };
  }, []);

  const handleCategoryChange = (next: 'all' | R2CategoryId) => {
    const nextList =
      next === 'all'
        ? showAll
          ? R2_PORTFOLIO_VIDEOS
          : R2_PORTFOLIO_VIDEOS.filter((v) => v.featuredHome)
        : R2_PORTFOLIO_VIDEOS.filter((v) => v.categoryId === next);
    if (playingId !== null && !nextList.some((v) => v.id === playingId)) {
      activeVideoRef.current?.pause();
      setPlayingId(null);
      setErrorId(null);
    }
    setActiveCategory(next);
  };

  const handleToggleShowAll = () => {
    const nextShowAll = !showAll;
    if (!nextShowAll && playingId !== null) {
      const stillVisible = R2_PORTFOLIO_VIDEOS.some((v) => v.id === playingId && v.featuredHome);
      if (!stillVisible) {
        activeVideoRef.current?.pause();
        setPlayingId(null);
        setErrorId(null);
      }
    }
    setShowAll(nextShowAll);
  };

  const handlePlayRequest = (id: number) => {
    if (playingId !== null && playingId !== id) {
      activeVideoRef.current?.pause();
    }
    setErrorId(null);
    setPlayingId(id);
  };

  const handleClosePlayer = () => {
    activeVideoRef.current?.pause();
    setPlayingId(null);
    setErrorId(null);
  };

  const getWorkTypeLabel = (wt: R2WorkType) => {
    if (wt === 'real_client') return lang === 'es' ? 'CLIENTE REAL' : 'REAL CLIENT';
    if (wt === 'own_work') return lang === 'es' ? 'PROYECTO PROPIO' : 'OWN WORK';
    return lang === 'es' ? 'CONCEPTUAL / IA' : 'CONCEPTUAL / AI';
  };

  const copy = {
    index: lang === 'es' ? '03B // PRODUCCIÓN AUDIOVISUAL' : '03B // VIDEO PRODUCTION ARCHIVE',
    title: lang === 'es' ? 'Reels & Piezas de Vídeo' : 'Video Reels & Cuts',
    subtitle:
      lang === 'es'
        ? 'Selección curada de edición real, anuncios comerciales, UGC, motion graphics y AI film con reproducción instantánea bajo demanda.'
        : 'Curated selection of real editing, commercial ads, UGC, motion graphics and AI film with instant on-demand playback.',
    all: lang === 'es' ? 'TODAS' : 'ALL',
    exploreAll: lang === 'es' ? 'EXPLORAR LOS 21 VÍDEOS' : 'EXPLORE ALL 21 VIDEOS',
    showLess: lang === 'es' ? 'MOSTRAR DESTACADOS' : 'SHOW FEATURED ONLY',
    close: lang === 'es' ? 'CERRAR REPRODUCTOR' : 'CLOSE PLAYER',
    errorText:
      lang === 'es'
        ? 'No se pudo cargar este vídeo en este momento.'
        : 'Unable to load this video right now.',
    retry: lang === 'es' ? 'REINTENTAR' : 'RETRY',
    playAria: lang === 'es' ? 'Reproducir' : 'Play',
  };

  return (
    <section id="video-archive" className="reel-gallery-section" aria-label={copy.title}>
      <div className="reel-gallery-inner">
        <div className="section-header">
          <div>
            <div className="section-index">{copy.index}</div>
            <h2 className="section-title">{copy.title}</h2>
            <p className="section-lead">{copy.subtitle}</p>
          </div>
        </div>

        <div className="portfolio-filters" role="tablist" aria-label={copy.title}>
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`filter-pill ${activeCategory === 'all' ? 'is-active' : ''}`}
            onClick={() => handleCategoryChange('all')}
          >
            {copy.all} ({R2_PORTFOLIO_VIDEOS.length})
          </button>
          {R2_CATEGORIES.map((cat) => {
            const count = R2_PORTFOLIO_VIDEOS.filter((v) => v.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-pill ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                <span>{cat.num}</span> — <span>{cat.label[lang]}</span> ({count})
              </button>
            );
          })}
        </div>

        <div className="reel-gallery-grid">
          {visibleVideos.map((video) => {
            const cat = R2_CATEGORIES.find((c) => c.id === video.categoryId);
            const isPlaying = playingId === video.id;
            const hasError = errorId === video.id;
            const posterUrl = getR2PosterUrl(video.slug);
            const videoUrl = getR2VideoUrl(video.slug);

            return (
              <article key={video.id} className="reel-card">
                <div className={`reel-card__media ${video.aspect === '9x16' ? 'reel-card__media--9x16' : ''}`}>
                  {isPlaying && !hasError ? (
                    <video
                      key={video.slug}
                      ref={(el) => {
                        if (isPlaying) activeVideoRef.current = el;
                      }}
                      className="reel-card__video"
                      src={videoUrl}
                      poster={posterUrl}
                      controls
                      autoPlay
                      playsInline
                      preload="none"
                      aria-label={video.title[lang]}
                      onError={() => setErrorId(video.id)}
                    />
                  ) : hasError ? (
                    <div className="reel-card__error" role="alert">
                      <span>{copy.errorText}</span>
                      <button
                        type="button"
                        className="reel-card__retry"
                        onClick={() => handlePlayRequest(video.id)}
                      >
                        {copy.retry}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="reel-card__trigger"
                      aria-label={`${copy.playAria}: ${video.title[lang]}`}
                      onClick={() => handlePlayRequest(video.id)}
                    >
                      <img
                        className="reel-card__poster"
                        src={posterUrl}
                        alt={video.title[lang]}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="reel-card__scrim" aria-hidden="true">
                        <span className="reel-card__play">▶</span>
                      </span>
                      <span className="reel-card__duration">{formatDuration(video.durationSec)}</span>
                    </button>
                  )}
                </div>

                <div className="reel-card__body">
                  <div className="reel-card__meta">
                    <span className="reel-card__cat">
                      {cat ? `${cat.num} // ${cat.label[lang]}` : ''}
                    </span>
                    <span className={`reel-card__type reel-card__type--${video.workType}`}>
                      {getWorkTypeLabel(video.workType)}
                    </span>
                  </div>

                  <h3 className="reel-card__title">{video.title[lang]}</h3>
                  <p className="reel-card__desc">{video.summary[lang]}</p>

                  {isPlaying && (
                    <div className="reel-card__actions">
                      <button type="button" className="reel-card__close" onClick={handleClosePlayer}>
                        {copy.close}
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {activeCategory === 'all' && (
          <div className="reel-gallery-expand">
            <button
              type="button"
              className="mag-btn mag-btn--secondary portfolio-expand-btn"
              aria-expanded={showAll}
              onClick={handleToggleShowAll}
            >
              <span className="mag-btn__content">
                <span className="mag-btn__dot" />
                <span>{showAll ? copy.showLess : copy.exploreAll}</span>
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
