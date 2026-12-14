import { getR2PosterUrl } from '../data/r2PortfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/builtForBrands.css';

interface AboutAgencyTrustSectionProps {
  onPartnerClick: () => void;
}

export function AboutAgencyTrustSection({ onPartnerClick }: AboutAgencyTrustSectionProps) {
  const { lang, t } = useLanguage();

  const brandBlocks = [
    {
      code: 'A',
      title: { en: 'BRAND IDENTITY', es: 'IDENTIDAD DE MARCA' },
      desc: {
        en: 'Visual direction, spatial identity and editorial systems built to stand out.',
        es: 'Dirección visual, identidad espacial y sistemas editoriales pensados para destacar.',
      },
      image: '/digital/project-obscura.webp',
      href: '#digital-experiences',
      cta: { en: 'EXPLORE WORK', es: 'VER PROYECTOS' },
    },
    {
      code: 'B',
      title: { en: 'PRODUCT CAMPAIGNS', es: 'CAMPAÑAS DE PRODUCTO' },
      desc: {
        en: 'CGI-style spots, macro visuals and AI-assisted launch ads ready for conversion.',
        es: 'Spots estilo CGI, planos macro y anuncios de lanzamiento asistidos por IA.',
      },
      image: getR2PosterUrl('07-sonar-feel-the-future'),
      href: '#video-archive',
      cta: { en: 'WATCH CAMPAIGNS', es: 'VER CAMPAÑAS' },
    },
    {
      code: 'C',
      title: { en: 'SOCIAL CONTENT', es: 'CONTENIDO SOCIAL' },
      desc: {
        en: 'Vertical Reels, TikTok Shop UGC and high-retention edits built for daily growth.',
        es: 'Reels verticales, UGC para TikTok Shop y ediciones de alta retención.',
      },
      image: getR2PosterUrl('12-bolsos-lujo-y-deseo'),
      href: '#video-archive',
      cta: { en: 'OPEN REELS', es: 'ABRIR REELS' },
    },
    {
      code: 'D',
      title: { en: 'DIGITAL EXPERIENCES', es: 'EXPERIENCIAS DIGITALES' },
      desc: {
        en: 'SaaS interfaces, interactive landings and 3D web showcases.',
        es: 'Interfaces SaaS, landings interactivas y experiencias web 3D.',
      },
      image: '/digital/ttshop-features.webp',
      href: '#digital-experiences',
      cta: { en: 'VIEW EXPERIENCES', es: 'VER EXPERIENCIAS' },
    },
  ];

  return (
    <>
      {/* 07 // ABOUT VATILOZ */}
      <section id="about" className="studio-section studio-section--compact about-section">
        <div className="section-container">
          <div className="about-layout">
            <div className="about-headline-col">
              <div className="section-index">{t.about.index}</div>
              <h2 className="about-title">
                <span>{t.about.titleLine1}</span>
                <span className="hero-accent">{t.about.titleLine2}</span>
              </h2>
            </div>

            <div className="about-copy-col">
              <p className="about-lead">{t.about.p1}</p>
              <p className="about-body">{t.about.p2}</p>

              <div className="about-meta-grid">
                <div className="about-meta-item">
                  <span className="about-meta-label">{t.about.roleLabel}</span>
                  <span className="about-meta-val">{t.about.roleValue}</span>
                </div>
                <div className="about-meta-item">
                  <span className="about-meta-label">{t.about.focusLabel}</span>
                  <span className="about-meta-val">{t.about.focusValue}</span>
                </div>
              </div>
            </div>
          </div>

          <div id="trust" className="trust-compact-wrap">
            <div className="trust-grid">
              {t.trust.pillars.map((pillar) => (
                <div key={pillar.num} className="trust-card">
                  <div className="trust-card__num">{pillar.num}</div>
                  <h3 className="trust-card__title">{pillar.title}</h3>
                  <p className="trust-card__desc">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* BUILT FOR BRANDS — VISUAL 4-BLOCK SHOWCASE */}
          <div id="agency" className="brands-visual-wrap">
            <div className="brands-showcase-card">
              <div className="brands-showcase-intro">
                <div className="section-index">{t.agency.index}</div>
                <h2 className="section-title">{t.agency.title}</h2>
                <p className="agency-desc">{t.agency.description}</p>
                <div className="agency-action">
                  <button
                    type="button"
                    className="mag-btn mag-btn--primary"
                    onClick={onPartnerClick}
                  >
                    <span className="mag-btn__content">
                      <span className="mag-btn__dot" />
                      <span>{t.agency.cta}</span>
                    </span>
                  </button>
                </div>
              </div>

              <div className="brands-blocks-grid">
                {brandBlocks.map((block) => (
                  <a key={block.code} href={block.href} className="brand-block">
                    <div className="brand-block__media" aria-hidden="true">
                      <img
                        src={block.image}
                        alt=""
                        className="brand-block__img"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="brand-block__scrim" />
                    </div>
                    <div className="brand-block__body">
                      <span className="brand-block__eyebrow">{block.code} // VATILOZ</span>
                      <h3 className="brand-block__title">{block.title[lang]}</h3>
                      <p className="brand-block__desc">{block.desc[lang]}</p>
                      <span className="brand-block__link">{block.cta[lang]} →</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
