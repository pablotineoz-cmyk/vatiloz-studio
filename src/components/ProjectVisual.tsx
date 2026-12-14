import type { PortfolioProject } from '../data/studioData';

interface ProjectVisualProps {
  project: PortfolioProject;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  if (project.videoUrl) {
    return (
      <video
        src={project.videoUrl}
        poster={project.imageUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        className={`project-media ${className}`}
      />
    );
  }

  if (project.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={project.title}
        loading="lazy"
        className={`project-media ${className}`}
      />
    );
  }

  return (
    <div className={`project-art project-art--${project.visualTheme} ${className}`} aria-hidden="true">
      <div className="project-art__glow" />
      <svg viewBox="0 0 640 360" className="project-art__svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`grad-${project.id}-${project.visualTheme}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#4da6ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#091533" stopOpacity="0.95" />
          </linearGradient>
          <radialGradient id={`rad-${project.id}-${project.visualTheme}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#1e6bff" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#081229" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#030407" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="640" height="360" fill={`url(#rad-${project.id}-${project.visualTheme})`} />

        {/* Subtle architectural reference lines */}
        <line x1="36" y1="0" x2="36" y2="360" stroke="rgba(217,228,245,0.05)" />
        <line x1="604" y1="0" x2="604" y2="360" stroke="rgba(217,228,245,0.05)" />
        <line x1="0" y1="48" x2="640" y2="48" stroke="rgba(217,228,245,0.05)" />

        {project.visualTheme === 'monolith' && (
          <>
            {/* Obsidian Residence — Cantilevered architectural monolith & reflecting pool */}
            <polygon points="140,248 500,248 560,310 80,310" fill="rgba(18,36,78,0.28)" stroke="rgba(77,166,255,0.3)" />
            <rect x="175" y="96" width="290" height="72" fill="#0b101c" stroke={`url(#grad-${project.id}-${project.visualTheme})`} strokeWidth="2" />
            <rect x="220" y="168" width="190" height="80" fill="#060911" stroke="rgba(217,228,245,0.28)" />
            <line x1="175" y1="132" x2="465" y2="132" stroke="#4da6ff" strokeWidth="2" opacity="0.8" />
            <rect x="255" y="185" width="120" height="44" fill="rgba(30,107,255,0.16)" stroke="rgba(77,166,255,0.5)" />
          </>
        )}

        {project.visualTheme === 'web' && (
          <>
            {/* Nexora AI / Aetheria OS — Layered spatial browser & telemetry UI */}
            <rect x="76" y="48" width="488" height="264" rx="10" fill="rgba(7,12,24,0.9)" stroke="rgba(217,228,245,0.25)" />
            <line x1="76" y1="84" x2="564" y2="84" stroke="rgba(217,228,245,0.14)" />
            <circle cx="102" cy="66" r="4" fill="#4da6ff" />
            <circle cx="118" cy="66" r="4" fill="rgba(217,228,245,0.4)" />
            <rect x="104" y="110" width="176" height="14" rx="3" fill="#ffffff" opacity="0.88" />
            <rect x="104" y="136" width="136" height="10" rx="2" fill="#4da6ff" opacity="0.7" />
            <rect x="104" y="166" width="208" height="114" rx="8" fill="rgba(16,28,56,0.55)" stroke="rgba(77,166,255,0.35)" />
            <circle cx="430" cy="195" r="64" fill="none" stroke={`url(#grad-${project.id}-${project.visualTheme})`} strokeWidth="12" />
            <circle cx="430" cy="195" r="34" fill="none" stroke="rgba(77,166,255,0.5)" strokeWidth="2" strokeDasharray="5 5" />
          </>
        )}

        {project.visualTheme === 'chrome' && (
          <>
            {/* Luxury Product Campaign — Specular metallic ribbon + rim */}
            <path
              d="M80,250 C175,65 280,295 360,115 C425,-10 500,265 565,135"
              fill="none"
              stroke={`url(#grad-${project.id}-${project.visualTheme})`}
              strokeWidth="24"
              strokeLinecap="round"
            />
            <circle cx="320" cy="180" r="118" fill="none" stroke="rgba(77,166,255,0.28)" strokeWidth="1.2" strokeDasharray="6 8" />
            <circle cx="320" cy="180" r="84" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          </>
        )}

        {project.visualTheme === 'motion' && (
          <>
            {/* Neural Monolith — Harmonic kinetic wave visualizer */}
            <path d="M50,210 Q180,60 320,180 T590,140" fill="none" stroke={`url(#grad-${project.id}-${project.visualTheme})`} strokeWidth="5" />
            <path d="M50,235 Q195,90 335,205 T590,165" fill="none" stroke="rgba(77,166,255,0.45)" strokeWidth="2" />
            <path d="M50,185 Q165,35 305,155 T590,115" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
            <circle cx="320" cy="180" r="14" fill="#4da6ff" />
            <circle cx="320" cy="180" r="34" fill="none" stroke="rgba(77,166,255,0.45)" />
          </>
        )}

        {project.visualTheme === 'vertical' && (
          <>
            {/* UGC Performance Lab — 9:16 vertical frame with hook markers */}
            <rect x="234" y="28" width="172" height="304" rx="18" fill="rgba(7,12,24,0.9)" stroke={`url(#grad-${project.id}-${project.visualTheme})`} strokeWidth="2.5" />
            <rect x="252" y="60" width="136" height="176" rx="8" fill="rgba(30,107,255,0.16)" stroke="rgba(77,166,255,0.45)" />
            <polygon points="306,130 306,166 338,148" fill="#ffffff" />
            <rect x="258" y="254" width="124" height="10" rx="5" fill="rgba(255,255,255,0.65)" />
            <rect x="258" y="274" width="88" height="8" rx="4" fill="#4da6ff" opacity="0.8" />
          </>
        )}

        {project.visualTheme === 'cinema' && (
          <>
            {/* AI Cinema — Anamorphic cinema letterbox + optical reticle */}
            <rect x="58" y="54" width="524" height="252" rx="4" fill="rgba(5,9,18,0.75)" stroke="rgba(217,228,245,0.22)" />
            <circle cx="320" cy="180" r="82" fill="none" stroke={`url(#grad-${project.id}-${project.visualTheme})`} strokeWidth="3" />
            <circle cx="320" cy="180" r="46" fill="rgba(30,107,255,0.12)" stroke="#4da6ff" strokeWidth="1.5" />
            <line x1="58" y1="180" x2="582" y2="180" stroke="rgba(30,107,255,0.35)" strokeWidth="1" />
          </>
        )}
      </svg>
    </div>
  );
}
