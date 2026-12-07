import { useEffect, useRef, useState } from 'react';
import { SHOWREEL_CONFIG } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

interface ShowreelSectionProps {
  reducedMotion: boolean;
}

export function ShowreelSection({ reducedMotion }: ShowreelSectionProps) {
  const { lang, t } = useLanguage();
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activeVideoId = SHOWREEL_CONFIG.youtubeIdByLang?.[lang] || SHOWREEL_CONFIG.youtubeIdByLang.en;
  const hasVideo = Boolean(activeVideoId);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const embedUrl = hasVideo
    ? `${SHOWREEL_CONFIG.embedBaseUrl}/${activeVideoId}?autoplay=1&controls=1&rel=0&playsinline=1`
    : '';

  // Real-time procedural motion reel when no MP4 is configured yet
  useEffect(() => {
    if (hasVideo || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    const renderFrame = () => {
      const w = (canvas.width = canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 1.5));
      const h = (canvas.height = canvas.clientHeight * Math.min(window.devicePixelRatio || 1, 1.5));

      ctx.fillStyle = '#04060c';
      ctx.fillRect(0, 0, w, h);

      // Electric-blue studio aura
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.04, w * 0.5, h * 0.5, w * 0.52);
      grad.addColorStop(0, 'rgba(30, 107, 255, 0.35)');
      grad.addColorStop(0.55, 'rgba(12, 32, 82, 0.14)');
      grad.addColorStop(1, 'rgba(3, 4, 7, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Flowing metallic ribbons
      const ribbonCount = 5;
      for (let r = 0; r < ribbonCount; r++) {
        ctx.beginPath();
        const phase = time * (isPlaying ? 1.35 : 0.25) + r * 0.9;
        for (let x = 0; x <= w; x += Math.max(8, w / 48)) {
          const nx = x / w;
          const y =
            h * 0.5 +
            Math.sin(nx * 5.5 + phase) * (h * 0.14) +
            Math.cos(nx * 3.1 - phase * 0.7 + r) * (h * 0.08);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          r % 2 === 0 ? 'rgba(217, 228, 245, 0.45)' : 'rgba(77, 166, 255, 0.55)';
        ctx.lineWidth = r === 2 ? 2.6 : 1.3;
        ctx.stroke();
      }

      // Precision HUD frame markers
      ctx.strokeStyle = 'rgba(217, 228, 245, 0.16)';
      ctx.lineWidth = 1;
      const pad = 24;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      if (isPlaying && !reducedMotion) {
        time += 0.025;
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    if (isPlaying && !reducedMotion) {
      animId = requestAnimationFrame(renderFrame);
    }

    return () => cancelAnimationFrame(animId);
  }, [hasVideo, isPlaying, reducedMotion]);

  const togglePlay = () => {
    if (hasVideo) {
      setHasStarted(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const toggleFullscreen = () => {
    const target = frameRef.current;
    if (!target) return;
    if (!document.fullscreenElement) {
      void target.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  };

  return (
    <section id="showreel" className="studio-section showreel-section">
      <div className="section-container">
        <div className="showreel-header">
          <div>
            <div className="section-index">{t.showreel.index}</div>
            <h2 className="section-title">{t.showreel.title}</h2>
          </div>
          <p className="showreel-subtitle">{t.showreel.subtitle}</p>
        </div>

        <div ref={frameRef} className="showreel-frame">
          {hasVideo ? (
            hasStarted ? (
              <iframe
                key={activeVideoId}
                src={embedUrl}
                title={`${t.showreel.reelLabel} (${lang.toUpperCase()})`}
                loading="lazy"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="showreel-video"
              />
            ) : (
              <img
                src={SHOWREEL_CONFIG.posterUrl || '/og-cover.jpg'}
                alt={t.showreel.reelLabel}
                className="showreel-video"
              />
            )
          ) : (
            <canvas ref={canvasRef} className="showreel-canvas" aria-label={t.showreel.reelLabel} />
          )}

          {(!hasVideo || !hasStarted) && (
            <div className="showreel-overlay">
              <div className="showreel-top-bar">
                <span className="showreel-badge">{t.showreel.reelLabel}</span>
                <button
                  type="button"
                  className="showreel-fs-btn"
                  onClick={toggleFullscreen}
                  aria-label={t.showreel.fullscreen}
                >
                  {t.showreel.fullscreen}
                </button>
              </div>

              <div className="showreel-center-ctrl">
                <button
                  type="button"
                  className={`showreel-play-btn ${isPlaying ? 'is-playing' : ''}`}
                  onClick={togglePlay}
                >
                  <span className="showreel-play-icon" aria-hidden="true">
                    {isPlaying ? '❚❚' : '▶'}
                  </span>
                  <span>{isPlaying ? t.showreel.pause : t.showreel.play}</span>
                </button>
              </div>

              {!hasVideo && (
                <div className="showreel-config-note">
                  <strong>{t.showreel.demoNoticeTitle}:</strong> {t.showreel.demoNoticeDesc}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
